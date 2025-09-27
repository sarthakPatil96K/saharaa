import { HfInference } from '@huggingface/inference';

const hf = new HfInference(process.env.HUGGINGFACE_API_KEY);

// Sentiment analysis for risk detection
export async function analyzeSentiment(text: string): Promise<'positive' | 'negative' | 'neutral' | 'error'> {
  if (!process.env.HUGGINGFACE_API_KEY) {
    return 'error';
  }

  try {
    const result = await hf.textClassification({
      model: 'distilbert-base-uncased-finetuned-sst-2-english',
      inputs: text,
    });

    const label = result[0]?.label.toLowerCase();
    if (label === 'positive' || label === 'negative' || label === 'neutral') {
      return label;
    }
    return 'error';
  } catch (error) {
    console.error('Hugging Face API error:', error);
    return 'error';
  }
}

// Emergency keyword detection
export function detectCrisisKeywords(text: string): boolean {
  const crisisKeywords = [
    'suicide', 'kill myself', 'end it all', 'want to die', 'better off dead',
    'harm myself', 'self harm', 'hurting myself', 'no way out', 'can\'t go on',
    'marne', 'आत्महत्या', 'जान दे'
  ];

  const lowerText = text.toLowerCase();
  return crisisKeywords.some(keyword => lowerText.includes(keyword));
}