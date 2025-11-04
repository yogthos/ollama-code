/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback, useEffect } from 'react';
import type { LoadedSettings } from '../../config/settings.js';
import { SettingScope } from '../../config/settings.js';
import type { Config } from '@yogthos/ollama-code-core';
import {
  AuthType,
  getErrorMessage,
} from '@yogthos/ollama-code-core';
import { AuthState } from '../types.js';
import { validateAuthMethod } from '../../config/auth.js';

export function validateAuthMethodWithSettings(
  authType: AuthType,
  _settings: LoadedSettings,
): string | null {
  // Ollama doesn't use enforced types or external auth
  return validateAuthMethod(authType);
}

export const useAuthCommand = (settings: LoadedSettings, config: Config) => {
  const unAuthenticated =
    settings.merged.security?.auth?.selectedType === undefined;

  // Auto-configure Ollama if no auth type is set
  useEffect(() => {
    if (unAuthenticated) {
      settings.setValue(SettingScope.User, 'security.auth.selectedType', AuthType.USE_OLLAMA);
    }
  }, [unAuthenticated, settings]);

  const [authState, setAuthState] = useState<AuthState>(
    AuthState.Unauthenticated,
  );

  const [authError, setAuthError] = useState<string | null>(null);

  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [isAuthDialogOpen, setIsAuthDialogOpen] = useState(false); // Always false

  const onAuthError = useCallback(
    (error: string | null) => {
      setAuthError(error);
      // Don't open auth dialog - just log error
      if (error) {
        console.error('Authentication error:', error);
        setAuthState(AuthState.Unauthenticated);
      }
    },
    [setAuthError, setAuthState],
  );

  // Authentication flow
  useEffect(() => {
    const authFlow = async () => {
      const authType = (settings.merged.security?.auth?.selectedType as AuthType | undefined) || AuthType.USE_OLLAMA;

      try {
        setIsAuthenticating(true);
        await config.refreshAuth(authType);
        console.log(`Authenticated via Ollama.`);
        setAuthError(null);
        setAuthState(AuthState.Authenticated);
      } catch (e) {
        console.error(`Failed to connect to Ollama: ${getErrorMessage(e)}`);
        setAuthError(`Failed to connect to Ollama: ${getErrorMessage(e)}`);
        setAuthState(AuthState.Unauthenticated);
      } finally {
        setIsAuthenticating(false);
      }
    };

    void authFlow();
  }, [settings, config]);

  // Handle auth selection from dialog
  const handleAuthSelect = useCallback(
    async (
      authType: AuthType | undefined,
      scope: SettingScope,
      credentials?: {
        apiKey?: string;
        baseUrl?: string;
        model?: string;
      },
    ) => {
      if (authType) {
        // No credentials to clear for Ollama

        // Save credentials if provided
        if (credentials) {
          // Update Config's internal generationConfig before calling refreshAuth
          // This ensures refreshAuth has access to the new credentials
          config.updateCredentials({
            apiKey: credentials.apiKey,
            baseUrl: credentials.baseUrl,
            model: credentials.model,
          });

          // Also set environment variables for compatibility with other parts of the code
          if (credentials.apiKey) {
            settings.setValue(
              scope,
              'security.auth.apiKey',
              credentials.apiKey,
            );
          }
          if (credentials.baseUrl) {
            settings.setValue(
              scope,
              'security.auth.baseUrl',
              credentials.baseUrl,
            );
          }
          if (credentials.model) {
            settings.setValue(scope, 'model.name', credentials.model);
          }
        }

        settings.setValue(scope, 'security.auth.selectedType', authType);
      }

      setIsAuthDialogOpen(false);
      setAuthError(null);
    },
    [settings, config],
  );

  const openAuthDialog = useCallback(() => {
    setIsAuthDialogOpen(true);
  }, []);

  const cancelAuthentication = useCallback(() => {
    setIsAuthenticating(false);
  }, []);

  return {
    authState,
    setAuthState,
    authError,
    onAuthError,
    isAuthDialogOpen,
    isAuthenticating,
    handleAuthSelect,
    openAuthDialog,
    cancelAuthentication,
  };
};
