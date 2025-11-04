/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import { AuthType } from '@yogthos/ollama-code-core';

export function validateAuthMethod(authMethod: string): string | null {
  if (authMethod === AuthType.USE_OLLAMA) {
    // Ollama doesn't require authentication
    // Just verify the base URL is accessible if needed
    return null;
  }

  return 'Invalid auth method selected. Only Ollama is supported.';
}
