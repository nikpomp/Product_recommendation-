const apiKey = process.env.REACT_APP_OPENAI_API_KEY;

export const getAIRecommendations = async (input, products) => {
  if (!apiKey) {
    throw new Error('API key missing');
  }

  const productStr = products.map(p => `${p.id}: ${p.name} ($${p.price}, ${p.category})`).join('\n');

  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: `Product list:\n${productStr}\n\nReturn JSON array of matching product IDs. Example: [1, 3, 5]`
        },
        {
          role: 'user',
          content: input
        }
      ],
      temperature: 0.7,
      max_tokens: 150
    })
  });

  if (!res.ok) {
    throw new Error(`API error: ${res.statusText}`);
  }

  const data = await res.json();
  const text = data.choices[0].message.content.trim();
  
  let ids;
  try {
    ids = JSON.parse(text);
  } catch (e) {
    const match = text.match(/\[[\d,\s]+\]/);
    if (match) {
      ids = JSON.parse(match[0]);
    } else {
      throw new Error('Failed to parse response');
    }
  }

  if (!Array.isArray(ids)) {
    throw new Error('Invalid response format');
  }

  return ids;
};

