import { NextRequest, NextResponse } from 'next/server';
import { getEnhancedAIResponse } from '@/lib/ai-service';

export async function POST(request: NextRequest) {
  try {
    const { message, conversationHistory = [] } = await request.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    // Get AI response from Groq
    const aiResponse = await getEnhancedAIResponse(message, conversationHistory);

    return NextResponse.json(aiResponse);
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { 
        error: 'Failed to process message',
        message: "I'm experiencing technical difficulties. Please try again or contact support directly.",
        modelUsed: 'error'
      },
      { status: 500 }
    );
  }
}