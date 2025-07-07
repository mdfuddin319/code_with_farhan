import openai

openai.api_key = 'your-api-key'

def analyze_context_and_suggest_tasks():
    prompt = "Analyze the following context and suggest tasks with priorities:\n"
    # Example static context for now
    context = "- Email: Submit report by Monday\n- WhatsApp: Team meeting at 4 PM tomorrow"
    prompt += context

    response = openai.ChatCompletion.create(
        model="gpt-3.5-turbo",
        messages=[{"role": "user", "content": prompt}]
    )
    return {"suggestions": response['choices'][0]['message']['content']}

# ai.py
def analyze_context_and_suggest_tasks():
    prompt = "Analyze context..."
    return call_to_openai(prompt)
