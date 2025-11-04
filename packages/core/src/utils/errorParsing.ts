/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  isApiError,
  isStructuredError,
} from './quotaErrorDetection.js';
import type { AuthType } from '../core/contentGenerator.js';

// Legacy user tier enum for compatibility
export enum UserTierId {
  FREE = 'FREE',
  LEGACY = 'LEGACY',
  STANDARD = 'STANDARD',
}

function getRateLimitMessage(): string {
  // For Ollama, just return a simple message
  return '\nRate limit or connection error with Ollama server. Please check your local Ollama installation.';
}

export function parseAndFormatApiError(
  error: unknown,
  _authType?: AuthType,
  _userTier?: UserTierId,
  _currentModel?: string,
  _fallbackModel?: string,
): string {
  if (isStructuredError(error)) {
    let text = `[API Error: ${error.message}]`;
    if (error.status === 429) {
      text += getRateLimitMessage();
    }
    return text;
  }

  // The error message might be a string containing a JSON object.
  if (typeof error === 'string') {
    const jsonStart = error.indexOf('{');
    if (jsonStart === -1) {
      return `[API Error: ${error}]`; // Not a JSON error, return as is.
    }

    const jsonString = error.substring(jsonStart);

    try {
      const parsedError = JSON.parse(jsonString) as unknown;
      if (isApiError(parsedError)) {
        let finalMessage = parsedError.error.message;
        try {
          // See if the message is a stringified JSON with another error
          const nestedError = JSON.parse(finalMessage) as unknown;
          if (isApiError(nestedError)) {
            finalMessage = nestedError.error.message;
          }
        } catch (_e) {
          // It's not a nested JSON error, so we just use the message as is.
        }
        let text = `[API Error: ${finalMessage} (Status: ${parsedError.error.status})]`;
        if (parsedError.error.code === 429) {
          text += getRateLimitMessage();
        }
        return text;
      }
    } catch (_e) {
      // Not a valid JSON, fall through and return the original message.
    }
    return `[API Error: ${error}]`;
  }

  return '[API Error: An unknown error occurred.]';
}
