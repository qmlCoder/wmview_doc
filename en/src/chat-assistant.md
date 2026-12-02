# Chat assistant

The `Chat` panel contains a built-in AI assistant. It reads the program's API documentation, generates scripts, and runs them directly, letting you control wmview in natural language.

## Usage

- Type a question in the input box and press Enter to send
- The thinking process, generated code, and execution results are shown separately in the answer
- Bottom buttons: copy this conversation, clear the conversation

You can ask things like:

- What can you do?
- Change the scene color to black
- Calculate the electron population of this molecule
- Export this molecule as xyz

## How it works

1. The system prompt contains a description of the program's responsibilities and the full API documentation (core + loaded plugins)
2. The model returns a structured result: an explanation plus optional JavaScript code
3. The code is passed to the script engine; the result (success or error message) is sent back to the model
4. On error it retries with the error message, up to 5 rounds; on success the model gives a final summary

The model never touches the program's internal state directly; all operations go through the script API, so anything the API can do, the assistant can do.

## Prompt

The `Prompt` page shows the system prompt currently in use, so you can see the assistant's capabilities and limits.

## Installing the skill

The `Install skill` page can install wmview's usage instructions as an AI agent skill (e.g. in the skills directory of Codex or Claude), so external agents can control the program too:

- `Copy`: copy the skill description text and send it to any AI agent
- `Install`: choose a skills directory (e.g. `~/.codex/skills/`, `~/.agents/skills/`); the program creates a link there pointing to the built-in skill

The skill calls the program through the local HTTP interface (see [Running scripts](./scripting.md)), so wmview must be running.

> The model currently connected is `deepseek-v4-flash`. Requests are sent through the official relay, and the client does not store an API key.
