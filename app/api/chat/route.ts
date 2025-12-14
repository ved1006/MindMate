import { NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import prisma from '@/lib/prisma'

export async function POST(req: Request) {
    const session = await getSession()
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { message } = await req.json()

    // Save user message
    await prisma.chatMessage.create({
        data: {
            userId: session.user.id,
            role: 'user',
            content: message
        }
    })

    // Simulated AI Logic (Mock LLM)
    // In a real app, this would call OpenAI/Anthropic API
    let aiResponse = "I'm listening. Please tell me more about what's on your mind."

    const lowerMsg = message.toLowerCase()
    if (lowerMsg.includes('anxious') || lowerMsg.includes('worry') || lowerMsg.includes('fear')) {
        aiResponse = "It sounds like you're experiencing some anxiety. Remember that your feelings are valid. Have you tried practicing grounding techniques, like naming 5 things you can see?"
    } else if (lowerMsg.includes('sad') || lowerMsg.includes('depress') || lowerMsg.includes('down')) {
        aiResponse = "I'm sorry to hear you're feeling down. Whatever you're going through, you don't have to face it alone. I'm here to support you."
    } else if (lowerMsg.includes('hello') || lowerMsg.includes('hi')) {
        aiResponse = "Hello! I'm MindMate, your AI wellness companion. How are you feeling today?"
    } else if (lowerMsg.includes('help')) {
        aiResponse = "If you're in crisis, please contact emergency services or a crisis hotline immediately. For non-emergencies, I can help you process your feelings or guide you through relaxation exercises."
    }

    // Save AI message
    await prisma.chatMessage.create({
        data: {
            userId: session.user.id,
            role: 'assistant',
            content: aiResponse
        }
    })

    return NextResponse.json({ message: aiResponse })
}
