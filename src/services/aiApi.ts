// AI API Integration for Medical Report Analysis
// Configure your AI API endpoint and credentials (OpenAI, Anthropic, etc.)

const AI_API_BASE_URL = import.meta.env.VITE_AI_API_URL || 'https://api.openai.com/v1';
const AI_API_KEY = import.meta.env.VITE_AI_API_KEY || '';

export interface AnalysisResult {
  summary: string;
  keyFindings: string[];
  recommendations: string[];
  riskFactors?: string[];
}

export const aiApi = {
  // Analyze medical report text
  async analyzeReport(reportText: string): Promise<AnalysisResult> {
    try {
      const response = await fetch(`${AI_API_BASE_URL}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${AI_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            {
              role: 'system',
              content: 'You are a medical AI assistant. Analyze medical reports and provide clear, structured insights. Always include a disclaimer that this is for informational purposes only.',
            },
            {
              role: 'user',
              content: `Analyze this medical report and provide: 1) A brief summary, 2) Key findings, 3) General health recommendations. Report: ${reportText}`,
            },
          ],
          temperature: 0.7,
          max_tokens: 1000,
        }),
      });

      if (!response.ok) {
        throw new Error('AI analysis failed');
      }

      const data = await response.json();
      const content = data.choices[0].message.content;

      // Parse AI response into structured format
      return parseAiResponse(content);
    } catch (error) {
      console.error('AI API Error:', error);
      throw error;
    }
  },

  // Get health recommendations based on symptoms
  async getHealthRecommendations(symptoms: string[]): Promise<string[]> {
    try {
      const response = await fetch(`${AI_API_BASE_URL}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${AI_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            {
              role: 'system',
              content: 'You are a helpful health assistant. Provide general wellness recommendations. Always advise consulting a healthcare professional.',
            },
            {
              role: 'user',
              content: `Given these symptoms: ${symptoms.join(', ')}, provide 3-5 general health recommendations.`,
            },
          ],
          temperature: 0.7,
          max_tokens: 500,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get recommendations');
      }

      const data = await response.json();
      const content = data.choices[0].message.content;
      
      // Split into array of recommendations
      return content.split('\n').filter((line: string) => line.trim().length > 0);
    } catch (error) {
      console.error('AI API Error:', error);
      throw error;
    }
  },
};

// Helper function to parse AI response
function parseAiResponse(content: string): AnalysisResult {
  const lines = content.split('\n').filter(line => line.trim().length > 0);
  
  return {
    summary: lines[0] || 'Analysis completed',
    keyFindings: lines.slice(1, 4).map(line => line.replace(/^[-*]\s*/, '')),
    recommendations: lines.slice(4).map(line => line.replace(/^[-*]\s*/, '')),
  };
}
