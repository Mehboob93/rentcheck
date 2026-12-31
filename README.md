# RentCheck
Upload a rental agreement PDF, get key terms and risky clauses with page numbers, and ask follow-up questions.
Stack: Node.js, Express, EJS, Gemini API, Multer, pdf-parse.

## Run locally
1. Install Node.js 20 or newer.
2. `npm install`
3. Copy `.env.example` to `.env` and add your key from https://aistudio.google.com
4. `npm start`, then open http://localhost:3000

## Deploy on Render
1. Push to GitHub (`.env` is ignored).
2. New Web Service, build `npm install`, start `npm start`.
3. Add GEMINI_API_KEY, GEMINI_MODEL and SESSION_SECRET as environment variables.

## Limits
- No scanned PDFs (no OCR).
- Sessions live in server memory and are lost on restart. Fine for a demo, not for heavy traffic.
- Free API quotas are small, so many users need a paid tier.
- Not legal advice. Use dummy or redacted agreements.
