# Azure Multi-Model Chat Setup Guide

This project uses the AI SDK chatbot template enhanced with support for multiple Azure OpenAI models and image generation capabilities.

## Features

- **Multiple Chat Models**: Switch between GPT-4o, GPT-4 Turbo, GPT-4o Mini, and GPT-3.5 Turbo
- **Image Generation**: Generate images using DALL-E 3 or DALL-E 2
- **Model Persistence**: Selected models are saved to local storage
- **Azure OpenAI Integration**: Native support for Azure endpoints with API key authentication
- **Fallback Support**: Non-Azure models can still be used via the Vercel AI Gateway

## Prerequisites

1. **Node.js 18+** and pnpm
2. **Azure Subscription** with Azure OpenAI resource
3. **Azure OpenAI Deployments** created for your desired models

## Azure Setup

### Step 1: Create Azure OpenAI Resource

1. Go to [Azure Portal](https://portal.azure.com)
2. Create a new "Azure OpenAI" resource
3. Note the resource name (e.g., `my-openai-resource`)
4. Go to "Keys and Endpoint" section, copy your API key

### Step 2: Create Model Deployments

In Azure OpenAI Studio (https://oai.azure.com/):

1. Go to **Deployments**
2. Create a new deployment for each model you want:
   - **GPT-4o**: deployment name `gpt-4o`
   - **GPT-4 Turbo**: deployment name `gpt-4-turbo`
   - **GPT-4o Mini**: deployment name `gpt-4o-mini`
   - **GPT-3.5 Turbo**: deployment name `gpt-35-turbo`
   - **DALL-E 3**: deployment name `dall-e-3`
   - **DALL-E 2**: deployment name `dall-e-2`

Note: Deployment names must exactly match the model IDs used in the code, or modify `lib/ai/models.ts` accordingly.

### Step 3: Configure Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Fill in your Azure OpenAI credentials:

```env
# Azure OpenAI Configuration
AZURE_OPENAI_RESOURCE_NAME=my-openai-resource
AZURE_OPENAI_DEPLOYMENT_NAME=gpt-4o
AZURE_OPENAI_API_KEY=your-api-key-here
AZURE_OPENAI_API_VERSION=2024-10-21

# For image generation (can be same as above if using same resource)
AZURE_OPENAI_IMAGE_DEPLOYMENT_NAME=dall-e-3
```

## Running Locally

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Open http://localhost:3000
```

## Using the Model Selector

1. Open the chat interface
2. At the top, you'll see the **Model Selector** dropdown
3. Choose your desired chat model (GPT-4o, GPT-4 Turbo, etc.)
4. Optionally select an image generation model
5. Start chatting!

Selected models are automatically saved and will persist on refresh.

## API Routes

### Chat Endpoint
- **Route**: `/api/chat`
- **Method**: POST
- **Model**: Uses selected chat model from `useModelSelector()`
- **Supports**: Text-based conversations with tool use (if model supports)

### Image Generation Endpoint
- **Route**: `/api/generate-image`
- **Method**: POST
- **Body**: `{ prompt: string, imageModel: string }`
- **Response**: Generated image URL and metadata

Example:
```javascript
const response = await fetch('/api/generate-image', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    prompt: 'A serene mountain landscape at sunset',
    imageModel: 'azure/dall-e-3'
  })
});
const result = await response.json();
console.log(result.result); // Image generation result
```

## Adding Custom Models

To add more models:

### 1. Update `lib/ai/models.ts`

```typescript
export const chatModels: ChatModel[] = [
  {
    id: "azure/your-model",
    name: "Your Model Name",
    provider: "azure",
    description: "Description of your model",
  },
  // ... existing models
];
```

### 2. Create Deployment in Azure

Deploy the model in Azure OpenAI Studio with matching deployment name.

### 3. Update the Model Selector

The UI will automatically pick up new models from the `chatModels` array.

## Troubleshooting

### "Azure OpenAI configuration missing"
- Ensure all three env vars are set: `AZURE_OPENAI_RESOURCE_NAME`, `AZURE_OPENAI_API_KEY`, `AZURE_OPENAI_DEPLOYMENT_NAME`
- Check `.env.local` exists and has correct values
- Verify values don't have extra whitespace

### "Image generation failed"
- Ensure `AZURE_OPENAI_IMAGE_DEPLOYMENT_NAME` is set
- Verify the deployment exists in Azure OpenAI Studio
- Check the model has image generation enabled

### "Model not found"
- Ensure the deployment name in Azure matches the model ID in `lib/ai/models.ts`
- Verify the deployment is in the same Azure region
- Check Azure OpenAI Studio > Deployments to confirm it exists

### Using Non-Azure Models

Even if you don't have Azure configured, you can still use other providers via the Vercel AI Gateway:

1. Set `AI_GATEWAY_API_KEY` in `.env.local`
2. Use non-Azure model IDs like `deepseek/deepseek-v3.2`
3. The app will automatically route to the gateway

## Production Deployment

### Vercel Deployment

1. Push to GitHub
2. Import project to Vercel
3. Add environment variables:
   - `AZURE_OPENAI_RESOURCE_NAME`
   - `AZURE_OPENAI_API_KEY`
   - `AZURE_OPENAI_DEPLOYMENT_NAME`
   - `AUTH_SECRET` (generate with `openssl rand -base64 32`)
   - `POSTGRES_URL` (for chat history)
   - `REDIS_URL` (for rate limiting)
4. Deploy!

### Docker/Self-hosted

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY . .
RUN pnpm install
RUN pnpm build
CMD ["pnpm", "start"]
```

Ensure all env vars are set in your hosting environment.

## Support

For issues with:
- **Azure OpenAI**: See [Azure docs](https://learn.microsoft.com/azure/cognitive-services/openai/)
- **AI SDK**: See [Vercel AI SDK docs](https://sdk.vercel.ai)
- **Chat UI**: Check existing GitHub issues in this repo

## Next Steps

1. **Add custom system prompts** in `lib/ai/prompts.ts`
2. **Implement custom tools** in `agent/tools/`
3. **Customize the UI** in `components/`
4. **Add database-backed chat history** with Postgres
