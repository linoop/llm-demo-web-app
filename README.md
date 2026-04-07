# Building Applications with LLMs - Django + Groq Demo

This project is a ChatGPT-like web app built with Django and Groq.

## 1) Groq setup first (API key generation)

1. Open https://console.groq.com/
2. Sign up or log in.
3. In the dashboard, go to API Keys.
4. Click Create API Key.
5. Copy the key immediately and store it safely.

Create your local environment file from the template:

```bash
cp .env.example .env
```

Edit .env and set your key:

```env
GROQ_API_KEY=your_real_key_here
GROQ_MODEL=llama-3.1-8b-instant
```

Free models can change over time. If this model is unavailable in your account, pick another free model from the Groq model list and update GROQ_MODEL.

## 2) Create and activate virtual environment

```bash
/usr/bin/python3 -m venv .venv
source .venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

## 3) Run the Django demo app

```bash
python manage.py migrate
python manage.py runserver
```

Open in browser:

http://127.0.0.1:8000/

## 4) Project structure

- llmdemo/: Django project settings and root URLs
- chat/: chat app views, routes, template, and static assets
- .env.example: Groq environment variable template

## Notes

- API endpoint: POST /api/chat/
- The backend uses the Groq Python SDK and sends a short conversation history for context.
- This is a development demo, not production-hardened.
