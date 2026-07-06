import { getCapabilities } from "@/lib/ai/models";
import { getConfiguredAzureChatModels } from "@/lib/ai/azure-models";

export async function GET() {
  const headers = {
    "Cache-Control": "public, max-age=86400, s-maxage=86400",
  };

  const curatedCapabilities = await getCapabilities();
  const configuredModels = getConfiguredAzureChatModels();

  return Response.json(
    {
      models: configuredModels,
      capabilities: Object.fromEntries(
        configuredModels.map((model) => [
          model.id,
          curatedCapabilities[model.id] ?? {
            tools: true,
            vision: true,
            reasoning: false,
          },
        ])
      ),
    },
    { headers }
  );
}
