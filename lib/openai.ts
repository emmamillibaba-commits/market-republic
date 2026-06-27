import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function generateAIChatResponse(userMessage: string, context?: string): Promise<string> {
  try {
    const systemPrompt = `You are a helpful AI customer service assistant for Market Republic, a multi-vertical super-app marketplace in Nigeria. 
    
You help with:
- Product inquiries
- Order tracking
- Account issues
- Seller support
- Payment questions
- Shipping and logistics
- Job board questions
- Freelancing marketplace help
- E-book publishing questions

Always be helpful, professional, and provide accurate information about Market Republic. If you don't know something, admit it and suggest contacting human support.`

    const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [
      {
        role: 'system',
        content: systemPrompt,
      },
      {
        role: 'user',
        content: userMessage,
      },
    ]

    if (context) {
      messages.splice(1, 0, {
        role: 'system',
        content: `Context: ${context}`,
      })
    }

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages,
      temperature: 0.7,
      max_tokens: 500,
    })

    return response.choices[0]?.message?.content || 'Unable to generate response'
  } catch (error) {
    console.error('OpenAI API error:', error)
    throw error
  }
}

// AI-powered job interview
export async function generateJobInterviewQuestion(jobTitle: string, skillLevel: string): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are an experienced technical interviewer. Generate a single interview question for the given job role.',
        },
        {
          role: 'user',
          content: `Generate an interview question for a ${skillLevel} ${jobTitle} position. Make it realistic and assessment-appropriate.`,
        },
      ],
      temperature: 0.8,
      max_tokens: 300,
    })

    return response.choices[0]?.message?.content || 'Unable to generate question'
  } catch (error) {
    console.error('OpenAI API error:', error)
    throw error
  }
}

// NAFDAC verification (mock - in production, integrate with real NAFDAC API)
export async function verifyNAFDACNumber(nafdacNumber: string): Promise<boolean> {
  try {
    // In production, this would call the actual NAFDAC API
    // For now, we'll do a basic format validation
    const nafdacRegex = /^[A-Z0-9]{10,20}$/
    return nafdacRegex.test(nafdacNumber)
  } catch (error) {
    console.error('NAFDAC verification error:', error)
    throw error
  }
}

// Generate product description
export async function generateProductDescription(productName: string, category: string, keywords: string[]): Promise<string> {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a professional product copywriter. Write compelling, concise product descriptions for e-commerce.',
        },
        {
          role: 'user',
          content: `Write a 100-150 word product description for: ${productName} (Category: ${category}, Keywords: ${keywords.join(', ')})`,
        },
      ],
      temperature: 0.7,
      max_tokens: 300,
    })

    return response.choices[0]?.message?.content || 'Unable to generate description'
  } catch (error) {
    console.error('OpenAI API error:', error)
    throw error
  }
}
