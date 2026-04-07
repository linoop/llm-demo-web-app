import json

from django.conf import settings
from django.http import JsonResponse
from django.shortcuts import render
from django.views.decorators.http import require_GET, require_POST
from groq import Groq


@require_GET
def home(request):
	return render(request, 'chat/index.html')


@require_POST
def chat_api(request):
	if not settings.GROQ_API_KEY:
		return JsonResponse(
			{'error': 'GROQ_API_KEY is missing. Add it to your .env file.'},
			status=500,
		)

	try:
		payload = json.loads(request.body.decode('utf-8'))
	except (json.JSONDecodeError, UnicodeDecodeError):
		return JsonResponse({'error': 'Invalid JSON payload.'}, status=400)

	user_message = (payload.get('message') or '').strip()
	history = payload.get('history') or []

	if not user_message:
		return JsonResponse({'error': 'Message cannot be empty.'}, status=400)

	messages = [
		{
			'role': 'system',
			'content': 'You are a helpful assistant in a demo Django app.',
		}
	]

	for item in history[-10:]:
		role = item.get('role')
		content = (item.get('content') or '').strip()
		if role in {'user', 'assistant'} and content:
			messages.append({'role': role, 'content': content})

	messages.append({'role': 'user', 'content': user_message})

	try:
		client = Groq(api_key=settings.GROQ_API_KEY)
		completion = client.chat.completions.create(
			model=settings.GROQ_MODEL,
			messages=messages,
			temperature=0.7,
		)
	except Exception as exc:  # noqa: BLE001 - surfacing API errors for demo simplicity
		return JsonResponse({'error': f'Groq API error: {exc}'}, status=500)

	reply = completion.choices[0].message.content or ''
	return JsonResponse({'reply': reply})
