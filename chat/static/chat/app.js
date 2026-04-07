const form = document.getElementById('chat-form');
const input = document.getElementById('message');
const chatWindow = document.getElementById('chat-window');
const submitButton = form.querySelector('button');

const history = [];

function addBubble(role, text) {
  const bubble = document.createElement('article');
  bubble.className = `bubble ${role}`;
  bubble.textContent = text;
  chatWindow.appendChild(bubble);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function getCookie(name) {
  const cookies = document.cookie ? document.cookie.split('; ') : [];
  for (const cookie of cookies) {
    const [key, ...rest] = cookie.split('=');
    if (key === name) {
      return decodeURIComponent(rest.join('='));
    }
  }
  return null;
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const message = input.value.trim();
  if (!message) {
    return;
  }

  addBubble('user', message);
  history.push({ role: 'user', content: message });
  input.value = '';

  submitButton.disabled = true;
  addBubble('assistant', 'Thinking...');
  const pending = chatWindow.lastElementChild;

  try {
    const response = await fetch('/api/chat/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRFToken': getCookie('csrftoken') || '',
      },
      body: JSON.stringify({ message, history }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Request failed');
    }

    pending.textContent = data.reply;
    history.push({ role: 'assistant', content: data.reply });
  } catch (error) {
    pending.textContent = `Error: ${error.message}`;
  } finally {
    submitButton.disabled = false;
    input.focus();
  }
});

addBubble('assistant', 'Hello! Add your Groq API key and start chatting.');
