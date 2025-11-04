/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import type { Config } from '@yogthos/ollama-code-core';
import { AuthType, OutputFormat } from '@yogthos/ollama-code-core';
import { validateAuthMethod } from './config/auth.js';
import { type LoadedSettings } from './config/settings.js';
import { handleError } from './utils/errors.js';

export async function validateNonInteractiveAuth(
  _configuredAuthType: AuthType | undefined,
  _useExternalAuth: boolean | undefined,
  nonInteractiveConfig: Config,
  _settings: LoadedSettings,
) {
  try {
    // For Ollama, we always use USE_OLLAMA auth type
    const authType = AuthType.USE_OLLAMA;

    const err = validateAuthMethod(String(authType));
    if (err != null) {
      throw new Error(err);
    }

    await nonInteractiveConfig.refreshAuth(authType);
    return nonInteractiveConfig;
  } catch (error) {
    if (nonInteractiveConfig.getOutputFormat() === OutputFormat.JSON) {
      handleError(
        error instanceof Error ? error : new Error(String(error)),
        nonInteractiveConfig,
        1,
      );
    } else {
      console.error(error instanceof Error ? error.message : String(error));
      process.exit(1);
    }
  }
}
