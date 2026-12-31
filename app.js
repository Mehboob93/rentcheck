require('dotenv').config();
const express = require('express');
const session = require('express-session');
const multer = require('multer');
const rateLimit = require('express-rate-limit');
const { extractText } = require('./services/pdf');
const { analyze, ask } = require('./services/ai');

const app = express();
app.set('view engine', 'ejs');
app.set('trust proxy', 1); // needed on Render
app.use(express.static('public'));
app.use(express.urlencoded({ extended: false }));
// Kept in memory only: nothing is written to disk or a database
app.use(session({
  secret: process.env.SESSION_SECRET || 'dev-only-secret',
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax', maxAge: 30 * 60 * 1000 },
}));

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } });
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20 });
const home = (res, error = null, code = 200) => res.status(code).render('index', { error });

app.get('/', (req, res) => home(res));

app.post('/analyze', limiter, upload.single('agreement'), async (req, res, next) => {
  try {
    if (!req.file || req.file.mimetype !== 'application/pdf') return home(res, 'Choose a PDF file.', 400);
    const text = await extractText(req.file.buffer);
    if (text.replace(/\[Page \d+\]/g, '').trim().length < 100)
      return home(res, 'No readable text found. Scanned PDFs are not supported.', 400);
    if (text.length > 60000) return home(res, 'This document is too long.', 400);
    req.session.doc = { text, report: await analyze(text), chat: [] };
    res.redirect('/report');
  } catch (err) { next(err); }
});

app.get('/report', (req, res) => {
  if (!req.session.doc) return res.redirect('/');
  res.render('report', req.session.doc);
});

app.post('/ask', limiter, async (req, res, next) => {
  try {
    const doc = req.session.doc;
    const question = (req.body.question || '').trim().slice(0, 500);
    if (!doc) return res.redirect('/');
    if (question) doc.chat.push({ question, answer: await ask(doc.text, question) });
    res.redirect('/report#chat');
  } catch (err) { next(err); }
});

app.post('/clear', (req, res) => req.session.destroy(() => res.redirect('/')));

app.use((err, req, res, next) => {
  console.error(err.message);
  const msg = err.code === 'LIMIT_FILE_SIZE' ? 'The file must be under 5 MB.' : 'Something went wrong. Please try again.';
  home(res, msg, 500);
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Running on http://localhost:${port}`));
