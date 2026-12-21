import type { Model } from "@opencode/plugin";
import type { ModelCost, Modalities } from "@opencode-ai/models";

export type {
  ModelMetadata as ModelsDevModel,
  ModelMetadataMap as ModelsDevData,
} from "@opencode-ai/models";

/** A discovery draft, before OpenCode defaults are applied. */
export type DiscoveredModelInfo = Omit<{
  -readonly [Key in keyof Model.Info]?: Model.Info[Key];
}, "capabilities" | "limit"> & {
  capabilities?: Partial<Model.Info["capabilities"]>;
  limit?: Partial<Model.Info["limit"]>;
};

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type Logger = (
  level: "info" | "warn" | "error",
  message: string,
) => void | Promise<void>;

export interface LiteLLMModel {
  id: string;
  mode?: string;
  object?: string;
  created?: number;
  owned_by?: string;
}

/** Coerce a value to number, returning undefined if it's not a valid number. */
export function toNum(v: unknown): number | undefined {
  if (typeof v === "number") return Number.isFinite(v) && v >= 0 ? v : undefined;
  if (typeof v === "string") {
    if (v.trim() === "") return undefined;
    const n = Number(v);
    return Number.isFinite(n) && n >= 0 ? n : undefined;
  }
  return undefined;
}



export type LiteLLMModelInfo = {
  id?: string;
  db_model?: boolean;
  cache_creation_input_token_cost?: number | string;
  cache_creation_input_token_cost_above_1hr?: number | string;
  cache_read_input_token_cost?: number | string;
  input_cost_per_token?: unknown | number | string;
  output_cost_per_token?: number | string;
  key?: string;
  max_tokens?: number | string;
  max_input_tokens?: number | string;
  max_output_tokens?: number | string;
  input_cost_per_token_flex?: unknown | number | string;
  input_cost_per_token_priority?: number | string;
  cache_creation_input_token_cost_above_200k_tokens?: number | string;
  cache_read_input_token_cost_above_200k_tokens?: number | string;
  cache_read_input_token_cost_above_272k_tokens?: number | string;
  cache_read_input_token_cost_flex?: unknown;
  cache_read_input_token_cost_priority?: number | string;
  input_cost_per_character?: unknown;
  input_cost_per_token_above_128k_tokens?: unknown | number | string;
  input_cost_per_token_above_200k_tokens?: number | string;
  input_cost_per_token_above_272k_tokens?: number | string;
  input_cost_per_query?: unknown;
  input_cost_per_second?: unknown;
  input_cost_per_audio_token?: number | string;
  input_cost_per_image_token?: unknown;
  input_cost_per_image?: unknown;
  input_cost_per_audio_per_second?: unknown;
  input_cost_per_video_per_second?: unknown;
  input_cost_per_token_batches?: number | string;
  output_cost_per_token_batches?: number | string;
  output_cost_per_token_flex?: unknown;
  output_cost_per_token_priority?: number | string;
  output_cost_per_audio_token?: unknown;
  output_cost_per_character?: unknown;
  output_cost_per_reasoning_token?: number | string;
  output_cost_per_token_above_128k_tokens?: unknown;
  output_cost_per_character_above_128k_tokens?: unknown;
  output_cost_per_token_above_200k_tokens?: number | string;
  output_cost_per_token_above_272k_tokens?: number | string;
  output_cost_per_second?: unknown;
  output_cost_per_second_1080p?: unknown;
  output_cost_per_video_per_second?: unknown;
  output_cost_per_image?: number | string;
  output_cost_per_image_token?: unknown;
  output_vector_size?: number | string;
  citation_cost_per_token?: unknown;
  tiered_pricing?: unknown;
  litellm_provider?: string;
  mode?: string;
  supports_system_messages?: boolean;
  supports_response_schema?: boolean;
  supports_vision?: boolean;
  supports_function_calling?: boolean;
  supports_tool_choice?: boolean;
  supports_assistant_prefill?: boolean;
  supports_prompt_caching?: boolean;
  supports_audio_input?: boolean;
  supports_audio_output?: boolean;
  supports_pdf_input?: boolean;
  supports_embedding_image_input?: unknown;
  supports_native_streaming?: boolean;
  supports_native_structured_output?: boolean;
  supports_web_search?: boolean;
  supports_url_context?: boolean;
  supports_reasoning?: boolean;
  supports_none_reasoning_effort?: boolean;
  supports_minimal_reasoning_effort?: boolean;
  supports_low_reasoning_effort?: unknown;
  supports_xhigh_reasoning_effort?: boolean;
  supports_max_reasoning_effort?: boolean;
  supports_computer_use?: boolean;
  search_context_cost_per_query?: Record<string, unknown>;
  tpm?: unknown;
  rpm?: unknown;
  ocr_cost_per_page?: unknown;
  annotation_cost_per_page?: unknown;
  provider_specific_entry?: unknown;
  uses_embed_content?: unknown;
  supported_openai_params?: string[];
  updated_at?: unknown;
  updated_by?: unknown;
  created_at?: unknown;
  created_by?: unknown;
  base_model?: string;
  tier?: unknown;
  team_id?: unknown;
  team_public_model_name?: unknown;
  reasoning?: boolean;
};

