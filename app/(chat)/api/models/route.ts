import { headers as nextHeaders } from "next/headers";
import { getCapabilities } from "@/lib/ai/models";
import { getConfiguredAzureChatModels } from "@/lib/ai/azure-models";

export async function GET() {
  // Access request headers to opt this route out of static prerendering
  // so the model list always reflects the current env configuration.
  await nextHeaders();

  const headers = {
    "Cache-Control": "no-store, no-cache, must-revalidate",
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
