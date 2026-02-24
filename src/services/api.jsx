import axios from 'axios';

const GEMINI_API_KEY = process.env.REACT_APP_GEMINI_API_KEY;
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

export const generateProductDetails = async (productName, category) => {
  if (!productName || !category) {
    throw new Error('Product name and category are required');
  }

  if (!GEMINI_API_KEY) {
    console.warn('Gemini API key not found. Using fallback data.');
    return generateFallbackData(productName, category);
  }

  try {
    console.log('Calling Google Gemini API...');
    
    const prompt = `Generate product card details for a product with these details:
    Product Name: ${productName}
    Category: ${category}
    
    Please provide the following in JSON format only (no other text):
    {
      "title": "A catchy, SEO-friendly product title (max 60 characters)",
      "description": "A compelling short product description (max 150 characters)",
      "tags": ["tag1", "tag2", "tag3", "tag4", "tag5"] (5 relevant keywords)
    }
    
    Make the title creative and engaging. Description should highlight key features.
    Tags should be relevant for search and categorization.`;

    const response = await axios.post(
      `${GEMINI_API_URL}?key=${GEMINI_API_KEY}`,
      {
        contents: [{
          parts: [{
            text: prompt
          }]
        }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 500,
        }
      },
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );

    const generatedText = response.data.candidates[0].content.parts[0].text;
    console.log('Gemini Response:', generatedText);

    const jsonMatch = generatedText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('Could not parse JSON from Gemini response');
    }

    const productData = JSON.parse(jsonMatch[0]);
    
    if (!productData.title || !productData.description || !Array.isArray(productData.tags)) {
      throw new Error('Invalid response format from Gemini');
    }

    return productData;

  } catch (error) {
    console.error('Gemini API Error:', error.response?.data || error.message);
    
    console.log('Using fallback data due to API error');
    return generateFallbackData(productName, category);
  }
};

function generateFallbackData(productName, category) {
  const categoryLower = category.toLowerCase();
  
  let titlePrefix = 'Premium';
  if (categoryLower.includes('elect')) titlePrefix = 'Smart';
  else if (categoryLower.includes('fashion')) titlePrefix = 'Designer';
  else if (categoryLower.includes('home')) titlePrefix = 'Elegant';
  else if (categoryLower.includes('sport')) titlePrefix = 'Pro';
  
  let titleSuffix = '';
  if (Math.random() > 0.5) titleSuffix = ' Pro';
  else if (Math.random() > 0.5) titleSuffix = ' Plus';
  
  const title = `${titlePrefix} ${productName}${titleSuffix}`;
  
  const descriptions = [
    `Experience the best ${productName} in ${category}. Premium quality and excellent features.`,
    `Discover amazing ${productName} for ${category} lovers. Perfect for daily use.`,
    `Upgrade your ${category} collection with this stunning ${productName}.`,
    `The ultimate ${productName} for ${category} enthusiasts. Satisfaction guaranteed.`
  ];
  const description = descriptions[Math.floor(Math.random() * descriptions.length)];
  
  const baseTags = [productName.toLowerCase(), category.toLowerCase()];
  const extraTags = ['premium', 'quality', 'trending', 'new', 'best', 'top', 'featured'];
  const shuffled = [...extraTags].sort(() => 0.5 - Math.random());
  const tags = [...new Set([...baseTags, ...shuffled.slice(0, 3)])].slice(0, 5);
  
  return { title, description, tags };
}