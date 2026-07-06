import sys
from pathlib import Path

# Add backend directory to sys.path to guarantee clean imports
backend_path = Path(__file__).resolve().parent.parent
if str(backend_path) not in sys.path:
    sys.path.append(str(backend_path))

from agents import (
    planner_agent,
    memory_agent,
    decision_agent,
    devils_advocate_agent,
    growth_agent,
    coordinator_agent
)

class ADKAgent:
    """
    Google Agent Development Kit (ADK) Compatible Agent Wrapper.
    
    Exposes a unified layout interface, enabling future Vertex AI Agent Builder,
    adk tool-bindings, and cloud orchestrator deployments.
    """
    def __init__(self, key: str, name: str, system_prompt: str, execute_fn):
        self.key = key
        self.name = name
        self.system_prompt = system_prompt
        self.execute_fn = execute_fn

    def run(self, context: dict) -> dict:
        """
        Runs the agent wrapping the existing execute(context) function.
        Allows future Google ADK multi-agent integrations to leverage the same base logic.
        """
        print(f"[ADK Registry] Executing agent wrapper: {self.name}")
        
        # TODO: Future Vertex AI Deployment
        # Add telemetry logger here (e.g. Google Cloud Logging / OpenTelemetry)
        # vertex_ai_logger.log_agent_start(self.key)
        
        result = self.execute_fn(context)
        
        # vertex_ai_logger.log_agent_end(self.key, result)
        return result


class AgentRegistry:
    """
    Google ADK Agent Registry.
    Tracks and retrieves configured agents for sequential pipelines or orchestration routing.
    """
    def __init__(self):
        self._agents = {}

    def register(self, agent: ADKAgent):
        self._agents[agent.key] = agent
        print(f"[ADK Registry] Registered Agent: {agent.name} [ID: FM_{agent.key.upper()}]")

    def get(self, key: str) -> ADKAgent:
        return self._agents.get(key)

    def list_keys(self) -> list:
        return list(self._agents.keys())


# Singleton registry instance
registry = AgentRegistry()

# Registering Planner Agent
registry.register(ADKAgent(
    key="planner",
    name="Planner Agent",
    system_prompt="Determine which agents should execute and produce an execution plan.",
    execute_fn=planner_agent.execute
))

# Registering Memory Agent
registry.register(ADKAgent(
    key="memory",
    name="Memory Agent",
    system_prompt="Retrieve only relevant Startup Memory.",
    execute_fn=memory_agent.execute
))

# Registering Decision Coach Agent
registry.register(ADKAgent(
    key="decision",
    name="Decision Coach",
    system_prompt="Provide objective business analysis.",
    execute_fn=decision_agent.execute
))

# Registering Devil's Advocate Agent
registry.register(ADKAgent(
    key="devil",
    name="Devil's Advocate",
    system_prompt="Challenge assumptions and identify risks.",
    execute_fn=devils_advocate_agent.execute
))

# Registering Growth Coach Agent
registry.register(ADKAgent(
    key="growth",
    name="Growth Coach",
    system_prompt="Suggest growth opportunities and experiments.",
    execute_fn=growth_agent.execute
))

# Registering Coordinator Agent
registry.register(ADKAgent(
    key="coordinator",
    name="Coordinator",
    system_prompt="Combine every agent output into one final recommendation.",
    execute_fn=coordinator_agent.execute
))
