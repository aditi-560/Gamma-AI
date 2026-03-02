# AI Conversation App - Production Ready

A clean, scalable, production-level React application for real-time AI conversations with children.

## 🚀 Quick Start

### Installation

```bash
cd Ai
npm install
```

### Environment Setup

1. Copy the example environment file:
```bash
cp .env.example .env
```

2. Update `.env` with your API configuration:
```bash
VITE_API_BASE_URL=http://localhost:3000/api
```

### Development

```bash
npm run dev
```

Visit `http://localhost:5173`

### Production Build

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/          # Layout components
│   ├── ui/              # UI components
│   └── image/           # Image components
├── services/
│   └── api.ts           # API service layer
├── hooks/
│   └── useConversation.ts  # Conversation logic
├── types/
│   └── status.ts        # TypeScript types
└── App.tsx              # Main orchestrator
```

## 🎯 Key Features

### Modular Architecture
- Clean separation of concerns
- Reusable components
- Single responsibility principle
- TypeScript for type safety

### State Management
- Custom `useConversation` hook
- Centralized state logic
- No prop drilling
- Predictable state transitions

### API Integration
- Axios service layer
- Request/response interceptors
- Error handling
- Environment-based configuration

### Responsive Design
- Full-screen immersive layout
- Two-column desktop layout
- Vertical mobile stack
- Smooth animations

## 🔧 Component Usage

### Using Components

```tsx
import { MicButton } from './components/ui';
import { ImageCard } from './components/image';
import { useConversation } from './hooks/useConversation';

function MyComponent() {
  const { status, handleMicClick } = useConversation();
  
  return (
    <>
      <ImageCard 
        imageUrl="image.jpg" 
        status={status} 
      />
      <MicButton 
        status={status} 
        onClick={handleMicClick} 
      />
    </>
  );
}
```

### Using API Service

```tsx
import { api } from './services/api';

// Start conversation
const response = await api.startConversation();

// Send message
const result = await api.sendUserMessage("Hello!");

// Upload audio
const audioBlob = new Blob([audioData], { type: 'audio/webm' });
const { text } = await api.uploadAudio(audioBlob);
```

### Using Custom Hook

```tsx
import { useConversation } from './hooks/useConversation';

function App() {
  const {
    status,           // Current AI status
    message,          // Dynamic message
    timeLeft,         // Timer countdown
    showConfetti,     // Reaction visibility
    handleMicClick,   // Mic interaction
    triggerReaction,  // Manual reaction trigger
    resetConversation // Reset to initial state
  } = useConversation(60); // 60 seconds duration
  
  return (
    // Your UI
  );
}
```

## 🔌 Backend Integration

### Expected API Endpoints

#### POST `/conversation/start`
Start a new conversation session
```json
Response: {
  "message": "Welcome!",
  "status": "idle",
  "action": "none"
}
```

#### POST `/conversation/message`
Send user message
```json
Request: {
  "text": "Hello AI",
  "timestamp": "2024-01-01T00:00:00Z"
}

Response: {
  "message": "Hi there!",
  "status": "speaking",
  "action": "show_confetti"
}
```

#### POST `/conversation/audio`
Upload audio for transcription
```json
FormData: {
  "audio": Blob
}

Response: {
  "text": "Transcribed text"
}
```

#### POST `/conversation/:id/end`
End conversation session
```json
Response: {
  "success": true
}
```

### API Response Format

```typescript
interface APIResponse {
  message: string;        // AI response text
  status: Status;         // AI status
  action?: 'show_confetti' | 'none';  // UI action
}
```

## 🎨 Customization

### Change Timer Duration

```tsx
const { ... } = useConversation(120); // 2 minutes
```

### Update Character Image

```tsx
<ImageCard 
  imageUrl="https://your-image-url.jpg"
  alt="Custom character"
  status={status}
/>
```

### Add New Topics

```tsx
<TopicCard 
  icon={<YourIcon />} 
  label="New Topic"
  onClick={() => console.log('Topic clicked')}
/>
```

### Customize Messages

Edit the messages in `useConversation.ts`:

```typescript
const [message, setMessage] = useState("Your custom welcome message!");
```

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🏗️ Architecture

### Component Hierarchy

```
App
├── FullScreenContainer
│   ├── TimerBadge
│   └── HeroConversationLayout
│       ├── Left Panel
│       │   ├── Brand Badge
│       │   ├── Heading
│       │   ├── Message
│       │   ├── Talk Button
│       │   └── Topic Cards
│       ├── Right Panel
│       │   ├── ImageCard
│       │   ├── AIStatusBar
│       │   └── ReactionOverlay
│       └── Bottom Action
│           └── MicButton
```

### State Flow

```
User Action → useConversation Hook → API Service → State Update → UI Re-render
```

## 🔐 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_BASE_URL` | Backend API URL | `http://localhost:3000/api` |
| `VITE_ENV` | Environment | `development` |
| `VITE_AUTH_ENABLED` | Enable authentication | `false` |

## 🧪 Testing (Future)

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Coverage
npm run test:coverage
```

## 📚 Documentation

- [Architecture Guide](./ARCHITECTURE.md) - Detailed architecture documentation
- [Redesign Documentation](./REDESIGN_DOCUMENTATION.md) - UI redesign details

## 🤝 Contributing

1. Create feature branch
2. Make changes
3. Test thoroughly
4. Submit pull request

## 📝 Code Style

- Use TypeScript for type safety
- Follow component single responsibility
- Use Tailwind for styling
- Document complex logic
- Write meaningful commit messages

## 🐛 Troubleshooting

### API Connection Issues
- Check `VITE_API_BASE_URL` in `.env`
- Verify backend is running
- Check CORS configuration

### Build Errors
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear cache: `npm run build -- --force`

### TypeScript Errors
- Check type definitions in `src/types/`
- Verify imports are correct
- Run `npm run lint`

## 📄 License

MIT

## 👥 Support

For issues or questions:
- Check documentation
- Review component comments
- Open an issue on GitHub

---

Built with ❤️ using React, TypeScript, and Tailwind CSS
