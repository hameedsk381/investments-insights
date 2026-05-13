export interface Insight {
    headline: string;
    whyThisMatters: string;
    whatChanged: string;
    actions: string[];
    disclaimer: string;
    type: 'risk' | 'sector' | 'performance' | 'tax' | 'other';
    confidence: 'low' | 'medium' | 'high';
}

export async function generateInsights(portfolioContext: string, token: string): Promise<Insight[]> {
    try {
        const response = await fetch('http://localhost:8000/api/insights', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ context: portfolioContext }),
        });

        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Backend API Error:", error);
        // Fallback Mock for Demo if backend is down
        return [
            {
                headline: "Backend Unavailable (Using Mock)",
                whyThisMatters: "We couldn't connect to the server. Please ensure the backend is running on port 8000.",
                whatChanged: "Connection status: Failed",
                actions: ["Check backend console", "Run `uvicorn main:app --reload` in server/"],
                disclaimer: "System Message",
                type: 'other',
                confidence: 'low'
            }
        ];
    }
}
