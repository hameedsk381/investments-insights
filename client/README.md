# Investment Insights AI Platform

A premium, AI-powered investment insight generation tool built with React, Vite, TailwindCSS, and Framer Motion.

## Features

- **Portfolio Insight Engine**: Generates personalized insights (Risk, Sector, Performance) using Groq API.
- **Explainability Layer**: Insights include "Why this matters", "What changed", and confidence levels.
- **Premium Design**: Dark mode aesthetic with glassmorphism and smooth animations.
- **Compliance Ready**: Human-in-the-loop approval workflow UI.

## Getting Started

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Environment Setup**
    - Copy `.env.example` to `.env`
    - Add your Groq API Key:
      ```
      VITE_GROQ_API_KEY=your_key_here
      ```

3.  **Run Development Server**
    ```bash
    npm run dev
    ```

4.  **Build for Production**
    ```bash
    npm run build
    ```

## Technology Stack

- **Framework**: Vite + React + TypeScript
- **Styling**: Tailwind CSS, Lucide Icons
- **Animation**: Framer Motion
- **AI Integration**: Groq SDK (Llama 3 70B)
