// AI Chat Agent
async function sendChat() {
  const input = document.getElementById('chatInput');
  const body = document.getElementById('chatBody');
  const msg = input.value.trim();
  if (!msg) return;

  // Show user bubble
  const userBubble = document.createElement('div');
  userBubble.className = 'user-bubble';
  userBubble.textContent = msg;
  body.appendChild(userBubble);
  input.value = '';

  // Show typing indicator
  const typing = document.createElement('div');
  typing.className = 'ai-bubble';
  typing.textContent = 'Typing...';
  body.appendChild(typing);
  body.scrollTop = body.scrollHeight;

  // Call Anthropic API via Claude
  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-6',
        max_tokens: 300,
        system: 'You are the AI sales assistant for Yong Li Mini Market in Skudai, Johor. Help customers with product availability, prices, promotions, and ordering via WhatsApp. Be friendly, concise, and reply in English or Chinese based on the customer. Store hours: open until 22:30 daily. WhatsApp: wa.me/60.',
        messages: [{ role: 'user', content: msg }]
      })
    });
    const data = await res.json();
    typing.textContent = data.content?.[0]?.text || 'Sorry, I could not get a response.';
  } catch (e) {
    typing.textContent = 'Sorry, something went wrong. Please try again!';
  }
  body.scrollTop = body.scrollHeight;
}

// Allow Enter key to send
document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('chatInput');
  if (input) input.addEventListener('keydown', e => { if (e.key === 'Enter') sendChat(); });

  // Add to cart feedback
  document.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.textContent = 'Added!';
      btn.style.background = '#27ae60';
      setTimeout(() => { btn.textContent = '+ Add to Cart'; btn.style.background = ''; }, 1500);
    });
  });
});
