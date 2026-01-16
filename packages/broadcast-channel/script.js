const channel = new BroadcastChannel('til_demo');

const input = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const logs = document.getElementById('logs');
const themeToggle = document.getElementById('themeToggle');

function logMessage(text, type) {
    const div = document.createElement('div');
    div.textContent = text;
    div.className = `message ${type}`;
    logs.appendChild(div);
    logs.scrollTop = logs.scrollHeight;
}

function applyTheme(theme) {
    document.body.className = theme;

    // Update button text
    if (theme === 'dark-mode') {
        themeToggle.textContent = '☀️ Light Mode';
    } else {
        themeToggle.textContent = '🌙 Dark Mode';
    }
}

channel.onmessage = (event) => {
    const { type, value } = event.data;

    if (type === 'chat') {
        logMessage(`Received: ${value}`, 'received');
    } else if (type === 'theme') {
        applyTheme(value);
    }
};

sendBtn.addEventListener('click', () => {
    const msg = input.value;
    if (!msg) return;

    channel.postMessage({ type: 'chat', value: msg });
    logMessage(`You sent: ${msg}`, 'sent');
    input.value = '';
});

themeToggle.addEventListener('click', () => {
    const isDark = document.body.classList.contains('dark-mode');
    const newTheme = isDark ? 'light-mode' : 'dark-mode';

    applyTheme(newTheme);

    channel.postMessage({ type: 'theme', value: newTheme });
});