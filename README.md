# Ollama Code

<div align="center">

![Ollama Code Screenshot](./docs/assets/qwen-screenshot.png)

[![npm version](https://img.shields.io/npm/v/@yogthos/ollama-code.svg)](https://www.npmjs.com/package/@yogthos/ollama-code)
[![License](https://img.shields.io/github/license/yogthos/ollama-code.svg)](./LICENSE)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen.svg)](https://nodejs.org/)

**AI-powered command-line workflow tool powered by local Ollama**

[Installation](#installation) • [Quick Start](#quick-start) • [Features](#features) • [Documentation](./docs/)

</div>

Ollama Code is a powerful command-line AI workflow tool that uses your local Ollama server for private, offline AI assistance. It's adapted from [**Qwen Code**](https://github.com/QwenLM/qwen-code), which itself was adapted from [**Gemini CLI**](https://github.com/google-gemini/gemini-cli), but simplified to work exclusively with local Ollama installations.

## 🔒 Privacy-First & Offline Capable

- **100% Local**: All AI processing happens on your machine via Ollama
- **No API Keys**: No cloud services, no authentication required
- **Private**: Your code never leaves your computer
- **Free**: No usage limits or quotas

## Features

- **Code Understanding & Editing** - Query and edit large codebases beyond traditional context window limits
- **Workflow Automation** - Automate operational tasks like handling pull requests and complex rebases
- **Vision Model Support** - Use vision-capable models for image analysis (requires vision-enabled Ollama models)
- **Local First** - All processing happens on your machine with Ollama
- **Session Management** - Control token usage with configurable session limits
- **Multiple Model Support** - Switch between any Ollama models easily

## Prerequisites

### 1. Install Ollama

First, install Ollama on your system:

**macOS/Linux:**
```bash
curl -fsSL https://ollama.com/install.sh | sh
```

**Windows:**
Download and install from [ollama.com](https://ollama.com/download)

### 2. Pull a Model

Pull the default model (or any other model you prefer):

```bash
# Default model (recommended)
ollama pull qwen2.5-coder:7b

# Or a larger model for better results
ollama pull qwen2.5-coder:32b

# Or other models like llama
ollama pull llama3.2
```

### 3. Verify Ollama is Running

```bash
ollama list
```

If Ollama is not running, start it:
```bash
ollama serve
```

## Installation

### Prerequisites

Ensure you have [Node.js version 20](https://nodejs.org/en/download) or higher installed.

```bash
curl -qL https://www.npmjs.com/install.sh | sh
```

### Install from npm

```bash
npm install -g @yogthos/ollama-code@latest
qwen --version
```

### Install from source

```bash
git clone https://github.com/yogthos/ollama-code.git
cd ollama-code
npm install
npm install -g .
```

## Configuration

### Environment Variables

Configure Ollama Code using these environment variables:

- **`OLLAMA_CODE_MODEL`**: Model to use (default: `qwen2.5-coder:7b`)
- **`OLLAMA_CODE_BASE_URL`**: Ollama server URL (default: `http://localhost:11434/v1`)

Example:

```bash
# Use a different model
export OLLAMA_CODE_MODEL="qwen2.5-coder:32b"

# Use a remote Ollama server
export OLLAMA_CODE_BASE_URL="http://192.168.1.100:11434/v1"
```

### Settings File

You can also configure settings in `~/.ollama-code/settings.json`:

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
  }
}
```

## Quick Start

```bash
# Start Ollama Code (make sure Ollama is running!)
qwen

# Example commands
> Explain this codebase structure
> Help me refactor this function
> Generate unit tests for this module
```

### Session Management

Control your token usage with configurable session limits:

**Session Commands:**

- **`/compress`** - Compress conversation history to continue within token limits
- **`/clear`** - Clear all conversation history and start fresh
- **`/stats`** - Check current token usage and limits

**Configure Token Limit:**

Edit `~/.ollama-code/settings.json`:

```json
{
  "model": {
    "sessionTokenLimit": 32000
  }
}
```

> 📝 **Note**: Session token limit applies to a single conversation, not cumulative API calls.

### Vision Model Support

To use vision models for image analysis, ensure you have a vision-capable model installed:

```bash
ollama pull llava
```

Then configure it:
```bash
export OLLAMA_CODE_MODEL="llava"
```

## Usage Examples

### 🔍 Explore Codebases

```bash
cd your-project/
qwen

# Architecture analysis
> Describe the main pieces of this system's architecture
> What are the key dependencies and how do they interact?
> Find all API endpoints and their authentication methods
```

### 💻 Code Development

```bash
# Refactoring
> Refactor this function to improve readability and performance
> Convert this class to use dependency injection
> Split this large module into smaller, focused components

# Code generation
> Create a REST API endpoint for user management
> Generate unit tests for the authentication module
> Add error handling to all database operations
```

### 🔄 Automate Workflows

```bash
# Git automation
> Analyze git commits from the last 7 days, grouped by feature
> Create a changelog from recent commits
> Find all TODO comments and create GitHub issues

# File operations
> Convert all images in this directory to PNG format
> Rename all test files to follow the *.test.ts pattern
> Find and remove all console.log statements
```

### 🐛 Debugging & Analysis

```bash
# Performance analysis
> Identify performance bottlenecks in this React component
> Find all N+1 query problems in the codebase

# Security audit
> Check for potential SQL injection vulnerabilities
> Find all hardcoded credentials or API keys
```

## Commands & Shortcuts

### Session Commands

- `/help` - Display available commands
- `/clear` - Clear conversation history
- `/compress` - Compress history to save tokens
- `/stats` - Show current session information
- `/exit` or `/quit` - Exit Ollama Code

### Keyboard Shortcuts

- `Ctrl+C` - Cancel current operation
- `Ctrl+D` - Exit (on empty line)
- `Up/Down` - Navigate command history

## Troubleshooting

### Ollama Not Found

If you get connection errors:

1. **Check if Ollama is running:**
   ```bash
   ollama list
   ```

2. **Start Ollama if needed:**
   ```bash
   ollama serve
   ```

3. **Verify the base URL:**
   ```bash
   echo $OLLAMA_CODE_BASE_URL
   # Should be http://localhost:11434/v1 or your custom URL
   ```

4. **Test Ollama connection:**
   ```bash
   curl http://localhost:11434/api/version
   ```

### Model Not Found

If the model is not found:

```bash
# List installed models
ollama list

# Pull the model
ollama pull qwen2.5-coder:7b
```

### Slow Performance

For better performance:

1. Use a smaller model: `qwen2.5-coder:7b` instead of `32b`
2. Ensure Ollama is using GPU acceleration (check Ollama logs)
3. Reduce session token limit in settings
4. Close other applications using GPU

### Reset Configuration

If you need to reset your configuration:

```bash
# Backup current settings
cp ~/.ollama-code/settings.json ~/.ollama-code/settings.json.backup

# Remove settings directory
rm -rf ~/.ollama-code

# Restart qwen - it will create new default settings
qwen
```

## Advanced Configuration

### Custom Tool Configuration

Control which tools are available:

```json
{
  "tools": {
    "allowed": ["read_file", "write_file", "run_shell_command"],
    "exclude": ["web_search"]
  }
}
```

### Sandboxing (Docker/Podman)

For safer command execution, enable sandboxing:

```json
{
  "tools": {
    "sandbox": "docker"
  }
}
```

Requires Docker or Podman to be installed and running.

### Using Multiple Models

Switch between models easily:

```bash
# Use a specific model for one session
qwen --model llama3.2

# Or set it as default
export OLLAMA_CODE_MODEL="llama3.2"
```

## Development

See [CONTRIBUTING.md](./CONTRIBUTING.md) to learn how to contribute to the project.

For development setup and testing, see the contributing guidelines.

## Acknowledgments

This project is based on:
- [Qwen Code](https://github.com/QwenLM/qwen-code) - The foundation for this tool
- [Google Gemini CLI](https://github.com/google-gemini/gemini-cli) - Original codebase architecture

We acknowledge and appreciate the excellent work of both teams.

## License

[Apache 2.0 License](./LICENSE)
