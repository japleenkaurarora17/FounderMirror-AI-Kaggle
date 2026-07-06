# agents/

This directory is reserved for the implementation of individual AI agents and their orchestration layer.

## Future ADK Multi-Agent System Integration
This application will be powered by a collaborative multi-agent execution team. The system consists of:

1. **Planner Agent**: Interprets the user's decision input, sets the analytical execution paths, and decides which downstream agents need to run.
2. **Memory Agent**: Retrieves contextual embedding profiles and semantic associations from the `Business` table (Startup Memory) to ground the prompt context.
3. **Decision Coach**: Evaluates primary financial and technical options, creating structured options matrices.
4. **Devil's Advocate**: Proactively critiques plans, exposes cognitive biases, analyzes worst-case scenarios, and reveals hidden operational risks.
5. **Growth Coach**: Projects scale factors, calculates CAC/LTV implications, and evaluates growth loops.
6. **Coordinator**: Summarizes the dialogue log and outputs the final recommendation.

## Future Gemini Integration
Each agent will use Gemini's structural JSON output capabilities (`response_schema`) to populate structured payloads like:
- Execution status (`idle`, `running`, `completed`)
- Step-by-step reasoning logs
- Formatted output tokens
