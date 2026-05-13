# Investment Insights AI Platform

A premium, AI-powered investment insight generation tool.

## Architecture

- **Frontend**: React + Vite + TailwindCSS (Port 5173)
- **Backend**: FastAPI + Python (Port 8000)
- **AI**: Groq API (Llama 3.3 70B)

## Getting Started

1.  **Backend Setup**
    ```bash
    cd server
    pip install -r requirements.txt
    # Create .env and add GROQ_API_KEY=your_key
    python -m uvicorn main:app --reload
    ```

2.  **Frontend Setup**
    ```bash
    cd client
    npm install
    npm run dev
    ```

The frontend will proxy API requests to the running backend.
