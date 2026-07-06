# prompts/

This directory will contain the System Instructions, few-shot examples, and templates for formatting LLM prompts.

## Future Gemini Integration
We will store structured templates for our agent profiles:
- `planner_prompt.txt`: Instructs the model to behave as an executive strategist.
- `devil_advocate_prompt.txt`: Instructs the model to act as a cynical but constructive risk manager.
- `growth_coach_prompt.txt`: Configures the growth modeling persona.

Prompt templates will dynamically load values from the SQLite database (e.g., target audience, current challenges) before feeding the payload to the Gemini API.
