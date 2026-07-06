# tools/

This directory will store individual tool definitions that agents can execute.

## Future MCP Integration (Model Context Protocol)
We will leverage MCP to allow agents to interact with:
- The host filesystem (reading and writing reports).
- Web search services (fetching competitor pricing, marketing statistics, etc.).
- Google Workspace (syncing reminders and scheduling follow-up reviews).
- GitHub/Vercel (automating pipeline tracking).

Each tool here will expose a Pydantic schema for parameters, allowing the LLM to call it dynamically during execution.
