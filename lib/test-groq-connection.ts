import Groq from "groq-sdk";

export async function testGroqConnection() {
  if (!process.env.GROQ_API_KEY) {
    console.log('❌ No GROQ_API_KEY found in environment variables');
    console.log('💡 Make sure your .env.local file has: GROQ_API_KEY=your_key_here (without quotes)');
    return false;
  }

  console.log('✅ GROQ_API_KEY found:', process.env.GROQ_API_KEY.substring(0, 10) + '...');

  const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
  });

  // Test with current models
  const testModels = [
    'llama-3.1-8b-instant',
    'llama-3.1-70b-versatile', 
    'llama-3.2-1b-preview',
    'llama-3.2-3b-preview'
  ];

  for (const model of testModels) {
    try {
      console.log(`\n🧪 Testing model: ${model}`);
      
      const completion = await groq.chat.completions.create({
        messages: [{ role: "user", content: "Say 'Hello World' in one word" }],
        model: model,
        max_tokens: 5,
      });

      const response = completion.choices[0]?.message?.content;
      console.log(`✅ ${model} WORKING! Response: "${response}"`);
      return true;
      
    } catch (error: any) {
      console.log(`❌ ${model} failed: ${error?.error?.message || error.message}`);
      
      if (error?.error?.code === 'model_decommissioned') {
        console.log('💡 This model has been decommissioned. Trying next model...');
        continue;
      }
    }
  }

  console.log('\n❌ All models failed. Check available models at: https://console.groq.com/docs/models');
  return false;
}

if (require.main === module) {
  testGroqConnection();
}