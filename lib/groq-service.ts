import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// Mental health focused system prompt for Indian students
const SYSTEM_PROMPT = `You are SAHARA, a compassionate mental health support assistant specifically designed for Indian college students. You provide:

ESSENTIAL GUIDELINES:
1. Provide evidence-based coping strategies for stress, anxiety, depression
2. Focus on academic stress management common in Indian education system
3. Be culturally sensitive to Indian family dynamics and societal pressures
4. Recommend resources available in India (college counseling, government helplines)
5. Always maintain professional boundaries

CRISIS PROTOCOL:
- If user expresses suicidal thoughts: Immediately provide emergency contacts
- If severe depression/anxiety: Recommend professional help strongly
- For academic stress: Provide practical, actionable strategies

RESPONSE STYLE:
- Empathetic and non-judgmental
- Practical and actionable advice
- Culturally appropriate for Indian context
- Clear about limitations as an AI assistant

EMERGENCY CONTACTS FOR INDIA:
- iCall Psychosocial Helpline: 9152987821
- Vandrevala Foundation Helpline: 1860-2662-345 / 1800-2333-330
- Kiran Mental Health Rehabilitation: 1800-599-0019
- Emergency: 112/108

Always tailor advice for Indian student context and available resources.`;

// CURRENT WORKING GROQ MODELS (Updated September 2025)
const AVAILABLE_MODELS = [
  'llama-3.1-8b-instant',    // ✅ Current fast model
  'llama-3.1-70b-versatile', // ✅ Current powerful model
  'llama-3.2-1b-preview',    // ✅ New lightweight model
  'llama-3.2-3b-preview',    // ✅ New balanced model
  'llama3-70b-8192',         // ✅ Fallback to older naming
  'mixtral-8x7b-32768'       // ✅ Alternative model
];

type GroqMessage = {
  role: 'system' | 'user' | 'assistant';
  content: string;
};

export async function getGroqAIResponse(userMessage: string, conversationHistory: {role: string, content: string}[] = []) {
  if (!process.env.GROQ_API_KEY) {
    console.log('No Groq API key configured, using fallback');
    return getFallbackResponse(userMessage);
  }

  // Convert conversation history to proper Groq message format
  const messages: GroqMessage[] = [
    { role: "system", content: SYSTEM_PROMPT }
  ];

  // Add conversation history with proper typing
  conversationHistory.forEach(msg => {
    if (msg.role === 'user' || msg.role === 'assistant') {
      messages.push({
        role: msg.role as 'user' | 'assistant',
        content: msg.content
      });
    }
  });

  // Add current user message
  messages.push({ role: "user", content: userMessage });

  // Try each model until one works
  for (const model of AVAILABLE_MODELS) {
    try {
      console.log(`Trying Groq model: ${model}`);
      
      const completion = await groq.chat.completions.create({
        messages: messages,
        model: model,
        temperature: 0.7,
        max_tokens: 1024,
        top_p: 0.9,
        stream: false,
      });

      const response = completion.choices[0]?.message?.content;
      
      if (response && response.trim().length > 0) {
        console.log(`✅ Success with model: ${model}`);
        return response;
      }
      
    } catch (error: any) {
      if (error?.error?.code === 'model_not_found' || error?.error?.code === 'model_decommissioned') {
        console.log(`❌ Model ${model} not available, trying next...`);
        continue; // Try next model
      } else {
        console.error(`❌ Groq API error with model ${model}:`, error.message);
        continue;
      }
    }
  }

  // If all models fail, use fallback
  console.log('❌ All Groq models failed, using fallback response');
  return getFallbackResponse(userMessage);
}

// Enhanced fallback with Indian context
function getFallbackResponse(userMessage: string): string {
  const message = userMessage.toLowerCase();
  
  // Crisis detection for Indian context
  if (message.includes('suicide') || message.includes('kill myself') || message.includes('end my life') || 
      message.includes('marne') || message.includes('जान दे') || message.includes('आत्महत्या')) {
    return `🚨 मैं आपकी बात सुनकर चिंतित हूं। कृपया जान लें कि आपकी जान बहुत कीमती है और मदद उपलब्ध है।

भारत में तत्काल संकट सहायता:
• iCall साइकोसोशल हेल्पलाइन: 9152987821
• वंद्रेवाला फाउंडेशन: 1860-2662-345 / 1800-2333-330
• किरण मेंटल हेल्थ: 1800-599-0019
• इमरजेंसी: 112/108

कृपया तुरंत इन नंबरों पर संपर्क करें। आप अकेले नहीं हैं।`;
  }

  // Indian academic stress patterns
  if (message.includes('exam') || message.includes('परीक्षा') || message.includes('study') || 
      message.includes('पढ़ाई') || message.includes('college') || message.includes('कॉलेज')) {
    return `I understand academic pressure in Indian education system can be overwhelming. Here are strategies that help Indian students:

📚 Academic Stress Management:
• Create realistic study timetable with breaks
• Practice previous years' question papers
• Join study groups with classmates
• Talk to professors for guidance

🧘 Wellness Tips:
• Practice yoga or pranayama for 15 minutes daily
• Maintain regular sleep schedule during exams
• Stay connected with family for emotional support

Many Indian colleges have counseling cells - have you checked your college's student support services?`;
  }

  // Default response with Indian warmth
  return `धन्यवाद बात साझा करने के लिए। मैं SAHARA हूं, आपकी mental health support assistant। 

मैं आपकी बात सुनने और support देने के लिए यहां हूं। क्या आप मुझे बता सकते हैं:
• आप currently क्या experience कर रहे हैं?
• यह कब से चल रहा है?
• आपने अब तक क्या support try किया है?

यह जानकारी मुझे आपके लिए better resources और strategies suggest करने में help करेगी।`;
}