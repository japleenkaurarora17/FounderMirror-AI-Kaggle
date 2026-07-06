import sys
from pathlib import Path
from mcp.server.fastmcp import FastMCP

# Ensure backend directory is in python search path
backend_path = Path(__file__).resolve().parent.parent
if str(backend_path) not in sys.path:
    sys.path.append(str(backend_path))

# Initialize the FastMCP server instance
# This singleton instance acts as the tool registry for the Model Context Protocol.
mcp = FastMCP("FounderMirror AI Boardroom Tools")
