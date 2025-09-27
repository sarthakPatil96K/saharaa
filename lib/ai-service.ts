import { getGroqAIResponse } from './groq-service';

export interface AIResponse {
  message: string;
  isCrisis: boolean;
  modelUsed: string;
}

export async function getEnhancedAIResponse(
  userMessage: string, 
  conversationHistory: {role: string, content: string}[] = []
): Promise<AIResponse> {
  
  // Simple crisis detection
  const isCrisis = detectCrisisKeywords(userMessage);
  
  // Get AI response from Groq
  let aiMessage: string;
  let modelUsed = 'fallback';
  
  try {
    aiMessage = await getGroqAIResponse(userMessage, conversationHistory);
    modelUsed = 'groq-ai';
  } catch (error) {
    console.error('AI service failed:', error);
    aiMessage = getFallbackResponse(userMessage);
    modelUsed = 'fallback';
  }

  return {
    message: aiMessage,
    isCrisis,
    modelUsed
  };
}

// Simple crisis detection
function detectCrisisKeywords(text: string): boolean {
  const crisisKeywords = [
    'suicide', 'kill myself', 'end it all', 'want to die', 'better off dead',
    'harm myself', 'self harm', 'hurting myself', 'no way out', 'can\'t go on',
    'marne', 'आत्महत्या', 'जान दे'
  ];

  const lowerText = text.toLowerCase();
  return crisisKeywords.some(keyword => lowerText.includes(keyword));
}

// Enhanced fallback for Indian context
function getFallbackResponse(userMessage: string): string {
  const message = userMessage.toLowerCase();
  
  if (message.includes('exam') || message.includes('study')) {
    return "Academic pressure is common among Indian students. Try breaking your syllabus into smaller parts and taking regular breaks. Many colleges offer exam counseling services.";
  }
  
  if (message.includes('anxious') || message.includes('tension')) {
    return "Anxiety can feel overwhelming. Try simple pranayama breathing exercises - they're very effective for Indian students dealing with academic stress.";
  }
  
  if (message.includes('depress') || message.includes('sad')) {
    return "It's brave to talk about these feelings. Many Indian students face similar challenges. Consider reaching out to your college's counseling cell or trusted faculty member.";
  }
  
  return "Thank you for sharing. I'm here to listen and support you. Could you tell me more about what you're experiencing? Remember, many Indian colleges have excellent support systems for students.";
}