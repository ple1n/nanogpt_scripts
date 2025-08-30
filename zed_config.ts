import { parse } from "@std/jsonc";

interface Model {
  id: string;
  object: string;
  created: number;
  owned_by: string;
  name?: string;
  description?: string;
  context_length?: number;
  pricing?: object;
}

interface Settings {
  language_models?: {
    openai?: {
      api_url?: string;
      available_models?: Array<{
        name: string;
        display_name: string;
        max_tokens: number;
        capabilities: {
          tools: boolean;
          images: boolean;
          parallel_tool_calls: boolean;
          prompt_cache_key: boolean;
        };
      }>;
    };
  };
}

async function updateZedConfig(settingsPath: string, apiUrl: string) {
  try {
    // Fetch models from API with POST method
    const response = await fetch(`${apiUrl}/v1/models`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${Deno.env.get("NANOGPT_KEY")}`
      }
    });

    const { data } = await response.json() as { data: Model[] };

    // Read and parse existing settings with JSONC
    const jsonString = await Deno.readTextFile(settingsPath);
    const settings: Settings = parse(jsonString) as Settings;

    // Update settings with new models
    settings.language_models = settings.language_models || {};
    settings.language_models.openai = settings.language_models.openai || {};
    settings.language_models.openai.api_url = apiUrl;
    settings.language_models.openai.available_models = data.map(model => ({
      name: model.id,
      display_name: model.name || model.id,
      max_tokens: model.context_length || 4096,
      capabilities: {
        tools: true,
        images: false,
        parallel_tool_calls: false,
        prompt_cache_key: false
      }
    }));

    // Write updated settings back to file
    await Deno.writeTextFile(settingsPath, JSON.stringify(settings, null, 2));
    console.log(`Successfully updated ${settingsPath}`);
  } catch (error) {
    console.error(`Error updating config: ${error instanceof Error ? error.stack : error}`);
  }
}

// Usage: deno run -A zed_config.ts /path/to/settings.json [apiUrl]
if (import.meta.main) {
  const [settingsPath, apiUrl = "https://nano-gpt.com/api"] = Deno.args;
  if (!settingsPath) {
    console.error("Usage: deno run -A zed_config.ts <settingsPath> [apiUrl]");
    console.error("Default API URL: https://nano-gpt.com/api/v1");
    Deno.exit(1);
  }
  updateZedConfig(settingsPath, apiUrl);
}
