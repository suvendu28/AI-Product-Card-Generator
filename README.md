# AI Product Card Generator

## Assignment Requirements Met

This project fulfills all requirements:

| Requirement | Implementation |
| Form with product name + category | ProductForm component with input fields and category chips |
| "Generate Details" button | Submit button with loading states and disabled states |
| AI through REST API | Google Gemini API integration |
| Title, description, tags | AI generates all three in JSON format |
| Styled product card | ProductCard component with gradient design and hover effects |
| Simple state management | React useState hooks for loading, error, and product data |
| React framework | Create React App with component-based architecture |

## AI Integration (REST API)

This application integrates with **Google Gemini API** for AI content generation:

### API Details
- **Provider**: Google AI (Gemini Pro)
- **Model**: gemini-pro
- **Authentication**: API Key via environment variable (starts with "AIza")
- **Cost**: **Completely FREE** (60 requests per minute)
- **Rate Limits**: 60 requests per minute, suitable for demo and development

## How AI is Used

#### 1. **Title Generation**
AI creates catchy, SEO-optimized product titles based on product name and category.