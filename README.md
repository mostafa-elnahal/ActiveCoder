# ActiveCoder

**Active practice for programmers.**  
Type every concept. Answer questions. Get AI feedback. *No passive reading.*

![ActiveCoder Header/Preview](https://via.placeholder.com/1200x600/141720/5eead4?text=ActiveCoder)

ActiveCoder is a web-based programming education platform built to disrupt the "passive video-watching" loop of coding tutorials. Instead of just reading or watching, ActiveCoder forces you to interact with the code at every step. Learn JavaScript fundamentally by physically typing code, predicting outputs, and completing AI-checked free-response challenges.

## ✨ Features

- **Vertical Streaming Experience**: Lessons unfold vertically, preserving context so you can scroll up and review what you just learned without losing your place.
- **Interactive Typing Engine**: Character-by-character validation providing real-time feedback (green for correct, red for incorrect).
- **Gamified Progression**: Unlock lessons sequentially. Check your progress from a dynamic, premium dark-mode dashboard.
- **State Machine Lesson Player**: A rigorous phase flow guiding users through Introduction → Typing → Multiple Choice Quiz → Free Response Challenge.
- **AI-Powered Code Checking**: Integrated with Gemini 2.0 Flash to evaluate free-response coding challenges creatively. (Fallback regex matching available when offline or without API key).
- **Local Persistence**: Saves all your progress natively in your browser using `localStorage` and `useReducer` context.

## 🛠 Tech Stack

- **Frontend Framework**: React 19 + TypeScript
- **Bundler & Build Tool**: Vite 8
- **Routing**: React Router DOM (v7)
- **Styling**: Vanilla CSS with modern CSS Variables (Premium Glassmorphism & Dark Mode UI tokens)
- **AI Integration**: `@google/generative-ai` SDK
- **Backend (Dev)**: Express.js proxy for local AI checking

## 🚀 Getting Started

To run ActiveCoder locally on your machine:

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/activecoder.git
cd activecoder
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment Variables (Optional but recommended)
ActiveCoder uses Gemini for intelligent code challenge verification.
Create a `.env` file in the `server` directory or export it in your shell:
```bash
# Windows
set GEMINI_API_KEY=your_api_key_here
# Mac/Linux
export GEMINI_API_KEY="your_api_key_here"
```

### 4. Start the Application
Run the frontend (Vite) and backend (Express server) development environments.

**Option A**: Run the client only (AI will use regex fallback):
```bash
npm run dev
```

**Option B**: Run with the AI Proxy Server:
```bash
# In terminal 1
node server/dev-server.js

# In terminal 2
npm run dev
```

Navigate to [http://localhost:5173/](http://localhost:5173/) to start learning!

## 🤝 Next Enhancements ROADMAP
- **IndexedDB Storage Integration** for tracking granular keystroke analytics.
- **Code Execution Sandbox** using `new Function()` for real logic assurance.
- **Expanded Content Formats**: Bug-fixing challenges, Predict-the-output, and Cloze deletion snippets.

## 📄 License
This project is open-source and available under the MIT License.
