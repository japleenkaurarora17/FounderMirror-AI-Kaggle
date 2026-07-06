# Google Agent Development Kit (Google ADK) Integration Layer

This directory houses the optional ADK-compatible multi-agent registry and execution engine for **FounderMirror AI**.

The ADK layer provides standard wrappers and registrations for the existing 6 co-founder agents (Planner, Memory, Decision Coach, Devil's Advocate, Growth Coach, Coordinator), paving the path for future production deployment to Google Cloud Vertex AI Agent Builder.

---

## 1. Directory Structure

- `registry.py`: Registers existing agents as `ADKAgent` classes with dedicated system prompts and execute functions, avoiding business logic duplication.
- `adk_runner.py`: Executes the registered agents sequentially, generating plans, memory context retrievals, and consensus recommendations.

---

## 2. Future Vertex AI / ADK Deployment

To deploy these agents as cloud services on Google Vertex AI:

1. **Agent Metadata & Specs**:
   Each `ADKAgent` wrapper should be mapped to a Vertex AI Agent Spec or a cloud function (Cloud Run).
   
   ```python
   # TODO: Future Vertex AI Deployment
   # Define a GCF (Google Cloud Function) entrypoint for each agent:
   # @functions_framework.http
   # def planner_agent_endpoint(request):
   #     context = request.get_json()
   #     return planner_agent.execute(context)
   ```

2. **Vertex AI Agent Builder Registration**:
   Deploy the registered agents to the Vertex AI Agent Builder console. Bind the `registry.py` metadata directly to the Vertex SDK for Python:
   
   ```python
   # TODO: Future Vertex AI Agent Builder SDK Bindings
   # from google.cloud import aiplatform
   #
   # for agent in registry.list_agents():
   #     aiplatform.AgentRegistry.create(
   #         display_name=agent.name,
   #         system_instruction=agent.system_prompt,
   #         engine_model="gemini-2.5-flash"
   #     )
   ```

3. **Orchestrating via Vertex Flow**:
   Instead of the local sequential runner (`adk_runner.py`), use Vertex AI Agent Builder orchestrations or Vertex Pipelines to trigger the graph asynchronously with automatic logging, auditing, and fallback parameters.
