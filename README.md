<div align="center">

# 💬 ECHO chat

### A modern chat application with real-time messaging, multiple rooms, and typing indicators

[![Node.js](https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white)]()
[![Socket.io](https://img.shields.io/badge/Socket.io-010101?logo=socket.io&logoColor=white)]()
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

A full-featured real-time chat application built with Node.js, Express, and Socket.io. Supports multiple chat rooms, typing indicators, and online user count.

[🚀 Live Demo](#) • [📦 Source Code](https://github.com/AryanJaiswara07/realtime-chat-app)

</div>

---

##  Screenshots

<div align="center">

### Login Screen
<img src="assets/login-screen.png" alt="Login Screen" width="100%" style="border-radius: 12px; box-shadow: 0 10px 40px rgba(0,0,0,0.2);"/>

### Chat Interface
<img src="assets/chat-interface.png" alt="Chat Interface" width="100%" style="border-radius: 12px; box-shadow: 0 10px 40px rgba(0,0,0,0.2);"/>

</div>

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 💬 **Real-time Messaging** | Instant message delivery using WebSockets |
|  **Multiple Rooms** | General, Tech Talk, Random, Gaming, Music |
| 👥 **Online User Count** | See how many users are in each room |
| ⌨️ **Typing Indicators** | "User is typing..." notifications |
| 🕐 **Message Timestamps** | Every message shows when it was sent |
| 🎨 **Beautiful UI** | Modern gradient design with smooth animations |
| 📱 **Responsive** | Works on desktop, tablet, and mobile |
|  **Message History** | New users see recent messages |
|  **System Messages** | Join/leave notifications |

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm

### Installation

```bash
# Clone the repo
git clone https://github.com/AryanJaiswara07/realtime-chat-app.git
cd realtime-chat-app

# Install dependencies
npm install

# Start the server
npm start
```

Open your browser and go to **http://localhost:3000**

---

## 🎮 How to Use

1. **Enter your username** (any name you like)
2. **Select a chat room** from the dropdown
3. **Click "Join Chat"**
4. **Start chatting!** Messages appear instantly
5. **Type a message** - others will see "User is typing..."
6. **Switch rooms** by leaving and rejoining

---

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **Socket.io** - Real-time WebSocket library

### Frontend
- **HTML5** - Structure
- **CSS3** - Styling with gradients and animations
- **Vanilla JavaScript** - Client logic

---

## 📂 Project Structure

```
realtime-chat-app/
├── server.js          # Backend server (Express + Socket.io)
├── package.json       # Dependencies and scripts
├── public/
│   ├── index.html     # Frontend HTML
│   ├── style.css      # Styling
│   └── script.js      # Client-side logic
├── README.md          # Documentation
├── LICENSE            # MIT License
└── .gitignore         # Git ignore rules
```

---

## 🔧 Development

### Run in Development Mode

```bash
npm run dev
```

Uses `nodemon` for auto-reload on file changes.

### Deploy to Production

#### Option 1: Heroku
```bash
heroku create your-chat-app
git push heroku main
```

#### Option 2: Vercel
```bash
npm i -g vercel
vercel
```

#### Option 3: Railway / Render / DigitalOcean
- Push to GitHub
- Connect repo to hosting platform
- Set `npm start` as start command

---

##  Socket Events

### Client → Server
| Event | Data | Description |
|-------|------|-------------|
| `join` | `{username, room}` | User joins a room |
| `chat-message` | `{text}` | Send a message |
| `typing` | `{room}` | User is typing |
| `stop-typing` | - | User stopped typing |

### Server → Client
| Event | Data | Description |
|-------|------|-------------|
| `chat-message` | `{username, text, timestamp}` | New message |
| `system-message` | `{text, timestamp}` | Join/leave notification |
| `user-count` | `number` | Number of users in room |
| `user-typing` | `{username}` | Someone is typing |
| `chat-history` | `array` | Recent messages |

---

##  Customization

### Add New Rooms
Edit `public/index.html` and add options to the select element:
```html
<option value="sports"> Sports</option>
```

### Change Theme Colors
Edit `public/style.css` and modify the gradient colors:
```css
background: linear-gradient(135deg, #667eea, #764ba2);
```

### Message Limit
Edit `server.js` to change max messages stored:
```javascript
if (messages.length > 50) { // Change 50 to your limit
```

---

## 📝 License

MIT License - see [LICENSE](LICENSE) for details

---

## 👤 Author

**Aryan Jaiswara**

- GitHub: [@AryanJaiswara07](https://github.com/AryanJaiswara07)
- Email: [aryanjaiswara69@gmail.com](mailto:aryanjaiswara69@gmail.com)

---

<div align="center">

Made with ❤️ by Aryan Jaiswara

**Chat in real-time, connect instantly!** 💬

</div>
