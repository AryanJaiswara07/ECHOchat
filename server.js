// Real-time Chat App - Server

const express = require('express');
const http = require('http');
const socketIO = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIO(server);

const PORT = process.env.PORT || 3000;

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Store active users and typing status
const users = new Map();
const typingUsers = new Map();

io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    // User joins
    socket.on('join', (data) => {
        const { username, room } = data;
        
        // Store user info
        users.set(socket.id, { username, room });
        socket.join(room);
        
        // Notify room
        io.to(room).emit('system-message', {
            text: `${username} joined the chat`,
            timestamp: new Date().toISOString()
        });
        
        // Send user count to room
        io.to(room).emit('user-count', getUserCount(room));
        
        // Send existing messages to new user
        socket.emit('chat-history', getRoomMessages(room));
    });

    // Chat message
    socket.on('chat-message', (data) => {
        const user = users.get(socket.id);
        if (!user) return;

        const message = {
            username: user.username,
            text: data.text,
            timestamp: new Date().toISOString(),
            room: user.room
        };

        // Save message
        saveMessage(user.room, message);
        
        // Broadcast to room
        io.to(user.room).emit('chat-message', message);
    });

    // Typing indicator
    socket.on('typing', (data) => {
        const user = users.get(socket.id);
        if (!user) return;

        typingUsers.set(socket.id, { username: user.username, room: user.room });
        
        // Broadcast typing to room (except sender)
        socket.to(user.room).emit('user-typing', {
            username: user.username
        });
    });

    // Stop typing
    socket.on('stop-typing', () => {
        const user = users.get(socket.id);
        if (user) {
            typingUsers.delete(socket.id);
            socket.to(user.room).emit('user-stop-typing', {
                username: user.username
            });
        }
    });

    // Disconnect
    socket.on('disconnect', () => {
        const user = users.get(socket.id);
        if (user) {
            users.delete(socket.id);
            typingUsers.delete(socket.id);
            
            io.to(user.room).emit('system-message', {
                text: `${user.username} left the chat`,
                timestamp: new Date().toISOString()
            });
            
            io.to(user.room).emit('user-count', getUserCount(user.room));
            
            console.log('User disconnected:', user.username);
        }
    });
});

// Helper functions
const roomMessages = new Map();

function saveMessage(room, message) {
    if (!roomMessages.has(room)) {
        roomMessages.set(room, []);
    }
    const messages = roomMessages.get(room);
    messages.push(message);
    
    // Keep only last 50 messages
    if (messages.length > 50) {
        messages.shift();
    }
}

function getRoomMessages(room) {
    return roomMessages.get(room) || [];
}

function getUserCount(room) {
    let count = 0;
    users.forEach(user => {
        if (user.room === room) count++;
    });
    return count;
}

// Start server
server.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`💬 Chat app is ready!`);
});
