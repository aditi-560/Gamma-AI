# Gamma AI - Voice Conversation Interface for Children

> An interactive, child-friendly AI conversation application that enables natural voice-based interactions with contextual image understanding and real-time speech processing.

[![React](https://img.shields.io/badge/React-19.2.0-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-blue.svg)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## 📖 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [API Documentation](#api-documentation)
- [Configuration](#configuration)
- [Development](#development)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Overview

BuddyAI is a full-stack voice conversation application designed specifically for children aged 5-10. It combines modern web technologies with AI to create an engaging, safe, and educational conversational experience.

### Why BuddyAI?

- **Child-Friendly Design**: Soft colors, large touch targets, and intuitive interactions
- **Voice-First Interface**: Natural speech-to-text and text-to-speech capabilities
- **Contextual Understanding**: AI responds based on displayed images
- **Real-Time Interaction**: Seamless conversation flow with interrupt capability
- **Production-Ready**: Clean architecture, error handling, and scalability

---

## ✨ Features

### Core Functionality

- 🎤 **Voice Interaction**
  - Real-time speech-to-text using Web Speech API
  - Natural text-to-speech with child-friendly voices
  - Interrupt capability during AI speech
  - Visual feedback for all states

- 🖼️ **Image Context**
  - Dynamic image description extraction
  - AI responds based on displayed image
  - Smooth floating animations
  - State-based visual overlays

- 💬 **Conversation Management**
  - Session-based conversations with unique IDs
  - Full conversation history tracking
  - 60-second timed sessions
  - Automatic turn-taking (AI → Child → AI)

- 🎨 **Modern UI/UX**
  - Full-screen immersive layout
  - Responsive design (desktop/tablet/mobile)
  - Glassmorphism effects
  - Smooth animations and transitions
  - State-based color coding

### Technical Features

- ⚡ **Performance**
  - React 19 with TypeScript
  - Vite for fast builds
  - Optimized re-renders
  - Lazy loading support

- 🔒 **Reliability**
  - Comprehensive error handling
  - Request cancellation
  - Retry logic
  - Health check monitoring

- 🏗️ **Architecture**
  - Clean component structure
  - Custom hooks for logic
  - Service layer for API calls
  - Type-safe with TypeScript

---

## 🏛️ Architecture

### System Overview

```
┌─────────────────────────────────────────────────────────┐
│                     Frontend (React)                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │  Components  │  │    Hooks     │  │   Services   │  │
│  │  - ImageCard │  │ - useConver- │  │  - API Layer │  │
│  │  - MicButton │  │   sation     │  │  - TTS/STT   │  │
│  │  - StatusBar │  │              │  │              │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
└─────────────────────────────────────────────────────────┘
                            ↕ HTTP/REST
┌─────────────────────────────────────────────────────────┐
│                    Backend (Node.js)                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │   Routes     │  │ Controllers  │  │   Services   │  │
│  │ - /start     │  │ - Validation │  │  - OpenAI    │  │
│  │ - /message   │  │ - History    │  │  - Prompts   │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
└─────────────────────────────────────────────────────────┘
                            ↕ API
┌─────────────────────────────────────────────────────────┐
│                    OpenAI API (GPT-4)                    │
└─────────────────────────────────────────────────────────┘
```

### Tech Stack

**Frontend:**
- React 19.2.0
- TypeScript 5.9.3
- Tailwind CSS 4.2.1
- Vite 7.3.1
- Axios 1.13.6
- Lucide React (icons)

**Backend:**
- Node.js 18+
- Express 5.2.1
- OpenAI API (GPT-4o-mini)
- UUID for session management
- CORS enabled

**Browser APIs:**
- Web Speech API (Speech Recognition)
- Web Speech API (Speech Synthesis)
- Fetch API

---

## 🚀 Installation

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **OpenAI API Key** - [Get one here](https://platform.openai.com/api-keys)
- **Modern Browser** (Chrome, Edge, Safari) with Web Speech API support

### Step 1: Clone the Repository

```bash
git clone https://github.com/yourusername/buddyai.git
cd buddyai
```

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 3: Install Frontend Dependencies

```bash
cd ../Ai
npm install
```

### Step 4: Configure Environment Variables

#### Backend Configuration

```bash
cd ../backend
cp .env.example .env
```

Edit `backend/.env`:

```env
# OpenAI Configuration
OPENAI_API_KEY=your_openai_api_key_here

# Server Configuration
PORT=5000
NODE_ENV=development

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173
```

#### Frontend Configuration

```bash
cd ../Ai
cp .env.example .env
```

Edit `Ai/.env`:

```env
# Backend API URL
VITE_API_BASE_URL=http://localhost:5000/api
```

---

## 💻 Usage

### Running the Application

#### 1. Start the Backend Server

```bash
cd backend
npm run dev
```

Expected output:
```
🚀 Server running on port 5000
✅ OpenAI API configured
```

#### 2. Start the Frontend Development Server

In a new terminal:

```bash
cd Ai
npm run dev
```

Expected output:
```
  VITE v7.3.1  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

#### 3. Open in Browser

Navigate to `http://localhost:5173`

### Using the Application

1. **Start Conversation**
   - Click the "START TALKING" button
   - AI will greet you first

2. **Listen & Respond**
   - Wait for AI to finish speaking
   - Microphone activates automatically (blue pulse)
   - Speak your response
   - Your words appear as transcript

3. **Interrupt AI**
   - Click the microphone button while AI is speaking
   - AI stops immediately
   - You can speak right away

4. **End Conversation**
   - Click "STOP CHAT" button
   - Or wait for 60-second timer to expire

### Example Conversation Flow

```
1. User clicks "START TALKING"
   ↓
2. AI: "Hi! Look at this cute puppy! What do you think?"
   ↓
3. User: "I like dogs!"
   ↓
4. AI: "Me too! What do you like about them?"
   ↓
5. User: "They are fluffy!"
   ↓
6. AI: "Yes! This puppy looks very fluffy!"
   ↓
... continues for 60 seconds
```

---

## 📁 Project Structure

```
buddyai/
├── Ai/                          # Frontend React application
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/          # Layout components
│   │   │   │   ├── FullScreenContainer.tsx
│   │   │   │   └── HeroConversationLayout.tsx
│   │   │   ├── ui/              # UI components
│   │   │   │   ├── AIStatusBar.tsx
│   │   │   │   ├── MicButton.tsx
│   │   │   │   ├── TimerBadge.tsx
│   │   │   │   ├── VolumeControl.tsx
│   │   │   │   └── ReactionOverlay.tsx
│   │   │   └── image/           # Image components
│   │   │       └── ImageCard.tsx
│   │   ├── hooks/
│   │   │   └── useConversation.ts  # Main conversation logic
│   │   ├── services/
│   │   │   └── api.ts           # API service layer
│   │   ├── utils/
│   │   │   ├── speechToText.ts  # STT service
│   │   │   └── textToSpeech.ts  # TTS service
│   │   ├── types/
│   │   │   └── status.ts        # TypeScript types
│   │   ├── App.tsx              # Main app component
│   │   ├── main.tsx             # Entry point
│   │   └── index.css            # Global styles
│   ├── public/                  # Static assets
│   ├── .env.example             # Environment template
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── tailwind.config.js
│
├── backend/                     # Backend Node.js server
│   ├── controllers/
│   │   └── conversation.controller.js  # Request handlers
│   ├── routes/
│   │   └── conversation.routes.js      # API routes
│   ├── services/
│   │   └── ai.service.js        # OpenAI integration
│   ├── utils/
│   │   └── systemPrompt.js      # AI system prompt
│   ├── .env.example             # Environment template
│   ├── app.js                   # Express app setup
│   ├── server.js                # Server entry point
│   └── package.json
│
├── docs/                        # Documentation
│   ├── ARCHITECTURE.md
│   ├── REDESIGN_COMPLETE.md
│   ├── PRODUCTION_READY_FIXES.md
│   └── LEFT_PANEL_IMPROVEMENTS.md
│
└── README.md                    # This file
```

---

## 📡 API Documentation

### Base URL

```
http://localhost:5000/api
```

### Endpoints

#### 1. Health Check

```http
GET /api/health
```

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2026-03-02T10:30:00.000Z",
  "uptime": 123.45
}
```

#### 2. Start Conversation

```http
POST /api/conversation/start
```

**Request Body:**
```json
{
  "imageDescription": "A friendly puppy with big eyes"
}
```

**Response:**
```json
{
  "conversationId": "550e8400-e29b-41d4-a716-446655440000",
  "message": "Hi! Look at this cute puppy! What do you think?",
  "status": "speaking",
  "action": "show_confetti"
}
```

#### 3. Send Message

```http
POST /api/conversation/message
```

**Request Body:**
```json
{
  "conversationId": "550e8400-e29b-41d4-a716-446655440000",
  "message": "I like dogs!",
  "imageDescription": "A friendly puppy with big eyes"
}
```

**Response:**
```json
{
  "message": "Me too! What do you like about them?",
  "status": "speaking",
  "action": "none"
}
```

### Response Types

```typescript
interface APIResponse {
  message: string;                           // AI response text
  status: 'idle' | 'listening' | 'thinking' | 'speaking';
  action?: 'show_confetti' | 'none';        // Optional UI action
}

interface StartConversationResponse extends APIResponse {
  conversationId: string;                    // Unique session ID
}
```

### Error Responses

```json
{
  "error": "Error message",
  "statusCode": 400
}
```

**Common Error Codes:**
- `400` - Bad Request (missing/invalid parameters)
- `404` - Conversation Not Found
- `500` - Internal Server Error

---

## ⚙️ Configuration

### Frontend Environment Variables

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `VITE_API_BASE_URL` | Backend API URL | `http://localhost:5000/api` | Yes |

### Backend Environment Variables

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `OPENAI_API_KEY` | OpenAI API key | - | Yes |
| `PORT` | Server port | `5000` | No |
| `NODE_ENV` | Environment | `development` | No |
| `FRONTEND_URL` | Frontend URL for CORS | `http://localhost:5173` | No |

### Customization Options

#### Change Conversation Duration

Edit `Ai/src/App.tsx`:

```tsx
const { ... } = useConversation(120); // 2 minutes instead of 60 seconds
```

#### Change Image

Edit `Ai/src/App.tsx`:

```tsx
<ImageCard
  imageUrl="https://your-image-url.jpg"
  alt="Your image description"
  status={status}
  onImageDescriptionChange={setImageDescription}
/>
```

#### Customize AI Personality

Edit `backend/utils/systemPrompt.js`:

```javascript
export const systemPrompt = (imageDescription) => `
You are a [your custom personality]...
`;
```

---

## 🛠️ Development

### Available Scripts

#### Frontend (Ai/)

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

#### Backend (backend/)

```bash
npm run dev      # Start with nodemon (auto-reload)
node server.js   # Start without auto-reload
```

### Development Workflow

1. **Make Changes**
   - Edit files in `src/` (frontend) or backend files
   - Changes auto-reload in development

2. **Check Console**
   - Frontend: Browser console (F12)
   - Backend: Terminal output

3. **Test Features**
   - Click "START TALKING"
   - Test voice interaction
   - Check error handling

4. **Check Diagnostics**
   ```bash
   npm run lint
   ```

### Code Style Guidelines

- Use TypeScript for type safety
- Follow component single responsibility
- Use Tailwind CSS for styling
- Add comments for complex logic
- Use meaningful variable names
- Handle errors gracefully

---

## 🚢 Deployment

### Production Build

#### Frontend

```bash
cd Ai
npm run build
```

Output: `Ai/dist/` directory

#### Backend

```bash
cd backend
# Set NODE_ENV=production in .env
node server.js
```

### Deployment Options

#### Option 1: Vercel (Frontend) + Railway (Backend)

**Frontend (Vercel):**
```bash
cd Ai
vercel deploy
```

**Backend (Railway):**
1. Connect GitHub repository
2. Set environment variables
3. Deploy automatically

#### Option 2: Docker

Create `Dockerfile` in root:

```dockerfile
# Frontend
FROM node:18 AS frontend
WORKDIR /app/Ai
COPY Ai/package*.json ./
RUN npm install
COPY Ai/ ./
RUN npm run build

# Backend
FROM node:18
WORKDIR /app
COPY backend/package*.json ./
RUN npm install
COPY backend/ ./
COPY --from=frontend /app/Ai/dist ./public

EXPOSE 5000
CMD ["node", "server.js"]
```

Build and run:
```bash
docker build -t buddyai .
docker run -p 5000:5000 -e OPENAI_API_KEY=your_key buddyai
```

#### Option 3: Traditional Hosting

1. Build frontend: `npm run build`
2. Upload `dist/` to static hosting (Netlify, S3, etc.)
3. Deploy backend to VPS (DigitalOcean, AWS EC2, etc.)
4. Configure reverse proxy (Nginx)

---

## 🐛 Troubleshooting

### Common Issues

#### 1. Backend Not Connecting

**Symptoms:**
- "Cannot connect to server" error
- Network errors in console

**Solutions:**
```bash
# Check backend is running
cd backend
npm run dev

# Verify .env configuration
cat .env | grep OPENAI_API_KEY

# Check port availability
netstat -an | grep 5000
```

#### 2. Speech Recognition Not Working

**Symptoms:**
- Microphone not activating
- No transcript appearing

**Solutions:**
- Check browser permissions (allow microphone)
- Use HTTPS (required for production)
- Try Chrome/Edge (best support)
- Check console for errors

#### 3. OpenAI API Errors

**Symptoms:**
- "Failed to get AI response"
- 401/429 errors

**Solutions:**
```bash
# Verify API key
echo $OPENAI_API_KEY

# Check API quota
# Visit: https://platform.openai.com/usage

# Test API directly
curl https://api.openai.com/v1/models \
  -H "Authorization: Bearer $OPENAI_API_KEY"
```

#### 4. Build Errors

**Solutions:**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear Vite cache
rm -rf .vite

# Rebuild
npm run build
```

### Debug Mode

Enable detailed logging:

**Frontend:**
```tsx
// In useConversation.ts
console.log('🔍 Debug:', { status, conversationId, message });
```

**Backend:**
```javascript
// In app.js
app.use((req, res, next) => {
  console.log('📥', req.method, req.url, req.body);
  next();
});
```

---

## 🤝 Contributing

We welcome contributions! Here's how to get started:

### 1. Fork the Repository

```bash
git clone https://github.com/yourusername/buddyai.git
cd buddyai
```

### 2. Create a Branch

```bash
git checkout -b feature/your-feature-name
```

### 3. Make Changes

- Follow code style guidelines
- Add comments for complex logic
- Test thoroughly

### 4. Commit Changes

```bash
git add .
git commit -m "feat: add your feature description"
```

### 5. Push and Create PR

```bash
git push origin feature/your-feature-name
```

Then create a Pull Request on GitHub.

### Commit Message Convention

```
feat: Add new feature
fix: Fix bug
docs: Update documentation
style: Format code
refactor: Refactor code
test: Add tests
chore: Update dependencies
```

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👥 Authors

- **Your Name** - *Initial work* - [GitHub](https://github.com/yourusername)

---

## 🙏 Acknowledgments

- OpenAI for GPT-4 API
- React team for amazing framework
- Tailwind CSS for utility-first CSS
- Lucide for beautiful icons
- Web Speech API for voice capabilities

---

## 📞 Support

For support, email support@buddyai.com or open an issue on GitHub.

---

## 🗺️ Roadmap

- [ ] Multi-language support
- [ ] Custom voice selection
- [ ] Conversation history export
- [ ] Parent dashboard
- [ ] Mobile app (React Native)
- [ ] Offline mode
- [ ] Custom AI personalities
- [ ] Educational content integration

---

**Built with ❤️ for children's education and engagement**

