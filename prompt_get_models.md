Nano's Docs


```
Models
GET
/
v1
/
models
​
Overview
The /api/v1/models endpoint provides a list of available text generation models. It supports optional detailed information including pricing data. The endpoint maintains full backwards compatibility while adding powerful new features. For embedding models, use the dedicated /api/v1/embedding-models endpoint which provides comprehensive information about all available embedding models.
​
Features

    Basic Mode: Standard OpenAI-compatible model listing
    Detailed Mode: Enhanced information with pricing and model descriptions

​
Query Parameters
Parameter	Type	Default	Description
detailed	boolean	false	Returns detailed model information including pricing
​
Authentication
Authentication is optional but enables user-specific pricing in detailed mode:
Header	Format	Required	Description
Authorization	Bearer {api_key}	Optional	API key for user-specific pricing
x-api-key	{api_key}	Optional	Alternative API key header
​
Response Formats
​
Basic Response (Default)
Standard OpenAI-compatible format without pricing information:
Copy

{
  "object": "list",
  "data": [
    {
      "id": "gpt-4o-mini",
      "object": "model",
      "created": 1704067200,
      "owned_by": "openai"
    },
    {
      "id": "claude-3-5-sonnet-20241022",
      "object": "model", 
      "created": 1704067200,
      "owned_by": "anthropic"
    }
  ]
}

​
Detailed Response
Enhanced format with model descriptions, context lengths, and pricing:
Copy

{
  "object": "list",
  "data": [
    {
      "id": "gpt-4o-mini",
      "object": "model",
      "created": 1704067200,
      "owned_by": "openai",
      "name": "GPT-4o Mini",
      "description": "OpenAI's affordable and intelligent small model for fast, lightweight tasks",
      "context_length": 128000,
      "pricing": {
        "prompt": 0.00015,
        "completion": 0.0006,
        "currency": "USD",
        "unit": "per_million_tokens"
      }
    },
    {
      "id": "claude-3-5-sonnet-20241022",
      "object": "model",
      "created": 1704067200,
      "owned_by": "anthropic",
      "name": "Claude 3.5 Sonnet",
      "description": "Anthropic's most intelligent model, combining top-tier performance with improved speed",
      "context_length": 200000,
      "pricing": {
        "prompt": 0.003,
        "completion": 0.015,
        "currency": "USD", 
        "unit": "per_million_tokens"
      }
    }
  ]
}
```

Generate a Deno .ts script that generates config files according to Zed's docs

```
OpenAI API Compatible

Zed supports using OpenAI compatible APIs by specifying a custom api_url and available_models for the OpenAI provider. This is useful for connecting to other hosted services (like Together AI, Anyscale, etc.) or local models.

You can add a custom, OpenAI-compatible model either via the UI or by editing your settings.json.

To do it via the UI, go to the Agent Panel settings (agent: open settings) and look for the "Add Provider" button to the right of the "LLM Providers" section title. Then, fill up the input fields available in the modal.

To do it via your settings.json, add the following snippet under language_models:

{
  "language_models": {
    "openai": {
      "api_url": "https://api.together.xyz/v1", // Using Together AI as an example
      "available_models": [
        {
          "name": "mistralai/Mixtral-8x7B-Instruct-v0.1",
          "display_name": "Together Mixtral 8x7B",
          "max_tokens": 32768,
          "capabilities": {
            "tools": true,
            "images": false,
            "parallel_tool_calls": false,
            "prompt_cache_key": false
          }
        }
      ]
    }
  }
}

By default, OpenAI-compatible models inherit the following capabilities:

    tools: true (supports tool/function calling)
    images: false (does not support image inputs)
    parallel_tool_calls: false (does not support parallel_tool_calls parameter)
    prompt_cache_key: false (does not support prompt_cache_key parameter)

Note that LLM API keys aren't stored in your settings file. So, ensure you have it set in your environment variables (OPENAI_API_KEY=<your api key>) so your settings can pick it up.
OpenRouter

OpenRouter provides access to multiple AI models through a single API. It supports tool use for compatible models.

    Visit OpenRouter and create an account
    Generate an API key from your OpenRouter keys page
    Open the settings view (agent: open settings) and go to the OpenRouter section
    Enter your OpenRouter API key

The OpenRouter API key will be saved in your keychain.

Zed will also use the OPENROUTER_API_KEY environment variable if it's defined.`
```

The script should take an argument to config.settings path, and override relevant fields in the settings in place, without interfering other configs.