export interface LiteLLMParams {
  vertex_project?: string;
  vertex_location?: string;
  use_in_pass_through?: boolean;
  use_litellm_proxy?: boolean;
  merge_reasoning_content_in_choices?: boolean;
  model?: string;
  api_base?: string;
  api_version?: string;
  custom_llm_provider?: string;
  aws_region_name?: string;
  encoding_format?: string;
  allowed_openai_params?: string[];
  base_model?: string;
  drop_params?: boolean;
  [key: string]: unknown;
}

export interface LiteLLMModelInfoEntry {
  model_name: string;
  litellm_params: LiteLLMParams;
  model_info: LiteLLMModelInfo;
}

export interface LiteLLMModelInfoResponse {
  data: LiteLLMModelInfoEntry[];
}

export interface LiteLLMModelsResponse {
  object: string;
  data: LiteLLMModel[];
}

export type OpenCodeModelCost = ModelCost;
export type OpenCodeModelLimit = {
  -readonly [Key in keyof Model.Info["limit"]]: Model.Info["limit"][Key];
};
export type OpenCodeModelModalities = Modalities;

export interface OpenCodeModelEntry {
  id?: string;
  /** Legacy config name for the V2 model-level runtime package. */
  npm?: string;
  name?: string;
  family?: string;
  attachment?: boolean;
  reasoning?: boolean;
  tool_call?: boolean;
  interleaved?: boolean | { field: "reasoning_content" | "reasoning_details" };
  cost?: OpenCodeModelCost;
  limit?: OpenCodeModelLimit;
  modalities?: OpenCodeModelModalities;
  options?: Record<string, unknown>;
}

export interface OpenCodeDiscoveryOptions {
  discovery?: boolean;
  discoveryBaseURL?: string;
  discoveryTimeout?: number;
  discoveryCache?: string;
  enrichExistingModels?: boolean;
  enhanceFromModelsDev?: boolean;
  modelsDevIgnorePrefixes?: string[];
  modelsDevIgnorePostfixes?: string[];
}

export interface OpenCodeProvider {
  npm?: string;
  name?: string;
  headers?: Readonly<Record<string, string>>;
  options?: {
    baseURL?: string;
    apiKey?: string;
    "opencode-model-discovery"?: OpenCodeDiscoveryOptions;
    [key: string]: unknown;
  };
  models?: Record<string, OpenCodeModelEntry>;
  [key: string]: unknown;
}

export interface OpenCodeConfig {
  $schema?: string;
  provider?: Record<string, OpenCodeProvider | undefined>;
  [key: string]: unknown;
}
