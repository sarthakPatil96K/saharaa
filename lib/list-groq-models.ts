import Groq from "groq-sdk";

export async function listAvailableModels() {
  if (!process.env.GROQ_API_KEY) {
    console.log('❌ No GROQ_API_KEY found');
    return;
  }

  const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
  });

  try {
    console.log('📋 Fetching available Groq models...\n');
    
    const models = await groq.models.list();
    
    console.log('✅ AVAILABLE GROQ MODELS:');
    console.log('=' .repeat(50));
    
    models.data.forEach((model: any) => {
      console.log(`🏷️  ${model.id}`);
      console.log(`   👉 Owner: ${model.owned_by}`);
      console.log(`   👉 Created: ${new Date(model.created * 1000).toLocaleDateString()}`);
      console.log('');
    });
    
    console.log(`📊 Total models available: ${models.data.length}`);
    
  } catch (error: any) {
    console.log('❌ Failed to fetch models:', error.message);
  }
}

if (require.main === module) {
  listAvailableModels();
}