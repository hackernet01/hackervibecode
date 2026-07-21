module.exports = async (req, res) => {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }
    
    try {
        const { prompt, language } = req.body;
        
        const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer sk-8471a52ab80748459a62ab25835b0f63'
            },
            body: JSON.stringify({
                model: 'deepseek-chat',
                messages: [
                    {
                        role: 'system',
                        content: `You are a web developer. Generate complete HTML+CSS+JavaScript code for a website. Respond in ${language}. Only output valid HTML code.`
                    },
                    {
                        role: 'user',
                        content: prompt
                    }
                ],
                temperature: 0.7,
                max_tokens: 2000
            })
        });
        
        const data = await response.json();
        let htmlCode = data.choices[0].message.content;
        
        // Extract HTML from markdown if needed
        const match = htmlCode.match(/```html?([\s\S]*?)```/i);
        if (match) htmlCode = match[1].trim();
        
        res.status(200).json({ success: true, html: htmlCode });
        
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
