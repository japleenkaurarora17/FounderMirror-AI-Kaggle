# services/

This directory will store general helper services and backend workflows.

## Future Antigravity Workflow
To coordinate long-running, multi-agent processes without locking client threads:
- We will implement an asynchronous worker service (using python-socketio, WebSockets, or SSE).
- When a decision is posted, a background task launches the multi-agent graph.
- Agents stream progress back to the frontend in real time:
  - Updates logs showing which agent is working.
  - Streams characters chunk-by-chunk for live UI rendering.
- State machines are managed here to ensure transaction safety during agent evaluations.
