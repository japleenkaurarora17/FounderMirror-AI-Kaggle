import sys
from pathlib import Path

# Add registry path to search list
current_dir = Path(__file__).resolve().parent
if str(current_dir) not in sys.path:
    sys.path.append(str(current_dir))

from registry import mcp
# Importing tools module ensures that all @mcp.tool decorators are processed and registered.
import tools

if __name__ == "__main__":
    # Run the FastMCP server.
    # By default, FastMCP runs over standard input/output (stdio), which is the standard protocol
    # used by MCP hosts such as Claude Desktop, Cursor, or other agentic platforms.
    print("Starting FounderMirror AI MCP Server (stdio mode)...", file=sys.stderr)
    mcp.run()
