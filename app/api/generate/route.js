import { NextResponse } from 'next/server'

export async function POST(request) {
  try {
    const { prompt, language } = await request.json()
    
    // 🚀 DEEPSEEK API CALL
    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer sk-8471a52ab80748459a62ab25835b0f63` // 🔑 YOUR API KEY
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          {
            role: 'system',
            content: `You are an expert web developer. Generate complete, responsive HTML+CSS+JavaScript code for a modern website. 
                     Respond in ${language}. Only output valid HTML code with inline CSS and JS.`
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 2000
      })
    })

    const data = await response.json()
    
    // Extract HTML from AI response
    let htmlCode = data.choices[0].message.content
    
    // Clean up - if AI returns markdown code blocks, extract just the HTML
    const codeMatch = htmlCode.match(/```html?([\s\S]*?)```/i)
    if (codeMatch) {
      htmlCode = codeMatch[1].trim()
    }
    
    return NextResponse.json({ 
      success: true, 
      html: htmlCode,
      message: 'Website generated successfully!'
    })
    
  } catch (error) {
    console.error('Error:', error)
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    )
  }
}
