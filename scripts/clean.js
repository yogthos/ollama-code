/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

import { rmSync, readFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const RMRF_OPTIONS = { recursive: true, force: true };

// Helper function to recursively find files matching a pattern
function findFiles(dir, pattern, ignore = []) {
  const files = [];
  if (!existsSync(dir)) return files;

  try {
    const entries = readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = join(dir, entry.name);
      const relativePath = fullPath.replace(root + '/', '');

      // Skip ignored directories
      if (
        ignore.some((ignorePattern) => relativePath.includes(ignorePattern))
      ) {
        continue;
      }

      if (entry.isDirectory()) {
        files.push(...findFiles(fullPath, pattern, ignore));
      } else if (entry.isFile() && pattern.test(entry.name)) {
        files.push(fullPath);
      }
    }
  } catch (_err) {
    // Ignore permission errors
  }
  return files;
}

// Read package.json first
const rootPackageJson = JSON.parse(
  readFileSync(join(root, 'package.json'), 'utf-8'),
);

// Dynamically clean dist directories in all workspaces
for (const workspace of rootPackageJson.workspaces) {
  const workspacePath = join(root, workspace);
  if (existsSync(workspacePath)) {
    const entries = readdirSync(workspacePath, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isDirectory()) {
        const pkgPath = join(workspacePath, entry.name, 'package.json');
        if (existsSync(pkgPath)) {
          const pkgDir = dirname(pkgPath);
          const distPath = join(pkgDir, 'dist');
          if (existsSync(distPath)) {
            rmSync(distPath, RMRF_OPTIONS);
          }
        }
      }
    }
  }
}

// Clean up vscode-ide-companion package
const vsixDir = join(root, 'packages/vscode-ide-companion');
if (existsSync(vsixDir)) {
  const entries = readdirSync(vsixDir);
  for (const entry of entries) {
    if (entry.endsWith('.vsix')) {
      rmSync(join(vsixDir, entry), RMRF_OPTIONS);
    }
  }
}

// Clean TypeScript build info files
const tsbuildinfoFiles = findFiles(root, /\.tsbuildinfo$/, [
  'node_modules',
  'dist',
]);
for (const tsbuildinfoFile of tsbuildinfoFiles) {
  rmSync(tsbuildinfoFile, RMRF_OPTIONS);
}

// Clean cache directories (before removing node_modules)
const cacheDirs = [
  join(root, 'node_modules/.cache'),
  join(root, '.cache'),
  join(root, 'packages', 'cli', 'node_modules', '.cache'),
  join(root, 'packages', 'core', 'node_modules', '.cache'),
  join(root, 'packages', 'vscode-ide-companion', 'node_modules', '.cache'),
];
for (const cacheDir of cacheDirs) {
  rmSync(cacheDir, RMRF_OPTIONS);
}

// Now remove npm install/build artifacts (after using glob)
rmSync(join(root, 'node_modules'), RMRF_OPTIONS);
rmSync(join(root, 'bundle'), RMRF_OPTIONS);
rmSync(join(root, 'packages/cli/src/generated/'), RMRF_OPTIONS);
rmSync(join(root, 'packages/vscode-ide-companion/node_modules'), RMRF_OPTIONS);

// Clean dist directory at root
rmSync(join(root, 'dist'), RMRF_OPTIONS);
