import json
import requests
import os

def lambda_handler(event, context):
    try:
        print("Event:", event)
        body = json.loads(event['body'])
        prompt = body.get("prompt", "").strip()
        if not prompt:
            return {
                "statusCode": 400,
                "body": json.dumps({"error": "Prompt is required"})
            }

        headers = {
            "Authorization": f"Bearer {os.environ['OPENROUTER_API_KEY']}",
            "Content-Type": "application/json"
        }

        payload = {
            "model": "mistralai/mistral-small-24b-instruct-2501:free",
            "messages": [
                {"role": "system", "content": "You are an expert interview preparation assistant."},
                {"role": "user", "content": prompt}
            ]
        }

        print("Payload:", payload)

        response = requests.post("https://openrouter.ai/api/v1/chat/completions", headers=headers, json=payload)
        print("Response Status:", response.status_code)
        print("Response Text:", response.text)
        response.raise_for_status()

        data = response.json()
        message = data["choices"][0]["message"]["content"]

        return {
            "statusCode": 200,
            "body": json.dumps({"response": message})
        }

    except Exception as e:
        print("Error:", str(e))
        return {
            "statusCode": 500,
            "body": json.dumps({"error": str(e)})
        }
