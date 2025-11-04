/**
 * @license
 * Copyright 2025 Qwen
 * SPDX-License-Identifier: Apache-2.0
 */

import { type PartListUnion } from '@google/genai';
import { type AuthType, type Config } from '@yogthos/ollama-code-core';
import { useCallback, useRef } from 'react';
import type { UseHistoryManagerReturn } from './useHistoryManager.js';

// Vision auto-switch functions removed - not implemented for Ollama

/**
 * Determines if we should offer vision switch for the given parts, auth type, and current model
 */
export function shouldOfferVisionSwitch(
  _parts: PartListUnion,
  _authType: AuthType,
  _currentModel: string,
  _visionModelPreviewEnabled: boolean = true,
): boolean {
  // Vision auto-switch not implemented for Ollama
  return false;
}

/**
 * Interface for vision switch result
 */
export interface VisionSwitchResult {
  modelOverride?: string;
  persistSessionModel?: string;
  showGuidance?: boolean;
}

/**
 * Processes the vision switch outcome and returns the appropriate result
 * (Currently unused - vision auto-switch not implemented for Ollama)
 */
export function processVisionSwitchOutcome(_outcome: unknown): VisionSwitchResult {
  // Vision auto-switch not implemented for Ollama
  return {};
}

/**
 * Gets the guidance message for when vision switch is disallowed
 * (Currently unused - vision auto-switch not implemented for Ollama)
 */
export function getVisionSwitchGuidanceMessage(): string {
  // Vision auto-switch not implemented for Ollama
  return 'Vision auto-switch is not available with Ollama.';
}

/**
 * Interface for vision switch handling result
 */
export interface VisionSwitchHandlingResult {
  shouldProceed: boolean;
  originalModel?: string;
}

/**
 * Custom hook for handling vision model auto-switching
 */
export function useVisionAutoSwitch(
  config: Config,
  _addItem: UseHistoryManagerReturn['addItem'],
  _visionModelPreviewEnabled: boolean = true,
  onVisionSwitchRequired?: (query: PartListUnion) => Promise<{
    modelOverride?: string;
    persistSessionModel?: string;
    showGuidance?: boolean;
  }>,
) {
  const originalModelRef = useRef<string | null>(null);

  const handleVisionSwitch = useCallback(
    async (
      query: PartListUnion,
      userMessageTimestamp: number,
      isContinuation: boolean,
    ): Promise<VisionSwitchHandlingResult> => {
      // Skip vision switch handling for continuations or if no handler provided
      if (isContinuation || !onVisionSwitchRequired) {
        return { shouldProceed: true };
      }

      // Vision auto-switch not implemented for Ollama
      return { shouldProceed: true };
    },
    [onVisionSwitchRequired],
  );

  const restoreOriginalModel = useCallback(async () => {
    if (originalModelRef.current) {
      await config.setModel(originalModelRef.current, {
        reason: 'vision_auto_switch',
        context: 'Restoring original model after vision switch',
      });
      originalModelRef.current = null;
    }
  }, [config]);

  return {
    handleVisionSwitch,
    restoreOriginalModel,
  };
}
