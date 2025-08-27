export class OpenRouterService {
  private apiKey: string;
  private baseUrl = 'https://openrouter.ai/api/v1';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async generateMusicPromptSuggestions(): Promise<string[]> {
    if (!this.apiKey || this.apiKey === 'placeholder-key') {
      // Fallback to curated suggestions when no API key
      return this.getFallbackSuggestions();
    }

    try {
      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': window.location.origin,
          'X-Title': 'Infinit AI Music Generator'
        },
        body: JSON.stringify({
          model: 'anthropic/claude-3.5-sonnet',
          messages: [
            {
              role: 'system',
              content: 'You are a creative music prompt generator. Generate exactly 3 inspiring, diverse words that would make interesting music. Words should be evocative and span different categories (genres, moods, imagery). Return only the 3 words separated by commas, nothing else.'
            },
            {
              role: 'user',
              content: 'Generate 3 creative words for music generation'
            }
          ],
          max_tokens: 50,
          temperature: 0.9
        })
      });

      if (!response.ok) {
        throw new Error(`OpenRouter API error: ${response.status}`);
      }

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content?.trim();
      
      if (content) {
        return content.split(',').map((word: string) => word.trim()).slice(0, 3);
      }
      
      return this.getFallbackSuggestions();
    } catch (error) {
      console.error('OpenRouter API call failed:', error);
      return this.getFallbackSuggestions();
    }
  }

  private getFallbackSuggestions(): string[] {
    const suggestions = [
      // Genres
      ['jazz', 'electronic', 'ambient'], ['rock', 'classical', 'folk'], ['blues', 'funk', 'soul'],
      ['techno', 'indie', 'reggae'], ['metal', 'pop', 'country'], ['hip-hop', 'R&B', 'gospel'],
      
      // Moods
      ['dreamy', 'energetic', 'melancholic'], ['uplifting', 'mysterious', 'peaceful'],
      ['intense', 'playful', 'nostalgic'], ['romantic', 'epic', 'minimalist'],
      ['dark', 'bright', 'ethereal'], ['groovy', 'meditative', 'chaotic'],
      
      // Imagery
      ['forest', 'ocean', 'city'], ['mountain', 'space', 'home'], ['journey', 'memory', 'dream'],
      ['sunrise', 'storm', 'garden'], ['desert', 'river', 'sky'], ['fire', 'ice', 'wind'],
      
      // Mixed concepts
      ['vintage', 'futuristic', 'organic'], ['crystalline', 'flowing', 'pulsing'],
      ['whispered', 'soaring', 'grounded'], ['neon', 'wooden', 'metallic']
    ];
    
    const randomSet = suggestions[Math.floor(Math.random() * suggestions.length)];
    return [...randomSet];
  }
}
