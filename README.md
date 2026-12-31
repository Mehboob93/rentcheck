RentCheck

AI rental agreement checker. Upload a PDF, see the key terms and risky clauses, and ask questions about the document.

Live demo: add your Render link here

Features
Summary of rent, deposit, lock-in, notice period and maintenance
Risky clauses with risk level, page number and a question to ask the owner
Follow-up questions about the agreement
Uploads are processed in memory, with no database
Tech stack

Node.js, Express, EJS, Google Gemini API, Multer, unpdf

Run locally
Install Node.js 20 or newer.
Clone the repo and run npm install.
Create a .env file:
GEMINI_API_KEY=your_key
GEMINI_MODEL=gemini-3.5-flash-lite
SESSION_SECRET=a_long_random_string
Run npm start and open http://localhost:3000

Limitations
Scanned PDFs are not supported.
Sessions are kept in server memory, so this is a demo and not built for heavy traffic.
AI can make mistakes. This is not legal advice.
On the free API tier, use only dummy or redacted agreements.