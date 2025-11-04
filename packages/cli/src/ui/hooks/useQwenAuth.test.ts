/**
 * @license
 * Copyright 2025 Qwen
 * SPDX-License-Identifier: Apache-2.0
 */

import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useQwenAuth } from './useQwenAuth.js';
import { AuthType } from '@yogthos/ollama-code-core';
import type { LoadedSettings } from '../../config/settings.js';

describe('useQwenAuth', () => {
  const createMockSettings = (authType: AuthType): LoadedSettings =>
    ({
      merged: {
        security: {
          auth: {
            selectedType: authType,
          },
        },
      },
    }) as LoadedSettings;

  it('should initialize with default state for Ollama (no OAuth needed)', () => {
    const settings = createMockSettings(AuthType.USE_OLLAMA);
    const { result } = renderHook(() => useQwenAuth(settings, false));

    expect(result.current).toEqual({
      isQwenAuthenticating: false,
      deviceAuth: null,
      authStatus: 'idle',
      authMessage: null,
      isQwenAuth: false,
      cancelQwenAuth: expect.any(Function),
    });
  });

  it('should handle cancelQwenAuth function', () => {
    const settings = createMockSettings(AuthType.USE_OLLAMA);
    const { result } = renderHook(() => useQwenAuth(settings, false));

    // Cancel auth (should be no-op for Ollama)
    act(() => {
      result.current.cancelQwenAuth();
    });

    expect(result.current.isQwenAuthenticating).toBe(false);
    expect(result.current.deviceAuth).toBe(null);
    expect(result.current.authStatus).toBe('idle');
    expect(result.current.authMessage).toBe(null);
  });

  it('should maintain isQwenAuth flag as false for Ollama', () => {
    const settings = createMockSettings(AuthType.USE_OLLAMA);
    const { result } = renderHook(() => useQwenAuth(settings, false));

    // Ollama doesn't use Qwen OAuth
    expect(result.current.isQwenAuth).toBe(false);
  });
});
