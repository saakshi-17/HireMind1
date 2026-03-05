# ⚡ ResumeForgeAI

<div align="center">

### Transform raw experience into a job-winning resume — powered by AI

[![React](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Node.js](https://img.shields.io/badge/Node.js-20+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org)
[![Express](https://img.shields.io/badge/Express-4.18-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com)
[![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

[Live Demo](#) · [Report Bug](issues) · [Request Feature](issues)

</div>

---

## 📌 What Problem Does This Solve?

Most professionals know their work — but struggle to articulate it on paper.

The average recruiter spends **6 seconds** scanning a resume. Applicant Tracking Systems (ATS) auto-reject resumes missing the right keywords. Most people write weak, passive bullet points like *"Responsible for managing the database"* when they should write *"Engineered a PostgreSQL optimization pipeline that reduced query latency by 40%, supporting 2M+ daily active users."*

**ResumeForgeAI solves this by acting as a senior resume writer in your pocket.**

You provide your raw experience — rough notes, job titles, company names — and the AI transforms it into:

- Quantified, action-verb-led bullet points
- ATS-optimized keywords and phrasing
- A professional summary tailored to your background
- A pixel-perfect, downloadable PDF resume

This is not a template filler. It is an intelligent writing assistant that understands what hiring managers and ATS systems look for.

---

## ✨ Key Features

| Feature | Description |
|---|---|
| 🤖 **AI Resume Writing** | Sends your experience to an LLM with a carefully engineered prompt. The AI rewrites rough notes into powerful, quantified bullet points. |
| 📄 **PDF Generation** | Converts the AI-generated resume into a professionally formatted, downloadable PDF using PDFKit — pure JavaScript, no browser required. |
| 👁️ **Live Resume Preview** | Renders a real-time HTML preview of your resume before downloading, so you can verify the output. |
| ➕ **Dynamic Form Sections** | Add or remove multiple work experience and education entries dynamically — no page reloads, no friction. |
| 🏷️ **Skills Tag System** | Chip-style skill input — press Enter after each skill. Skills are visually rendered as tags. |
| 🛡️ **Prompt Injection Protection** | User inputs are sanitized before being included in AI prompts, preventing malicious prompt overrides. |
| ⚡ **Fast AI via Groq** | Groq-powered LLaMA 3 delivers AI responses in 2–5 seconds — significantly faster than GPT-4 for this use case. |
| 📱 **Responsive UI** | CSS Grid with auto-fit and minmax makes the form fully responsive on all screen sizes. |
| 🔒 **Secure by Design** | API keys stored in .env, never committed to Git. CORS restricted to known frontend origins. Request size limited to 10MB. |

---

## 🛠️ Tech Stack — and Why Each Was Chosen

### Frontend

| Technology | Why It Was Chosen |
|---|---|
| **React 18** | Component-based architecture makes complex form state manageable. useState hooks provide controlled inputs with a single source of truth. |
| **Vite** | 10–20x faster dev server than Create React App. Native ES modules mean instant HMR (Hot Module Replacement). Zero config for React. |
| **Axios** | Cleaner API than fetch — automatic JSON serialization, interceptors, timeout support, and responseType blob for binary PDF downloads. |
| **CSS Variables** | Design tokens defined once in :root, used everywhere. Change the entire color scheme in one line. No CSS framework dependency. |

### Backend

| Technology | Why It Was Chosen |
|---|---|
| **Node.js** | Same language as frontend (JavaScript). Non-blocking I/O is ideal for an AI app — most time is spent waiting for API responses, not CPU work. |
| **Express.js** | Minimal, unopinionated framework. Gives full control over middleware, routing, and error handling without magic. Industry standard. |
| **dotenv** | Loads secrets from .env into process.env. Keeps credentials out of source code. 12-Factor App compliance. |
| **CORS middleware** | Browsers block cross-origin requests by default. This middleware explicitly allows only the trusted frontend origin. |

### AI and PDF

| Technology | Why It Was Chosen |
|---|---|
| **Groq + LLaMA 3.3 70B** | Free tier, no credit card, works globally. Inference speed is 300–500 tokens/second — approximately 5x faster than OpenAI for the same quality. |
| **PDFKit** | Pure JavaScript PDF generation — no Chrome, no Puppeteer, no OS dependencies. Works in any Node.js environment. Programmatic layout control. |

---

## 🏗️ System Architecture

The following diagram shows the complete data flow from user input to PDF download:
```
┌─────────────────────────────────────────────────────────────────────┐
│                         USER'S BROWSER                              │
│                                                                     │
│   ┌─────────────────────┐         ┌──────────────────────────┐     │
│   │   ResumeForm.jsx    │         │    ResumePreview.jsx     │     │
│   │                     │         │                          │     │
│   │  • Name, Email      │         │  • Renders resume as     │     │
│   │  • Work Experience  │         │    styled HTML           │     │
│   │  • Education        │         │  • Shows before download │     │
│   │  • Skills           │         └──────────────────────────┘     │
│   └──────────┬──────────┘                      ▲                   │
│              │  onSubmit(formData)              │ resume JSON       │
│              ▼                                  │                   │
│   ┌─────────────────────┐                       │                   │
│   │      App.jsx        │───────────────────────┘                   │
│   │                     │                                           │
│   │  • Holds all state  │                                           │
│   │  • axios.post()     │                                           │
│   │  • Blob download    │                                           │
│   └──────────┬──────────┘                                           │
└──────────────┼──────────────────────────────────────────────────────┘
               │  POST /api/resume/generate
               ▼
┌─────────────────────────────────────────────────────────────────────┐
│                      EXPRESS SERVER (Node.js)                       │
│                                                                     │
│   ┌─────────────┐    ┌──────────────────┐    ┌─────────────────┐   │
│   │  index.js   │───▶│  routes/         │───▶│  aiService.js   │   │
│   │             │    │  resume.js       │    │                 │   │
│   │  • CORS     │    │                  │    │  • Build prompt │   │
│   │  • JSON     │    │  • Validates     │    │  • Call Groq    │   │
│   │  • Routing  │    │    input         │    │  • Parse JSON   │   │
│   └─────────────┘    │  • Orchestrates  │    └────────┬────────┘   │
│                      │    services      │             │            │
│                      └──────────────────┘             ▼            │
│                                              ┌─────────────────┐   │
│                                              │  pdfService.js  │   │
│                                              │                 │   │
│                                              │  • PDFKit layout│   │
│                                              │  • Returns Buffer│  │
│                                              └─────────────────┘   │
└─────────────────────────────────────────────────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────────────────────────────────┐
│                    GROQ AI API (External)                           │
│                                                                     │
│   Input:  Carefully engineered prompt + user's raw experience       │
│   Model:  LLaMA 3.3 70B Versatile                                   │
│   Output: Structured JSON with polished resume content              │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 📂 Folder Structure
```
ResumeForgeAI/
│
├── client/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── ResumeForm.jsx
│   │   │   └── ResumePreview.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── server/
│   ├── routes/
│   │   └── resume.js
│   ├── services/
│   │   ├── aiService.js
│   │   └── pdfService.js
│   ├── templates/
│   │   └── resumeTemplate.js
│   ├── index.js
│   ├── .env
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md
```

**Why this structure?**

This follows the Separation of Concerns principle. Each file has one clear responsibility. Routes handle HTTP. Services handle business logic. Templates handle rendering. If you want to swap Groq for OpenAI, you only touch aiService.js. Nothing is tangled together.

---

## 🔍 Detailed Module Breakdown

### Frontend Modules

---

#### `client/src/main.jsx` — React Entry Point

**Purpose:** The absolute starting point of the React application. Mounts the entire app into the HTML page.

**How it works internally:**
- document.getElementById finds the div with id root in index.html
- createRoot is React 18 concurrent mode renderer — enables automatic batching
- React.StrictMode is development-only — intentionally double-invokes functions to surface bugs. Zero impact on production.

**Problem it solves:** Without this, React has no bridge between the JavaScript component tree and the actual HTML page.

---

#### `client/src/App.jsx` — Application Root and State Manager

**Purpose:** The single source of truth for the entire application. Manages which step the user is on, holds the generated resume data, and orchestrates all API calls.

**How it works internally:**

App.jsx uses a step state variable as a simple state machine:
```
"form"    → user is filling out the form
    ↓ submit
"loading" → waiting for AI response
    ↓ success
"result"  → resume generated, show preview and download button
    ↓ edit button
"form"    → cycle repeats
```

**Problem it solves:** Centralized state prevents prop drilling hell where every component manages its own conflicting state.

---

#### `client/src/components/ResumeForm.jsx` — Dynamic Input Form

**Purpose:** Collects all user input across four sections: Personal Info, Skills, Work Experience, and Education. Handles dynamic addition and removal of entries.

**How it works internally:**

Uses the controlled component pattern — React state is the single source of truth, not the DOM. Every input change updates state, and state drives the input value.

Experiences use immutable array updates:
- Adding: spread existing array, append new empty object
- Updating: map over array, replace matching id with updated copy
- Removing: filter array, exclude matching id

**Problem it solves:** Without controlled components, reading all form values at submit time is complex and error-prone.

---

#### `client/src/components/ResumePreview.jsx` — Resume Renderer

**Purpose:** Takes the AI-generated JSON object and renders it as a styled, paper-like HTML preview inside the browser before the user downloads the PDF.

**How it works internally:**

Receives the resume object as a prop and renders each section conditionally — only renders a section if it has data. Uses a reusable Section helper component following the DRY principle.

**Problem it solves:** Users can catch formatting issues or AI errors before wasting time downloading a bad PDF.

---

### Backend Modules

---

#### `server/index.js` — Express Server and Middleware Stack

**Purpose:** Entry point of the backend. Initializes Express, registers all middleware, mounts route handlers, starts listening on a port.

**How it works internally:**

Every HTTP request passes through this middleware pipeline in order:
```
Incoming Request
      ↓
  cors()          → Checks if origin is allowed, adds CORS headers
      ↓
  express.json()  → Parses raw bytes into req.body JavaScript object
      ↓
  /api/resume     → Routes to resume.js handler
      ↓
  Error Handler   → Catches any thrown errors, returns 500 response
```

**Problem it solves:** Without express.json(), req.body is undefined. Without cors(), browsers block every request.

---

#### `server/routes/resume.js` — API Route Definitions

**Purpose:** Defines the two API endpoints and validates incoming data before passing it to services.

**Endpoints:**
- POST /api/resume/generate → calls generateResumeWithAI
- POST /api/resume/download → calls generatePDF, returns binary PDF

**Problem it solves:** Separating routes from index.js keeps each file focused. As the app grows, you add new route files without touching the server entry point.

---

#### `server/services/aiService.js` — AI Integration and Prompt Engineering

**Purpose:** The most intellectually complex module. Builds a precisely engineered prompt from user data, calls the Groq AI API, and robustly parses the JSON response.

**How it works internally:**

The prompt follows a proven structure:
1. Role assignment — "You are a senior professional resume writer with 15 years of experience"
2. Clearly delimited user data in a structured format
3. Explicit numbered instructions
4. Strict output format specification — "Respond ONLY with valid JSON"

Input sanitization prevents prompt injection attacks. The JSON parser uses a three-tier fallback:
1. Direct JSON.parse
2. Extract from markdown code blocks
3. Find first and last curly brace

**Problem it solves:** Fragile JSON parsing is the number one failure point in AI-powered apps. This three-tier fallback makes the service production-resilient.

---

#### `server/services/pdfService.js` — PDF Generation

**Purpose:** Takes the structured resume JSON and renders it as a formatted PDF document using PDFKit.

**How it works internally:**

PDFKit works like an invisible pen drawing on a canvas. You position text, draw lines, and move the cursor programmatically. The entire generation is wrapped in a Promise because PDFKit uses a streaming API — it emits data events as chunks, and an end event when complete. All chunks are collected into an array then combined into one Buffer.

**Problem it solves:** PDFKit gives programmatic control over every element position, unlike HTML-to-PDF approaches where browser rendering variations cause layout inconsistencies.

---

#### `server/templates/resumeTemplate.js` — HTML Resume Template

**Purpose:** Generates a complete, self-contained HTML document from resume JSON. Used for the browser preview and as the visual design reference.

**Problem it solves:** Separating the HTML template from the PDF generation logic means you can update the visual design without touching the PDF rendering code.

---

## 🔄 API Flow — Step by Step
```
Step 1:  User clicks Generate Resume
         ResumeForm.jsx calls onSubmit(formData)

Step 2:  App.jsx sets step = "loading" — spinner appears

Step 3:  axios.post("/api/resume/generate", formData)
         POST http://localhost:3001/api/resume/generate
         Content-Type: application/json
         Body: { personalInfo, experiences, education, skills }

Step 4:  Express receives request
         cors() checks origin — allowed
         express.json() parses body — req.body is now a JS object
         Router matches POST /generate — runs handler

Step 5:  routes/resume.js validates input
         Checks fullName and email exist
         Calls generateResumeWithAI(req.body)

Step 6:  aiService.js builds prompt
         Sanitizes all inputs
         Constructs detailed prompt with role, data, instructions, format
         Calls groq.chat.completions.create()

Step 7:  Groq AI processes prompt — 2 to 5 seconds
         LLaMA 3.3 70B generates professional resume content
         Returns JSON string

Step 8:  aiService.js parses response
         Tries JSON.parse — succeeds
         Returns structured resumeData object

Step 9:  routes/resume.js sends response
         res.status(200).json({ success: true, resume: resumeData })

Step 10: App.jsx receives response
         setGeneratedResume(response.data.resume)
         setStep("result") — preview appears
```

---

## 📊 Concepts You Learn Building This Project

| Concept | Where You Learn It |
|---|---|
| **React Controlled Components** | ResumeForm.jsx — every input is driven by state |
| **React State Lifting** | App.jsx holds state, passes handlers down as props |
| **Async/Await and Promises** | aiService.js, pdfService.js, all API calls |
| **REST API Design** | routes/resume.js — HTTP methods, status codes, error responses |
| **Express Middleware** | index.js — CORS, JSON parsing, error handling pipeline |
| **Environment Variables** | .env file, dotenv package, process.env |
| **Prompt Engineering** | aiService.js — role assignment, format specification, injection prevention |
| **Binary File Handling** | pdfService.js uses Buffer, App.jsx uses Blob for download |
| **Separation of Concerns** | Routes, Services, Templates architecture |
| **Error Handling** | Try/catch at every async boundary, user-facing error messages |
| **Input Validation and Sanitization** | Route validation, sanitizeInput in AI service |
| **CORS and Browser Security** | Why same-origin policy exists, how to configure exceptions |

---

## 🚀 Installation and Setup

### Prerequisites

- Node.js 18 or higher
- A free Groq API key from https://console.groq.com (no credit card required)

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/ResumeForgeAI.git
cd ResumeForgeAI
```

### 2. Backend Setup
```bash
cd server
npm install
```

Create your environment file and add your Groq API key:
```
GROQ_API_KEY=gsk_your_key_here
PORT=3001
NODE_ENV=development
```

Start the backend:
```bash
npm run dev
```

### 3. Frontend Setup

Open a new terminal:
```bash
cd client
npm install
npm run dev
```

### 4. Verify

Visit http://localhost:3001/health — you should see status OK.

Then open http://localhost:5173 and generate your first AI resume.

---

## 🔮 Future Improvements

| Feature | Description |
|---|---|
| **ATS Score Analyzer** | Parse job descriptions, score resume keyword match, highlight gaps |
| **LinkedIn Import** | OAuth plus LinkedIn API to pre-fill form from existing profile |
| **Resume Versioning** | PostgreSQL plus user accounts — save multiple resume versions |
| **AI Mock Interviews** | Based on resume content, generate likely interview questions with AI-evaluated answers |
| **Keyword Optimizer** | Given a job posting URL, rewrite bullets to maximize keyword alignment |
| **Multiple Templates** | Switch between different PDF visual designs |
| **Redis Caching** | Cache AI responses by input hash — identical inputs skip the API call entirely |
| **Rate Limiting** | express-rate-limit — max 10 requests per hour per IP to prevent API cost abuse |
| **Export to DOCX** | Use docx npm package to also offer Word document export |

---

## 👩‍💻 Recruiter Notes — What This Project Demonstrates

**Full-Stack Integration**
End-to-end ownership from React component to Express route to third-party AI API to binary file response. No gaps in the stack.

**API Design**
RESTful endpoints with proper HTTP semantics, input validation before processing, structured error responses with appropriate status codes.

**State Architecture**
React state designed as a simple state machine rather than ad-hoc booleans. Immutable state updates throughout — no direct mutation.

**Third-Party Integration**
AI API integration with prompt engineering, response parsing with multi-tier fallback, and input sanitization for security.

**Security Awareness**
Environment variables for secrets, .gitignore for sensitive files, CORS configuration, prompt injection protection, request size limits.

**Error Handling**
Try/catch at every async boundary. User-facing error messages that are helpful without leaking implementation details.

**Code Organization**
Separation of concerns: routes handle HTTP, services handle business logic, templates handle rendering. Each file has a single responsibility and could be swapped independently.

---

## 📄 License

MIT License — free to use, modify, and distribute for personal and commercial projects.

---

<div align="center">

Built with ❤️ by a developer who got tired of writing weak resume bullets.

**Star ⭐ this repo if it helped you land an interview!**

</div>