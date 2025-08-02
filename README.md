# Interview Prep Bot (AWS Lambda + OpenRouter API)

This project uses AWS Lambda to interact with OpenRouter's LLMs for generating interview prep responses via a RESTful endpoint.

## How It Works

- Accepts a POST request with a "prompt"
- Sends the prompt to a hosted LLM via OpenRouter API
- Returns the model's response

## Tech Stack

- Python (Lambda function)
- OpenRouter API
- AWS Lambda

## Setup

Add your `OPENROUTER_API_KEY` as an environment variable in Lambda.

## Sample Input
```json
{
  "body": "{\"prompt\": \"What is the difference between data warehouse and data lake?\"}"
}
