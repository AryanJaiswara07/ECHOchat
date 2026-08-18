// Real-time Chat App - Client Logic

// DOM Elements
const loginScreen = document.getElementById('loginScreen');
const chatScreen = document.getElementById('chatScreen');
const usernameInput = document.getElementById('username');
const roomSelect = document.getElementById('room');
const joinBtn = document.getElementById('joinBtn');
const leaveBtn = document.getElementById('leaveBtn');
const messagesContainer = document.getElementById('messagesContainer');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const typingIndicator = document.getElementById('typingIndicator');
const typingText = document.getElementById('typingText');
const userCountEl = document.getElementById('userCount');
const currentRoomEl = document.getElementById('currentRoom');

// State
let socket;
let currentUser = '';
let currentRoom = '';
let typingTimeout;

// Initialize
joinBtn.addEventListener('click', joinChat);
leaveBtn.addEventListener('click', leaveChat);
sendBtn.addEventListener('click', sendMessage);
messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});

// Typing indicator
messageInput.addEventListener('input', () => {
    socket.emit('typing', { room: currentRoom });
    
    clearTimeout(typingTimeout);
    typingTimeout = setTimeout(() => {
        socket.emit('stop-typing');
    }, 1000);
});

// Join chat
function joinChat() {
    const username = usernameInput.value.trim();
    const room = roomSelect.value;
    
    if (!username) {
        alert('Please enter a username!');
        return;
    }
    
    currentUser = username;
    currentRoom = room;
    
    // Hide login, show chat
    loginScreen.classList.add('hidden');
    chatScreen.classList.remove('hidden');
    
    // Update UI
    currentRoomEl.textContent = roomSelect.options[roomSelect.selectedIndex].text;
    
    // Connect to socket
    socket = io();
    
    // Join room
    socket.emit('join', { username, room });
    
    // Setup socket listeners
    setupSocketListeners();
    
    // Focus input
    messageInput.focus();
}

// Leave chat
function leaveChat() {
    if (confirm('Leave the chat?')) {
        socket.disconnect();
        location.reload();
    }
}

// Setup socket event listeners
function setupSocketListeners() {
    // Chat message
    socket.on('chat-message', (message) => {
        displayMessage(message);
        scrollToBottom();
    });
    
    // System message
    socket.on('system-message', (message) => {
        displaySystemMessage(message);
        scrollToBottom();
    });
    
    // User count
    socket.on('user-count', (count) => {
        userCountEl.textContent = count;
    });
    
    // User typing
    socket.on('user-typing', (data) => {
        if (data.username !== currentUser) {
            typingText.textContent = `${data.username} is typing...`;
            typingIndicator.classList.remove('hidden');
        }
    });
    
    // User stopped typing
    socket.on('user-stop-typing', (data) => {
        if (data.username !== currentUser) {
            typingIndicator.classList.add('hidden');
        }
    });
    
    // Chat history
    socket.on('chat-history', (messages) => {
        messages.forEach(msg => displayMessage(msg));
        scrollToBottom();
    });
}

// Send message
function sendMessage() {
    const text = messageInput.value.trim();
    
    if (!text) return;
    
    socket.emit('chat-message', { text });
    messageInput.value = '';
    socket.emit('stop-typing');
}

// Display message
function displayMessage(message) {
    const isOwn = message.username === currentUser;
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isOwn ? 'own' : 'other'}`;
    
    const time = formatTime(message.timestamp);
    
    messageDiv.innerHTML = `
        ${!isOwn ? `<div class="message-username">${message.username}</div>` : ''}
        <div class="message-content">
            <div class="message-text">${escapeHtml(message.text)}</div>
            <div class="message-time">${time}</div>
        </div>
    `;
    
    messagesContainer.appendChild(messageDiv);
}

// Display system message
function displaySystemMessage(message) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message system';
    
    const time = formatTime(message.timestamp);
    
    messageDiv.innerHTML = `
        <div class="message-content">
            <div class="message-text">${message.text}</div>
            <div class="message-time">${time}</div>
        </div>
    `;
    
    messagesContainer.appendChild(messageDiv);
}

// Scroll to bottom
function scrollToBottom() {
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Format time
function formatTime(timestamp) {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Enter key on username input
usernameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') joinChat();
});
