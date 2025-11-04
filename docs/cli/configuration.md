# Ollama Code Configuration

Ollama Code offers several ways to configure its behavior, including environment variables, command-line arguments, and settings files. This document outlines the different configuration methods and available settings.

## Quick Start

The simplest way to use Ollama Code is with no configuration at all - just make sure Ollama is running:

```bash
ollama serve  # If not already running
qwen
```

## Environment Variables

The most common configuration method is using environment variables:

### Essential Variables

- **`OLLAMA_CODE_MODEL`**: The Ollama model to use
  - Default: `qwen2.5-coder:7b`
  - Example: `export OLLAMA_CODE_MODEL="qwen2.5-coder:32b"`

- **`OLLAMA_CODE_BASE_URL`**: The URL of your Ollama server
  - Default: `http://localhost:11434/v1`
  - Example: `export OLLAMA_CODE_BASE_URL="http://192.168.1.100:11434/v1"`

### Setting Environment Variables

**Bash/Zsh (~/.bashrc or ~/.zshrc):**
```bash
export OLLAMA_CODE_MODEL="qwen2.5-coder:7b"
export OLLAMA_CODE_BASE_URL="http://localhost:11434/v1"
```

**Fish (~/.config/fish/config.fish):**
```fish
set -gx OLLAMA_CODE_MODEL "qwen2.5-coder:7b"
set -gx OLLAMA_CODE_BASE_URL "http://localhost:11434/v1"
```

**Project-specific (.env file in project root):**
```env
OLLAMA_CODE_MODEL=qwen2.5-coder:32b
OLLAMA_CODE_BASE_URL=http://localhost:11434/v1
```

## Configuration Layers

Configuration is applied in the following order of precedence (higher numbers override lower numbers):

1.  **Default values:** Hardcoded defaults within the application
2.  **System defaults file:** System-wide default settings
3.  **User settings file:** Global settings for the current user
4.  **Project settings file:** Project-specific settings
5.  **System settings file:** System-wide settings that override all others
6.  **Environment variables:** System-wide or session-specific variables
7.  **Command-line arguments:** Values passed when launching the CLI

## Settings Files

Ollama Code uses JSON settings files for persistent configuration:

### File Locations

- **User settings:** `~/.ollama-code/settings.json`
- **Project settings:** `.ollama-code/settings.json` in your project root
- **System settings:**
  - Linux: `/etc/ollama-code/settings.json`
  - macOS: `/Library/Application Support/OllamaCode/settings.json`
  - Windows: `C:\ProgramData\ollama-code\settings.json`

### Example settings.json

```json
{
  "model": {
    "name": "qwen2.5-coder:7b",
    "sessionTokenLimit": 32000
  },
  "security": {
    "auth": {
      "baseUrl": "http://localhost:11434/v1"
    }
  },
  "ui": {
    "theme": "default"
  },
  "tools": {
    "sandbox": false
  }
}
```

## Available Settings

### Model Settings (`model`)

- **`model.name`** (string): The Ollama model to use
  - Default: `qwen2.5-coder:7b`
  - Can also be set via `OLLAMA_CODE_MODEL`

- **`model.sessionTokenLimit`** (number): Maximum tokens per session
  - Default: `-1` (unlimited)
  - Recommended: `32000` for most models

- **`model.maxSessionTurns`** (number): Maximum conversation turns per session
  - Default: `-1` (unlimited)

### Server Settings (`security.auth`)

- **`security.auth.baseUrl`** (string): Ollama server URL
  - Default: `http://localhost:11434/v1`
  - Can also be set via `OLLAMA_CODE_BASE_URL`

### UI Settings (`ui`)

- **`ui.theme`** (string): Color theme for the interface
  - Default: System theme
  - Options: `default`, `default-light`, `dracula`, `github`, `ayu`, etc.

- **`ui.hideWindowTitle`** (boolean): Hide window title
  - Default: `false`

- **`ui.hideBanner`** (boolean): Hide banner on startup
  - Default: `false`

### Tool Settings (`tools`)

- **`tools.sandbox`** (boolean | string): Enable sandboxing for shell commands
  - Default: `false`
  - Options: `false`, `"docker"`, `"podman"`

- **`tools.autoAccept`** (boolean): Automatically approve tool usage
  - Default: `false`
  - **Warning:** Use with caution!

- **`tools.shell.enableInteractiveShell`** (boolean): Enable interactive shell
  - Default: `false`

## Command-Line Arguments

You can override settings using command-line arguments:

```bash
# Use a specific model
qwen --model qwen2.5-coder:32b

# Enable debug mode
qwen --debug

# Run a single query
qwen --query "Explain this codebase"

# Enable auto-accept (YOLO mode)
qwen --yolo

# Use approval mode
qwen --approval-mode auto-edit
```

### Common Arguments

- `--model <name>`: Override the model to use
- `--debug`: Enable debug logging
- `--query <text>`: Run a single query and exit
- `--yolo`: Auto-approve all actions
- `--approval-mode <mode>`: Set approval mode (`plan`, `auto-edit`, `yolo`)
- `--sandbox <type>`: Enable sandboxing (`false`, `docker`, `podman`)

## Advanced Configuration

### Memory and Context

Configure how Ollama Code handles memory and context:

```json
{
  "context": {
    "includeDirectories": ["src", "tests"],
    "fileFiltering": {
      "enabled": true
    }
  },
  "model": {
    "sessionTokenLimit": 32000
  }
}
```

### Sandboxing

For safer command execution, enable sandboxing:

```json
{
  "tools": {
    "sandbox": "docker"
  }
}
```

This requires Docker to be installed and running.

### Custom Tools

Control which tools are available:

```json
{
  "tools": {
    "allowed": ["read_file", "write_file", "run_shell_command"],
    "exclude": ["web_search"]
  }
}
```

## Troubleshooting Configuration

### Check Current Configuration

Use the `/stats` command in an active session to see current settings:

```
> /stats
```

### Configuration Validation

Ollama Code will validate your configuration on startup and report any issues.

### Common Issues

**Problem:** Model not found
```
Solution: Make sure the model is pulled in Ollama:
ollama pull qwen2.5-coder:7b
```

**Problem:** Connection refused
```
Solution: Ensure Ollama is running:
ollama serve
```

**Problem:** Wrong base URL
```
Solution: Check OLLAMA_CODE_BASE_URL or settings.json:
echo $OLLAMA_CODE_BASE_URL
```

## See Also

- [Themes Documentation](./themes.md)
- [Keyboard Shortcuts](./keyboard-shortcuts.md)
- [Commands](./commands.md)
