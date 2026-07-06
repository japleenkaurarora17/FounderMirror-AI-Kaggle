# FounderMirror AI Model Context Protocol (MCP) Server

This directory contains the MCP server implementation for **FounderMirror AI**.
Model Context Protocol allows external LLM clients (such as Cursor, Claude Desktop, or custom agent frameworks) to directly query the database and trigger analysis graphs inside the FounderMirror co-founder boardroom.

---

## 1. Exposed Tools

The server exposes 5 core tools to connected models:

1.  `read_startup_profile`: Reads the current `businesses` context record (Business Name, Target Metrics, Current Challenge).
2.  `update_startup_profile`: Creates or updates the Startup Memory context variables.
3.  `list_journal_entries`: Lists historical analyzed decisions and coordinator consensus advice.
4.  `add_journal_entry`: Manually adds a new decision log.
5.  `analyze_decision_pipeline`: Triggers the full modular co-founder agent sequence (Planner ➔ Memory ➔ Decision Coach ➔ Devil's Advocate ➔ Growth Coach ➔ Coordinator) and logs the recommendations to SQLite.

---

## 2. Integration & Configurations

The MCP server runs over **standard input/output (stdio)**. To connect this toolset to your local LLM workspaces:

### Claude Desktop Configuration
Add this block to your `claude_desktop_config.json` (typically located in `%APPDATA%\Claude\claude_desktop_config.json` on Windows):

```json
{
  "mcpServers": {
    "foundermirror-tools": {
      "command": "python",
      "args": [
        "C:/Users/japle/.gemini/antigravity/scratch/foundermirror-ai/backend/mcp/server.py"
      ],
      "env": {
        "GEMINI_API_KEY": "YOUR_GEMINI_API_KEY_HERE"
      }
    }
  }
}
```

---

## 3. Future External Integrations (TODOs)

We have placed placeholders in `tools.py` for expanding the co-founder tool capabilities:
*   **Google Workspace**: Scheduling action items automatically via the Calendar API or drafting executive briefs in Google Docs.
*   **GitHub**: Creating issues or repository pull requests directly based on growth coach marketing experiments.
*   **Google Drive**: Exporting consensus reports directly to shared drive folders.
