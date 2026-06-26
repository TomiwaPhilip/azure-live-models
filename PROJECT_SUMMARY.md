# Azure Multi-Model Chat - Project Summary

## What You Have

A production-ready **Next.js web chat application** with support for **multiple Azure OpenAI models** and **image generation capabilities**.

### Core Features

✅ **Multi-Model Chat Interface**
- Switch between GPT-4o, GPT-4 Turbo, GPT-4o Mini, GPT-3.5 Turbo
- Model selection dropdown with localStorage persistence
- Clean, modern UI with Tailwind CSS and shadcn/ui components

✅ **Image Generation**
- Generate images using DALL-E 3 or DALL-E 2
- Dedicated `/api/generate-image` endpoint
- Support for different image sizes and quality levels

✅ **Azure OpenAI Integration**
- Native routing to Azure endpoints with API key authentication
- Secure environment variable configuration
- Fallback support for non-Azure models via Vercel AI Gateway

✅ **Production-Ready Architecture**
- Next.js 16 with React 19
- Authentication with next-auth (pre-configured)
- Database support with Postgres + Drizzle ORM
- Rate limiting with Redis (pre-configured)
- Full TypeScript support

## Quick Start

### 1. Configure Azure Credentials

Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Fill in your Azure OpenAI credentials:
```env
AZURE_OPENAI_RESOURCE_NAME=your-resource-name
AZURE_OPENAI_DEPLOYMENT_NAME=gpt-4o
AZURE_OPENAI_API_KEY=your-api-key
AZURE_OPENAI_IMAGE_DEPLOYMENT_NAME=dall-e-3
```

### 2. Install & Run

```bash
# Install dependencies (if not already done)
pnpm install

# Start development server
pnpm dev

# Open http://localhost:3000
```

### 3. Use the Chat

1. Open the chat interface
2. Use the model selector dropdown to choose your model
3. Start chatting!
4. To generate images, select an image model from the dropdown

## Project Structure

```
app/
├── (chat)/           # Chat interface
│   ├── actions.ts    # Server actions
│   ├── layout.tsx    # Layout with sidebar
│   └── page.tsx      # Chat page
├── (auth)/           # Authentication
├── api/              # API routes
│   ├── chat          # Chat endpoint
│   └── generate-image # Image generation
└── layout.tsx        # Root layout

lib/
├── ai/
│   ├── models.ts      # Model definitions (chat + image models)
│   ├── providers.ts   # Model instantiation and routing
│   ├── model-selector.ts  # Client-side model selection hook
│   └── prompts.ts     # System prompts
├── db/               # Database
└── utils.ts          # Utilities

components/
├── chat/             # Chat UI components
├── model-selector.tsx # Model selection dropdown
└── ...
```

## Key Files

| File | Purpose |
|------|---------|
| `lib/ai/models.ts` | Defines available chat and image models |
| `lib/ai/providers.ts` | Routes models to providers (Azure/Gateway) |
| `lib/ai/model-selector.ts` | Client-side model selection state |
| `components/model-selector.tsx` | Model selection UI dropdown |
| `app/api/generate-image/route.ts` | Image generation endpoint |
| `.env.local` | Azure credentials (Git-ignored) |
| `AZURE_SETUP.md` | Detailed setup guide |

## Environment Variables

```env
# Core (pre-configured)
AUTH_SECRET=          # For authentication
POSTGRES_URL=         # Chat history database
REDIS_URL=            # Rate limiting

# Azure OpenAI (required for your setup)
AZURE_OPENAI_RESOURCE_NAME=      # Your Azure resource name
AZURE_OPENAI_DEPLOYMENT_NAME=    # GPT model deployment name
AZURE_OPENAI_API_KEY=            # Your API key
AZURE_OPENAI_IMAGE_DEPLOYMENT_NAME= # DALL-E deployment name (optional)

# Optional
AZURE_OPENAI_API_VERSION=        # Defaults to 2024-10-21
AI_GATEWAY_API_KEY=              # For non-Azure models
```

## API Routes

### Chat
- **POST** `/api/chat`
- Request: `{ messages: [], model?: "azure/gpt-4o" }`
- Response: Streamed text response

### Chat Stream
- **GET** `/api/chat/[id]/stream`
- Response: Streamed chat continuation for specific chat

### Generate Image
- **POST** `/api/generate-image`
- Request: `{ prompt: string, imageModel: "azure/dall-e-3" }`
- Response: `{ result: { url, size, ... } }` or `{ error: string }`

### Models List
- **GET** `/api/models`
- Response: List of available models

See `AZURE_SETUP.md` for detailed API documentation.

## Development

### Add New Models

1. Update `lib/ai/models.ts`:
   ```typescript
   {
     id: "azure/new-model",
     name: "New Model",
     provider: "azure",
     description: "Description"
   }
   ```

2. Create deployment in Azure OpenAI Studio
3. The model selector UI auto-updates

### Customize Prompts

Edit `lib/ai/prompts.ts` to change system prompts for different conversation styles.

### Modify Chat UI

- Chat interface: `app/(chat)/page.tsx`
- Chat messages: `components/chat/message.tsx`
- Message input: `components/chat/chat-input.tsx`

## Production Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Connect to Vercel
3. Add environment variables
4. Deploy!

### Docker/Self-hosted
1. Build Docker image with included Dockerfile
2. Set environment variables
3. Deploy to your infrastructure

See `AZURE_SETUP.md` for detailed deployment guide.

## Support

### Issues?
1. Check `AZURE_SETUP.md` troubleshooting section
2. Verify Azure configuration in `.env.local`
3. Ensure model deployments exist in Azure OpenAI Studio
4. Check server logs: `pnpm dev`

### Want to Learn More?
- [AI SDK Docs](https://sdk.vercel.ai)
- [Azure OpenAI Docs](https://learn.microsoft.com/azure/cognitive-services/openai/)
- [Next.js Docs](https://nextjs.org/docs)

## Next Steps

1. **Test locally** with your Azure credentials
2. **Customize prompts** for your use case
3. **Add tools/plugins** for extended functionality
4. **Deploy to Vercel** for production use

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Next.js 16 (App Router)
- **AI**: Vercel AI SDK v6, Azure OpenAI
- **Database**: Postgres, Drizzle ORM
- **Auth**: next-auth v5
- **Caching**: Redis
- **Deployment**: Vercel, Docker

---

**Ready to go!** Start with `pnpm dev` and open http://localhost:3000 🚀
