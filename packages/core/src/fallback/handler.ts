/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Config } from '../config/config.js';

export async function handleFallback(
  _config: Config,
  _failedModel: string,
  _authType?: string,
  _error?: unknown,
): Promise<string | boolean | null> {
  // Ollama doesn't support fallback to different models in the same way
  // Always return null to skip fallback logic
  return null;
}
