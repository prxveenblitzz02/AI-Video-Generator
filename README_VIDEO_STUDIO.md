# AI Video Generator Studio

A powerful web application that transforms text prompts into professional videos using AI.

## Features

### Core Capabilities
- **Prompt-Based Generation**: Paste a single prompt and the AI automatically generates a complete video
- **Scene Breakdown**: Automatically analyzes prompts and creates structured scenes with timing
- **AI Voiceover**: Generate natural-sounding voiceovers using OpenAI's TTS with multiple voice options
- **Smart Footage**: Search and integrate stock footage from Pexels or generate AI images using Gemini
- **Timeline Editor**: Visual timeline showing all scenes with duration and status
- **Full Customization**: Adjust voice, speed, subtitles, transitions, and aspect ratios

### Customization Options
- **Voice Selection**: 6 different voice options (Alloy, Echo, Fable, Nova, Onyx, Shimmer)
- **Voice Speed**: Adjustable from 0.5x to 2.0x
- **Aspect Ratios**: 16:9 (YouTube), 9:16 (Shorts/Reels), 1:1 (Square)
- **Transitions**: Fade, Dissolve, Slide, Zoom
- **Subtitle Styling**: Customizable font size (16-48px)

## Setup Instructions

### Backend Setup

1. **Environment Variables** (Already configured in `/app/backend/.env`):
   ```env
   EMERGENT_LLM_KEY=sk-emergent-942806b1b8fF39eB5C  # For OpenAI TTS & Gemini
   PEXELS_API_KEY=YOUR_PEXELS_API_KEY_HERE         # Get from https://www.pexels.com/api/
   MONGO_URL=mongodb://localhost:27017
   DB_NAME=test_database
   ```

2. **Getting Pexels API Key**:
   - Visit https://www.pexels.com/api/
   - Create a free account
   - Navigate to your API section
   - Generate a new API key
   - Add it to `/app/backend/.env`

3. **Installed Services**:
   - OpenAI TTS (via Emergent LLM Key)
   - Gemini Nano Banana (via Emergent LLM Key)  
   - Pexels API (requires your API key)
   - FFmpeg (for video assembly - future enhancement)

### Frontend Setup
All dependencies are pre-installed. The app uses:
- React with React Router for navigation
- Tailwind CSS with custom Obsidian dark theme
- shadcn/ui components for consistent UI
- Sonner for toast notifications
- Lucide React for icons

## How to Use

### 1. Create a Video Project
1. Visit the homepage
2. Enter or paste your video prompt in the text area
   - Example: "Create a video about sustainable energy. Scene 1: Solar panels in a field with bright sunlight. Scene 2: Wind turbines spinning on a hillside. Scene 3: Electric vehicle charging station."
3. Click "Generate Video"

### 2. Studio Dashboard
After creating a project, you'll be taken to the studio where you can:

#### Scenes Tab
- View all generated scenes
- Each scene shows:
  - Scene number and duration
  - Script text
  - Footage preview (once added)
  - Voiceover controls
- **Add Footage**: Click to search Pexels for matching stock footage
- **Add Voice**: Click to generate AI voiceover for the scene
- Play generated voiceovers directly in the browser

#### Customize Tab
Adjust global video settings:
- **Voice**: Select from 6 AI voices
- **Voice Speed**: Control narration speed
- **Aspect Ratio**: Choose video format
- **Transition Type**: Select scene transitions
- **Subtitle Size**: Adjust subtitle font size

#### Timeline
- Visual representation of all scenes
- Shows duration and status of each scene
- Displays total video duration
- Shows count of scenes with voice and footage

### 3. Preview & Export
- Click "Preview" to see the assembled video (future enhancement)
- Click "Export" to download the final video (future enhancement)

## API Endpoints

### Video Routes
- `POST /api/video/projects` - Create a new video project
- `GET /api/video/projects` - Get all projects
- `GET /api/video/projects/{id}` - Get specific project
- `PUT /api/video/projects/{id}` - Update project
- `POST /api/video/analyze-prompt` - Analyze prompt and generate scenes
- `POST /api/video/voiceover` - Generate voiceover for text
- `GET /api/video/voices` - Get available voice options
- `POST /api/video/footage/search` - Search Pexels for footage
- `POST /api/video/generate-image` - Generate AI image with Gemini

## Tech Stack

### Backend
- **Framework**: FastAPI
- **Database**: MongoDB with Motor (async driver)
- **AI Services**:
  - OpenAI TTS (text-to-speech via Emergent LLM Key)
  - Gemini 3 Pro (image generation via Emergent LLM Key)
  - Pexels API (stock footage)
- **Libraries**: httpx, pydantic, python-dotenv, emergentintegrations

### Frontend
- **Framework**: React 19
- **Routing**: React Router v7
- **Styling**: Tailwind CSS with custom Obsidian theme
- **Components**: shadcn/ui (Radix UI primitives)
- **Notifications**: Sonner
- **Icons**: Lucide React
- **Fonts**: Outfit (headings), Manrope (body), JetBrains Mono (technical)

## Design System

### Color Palette (Obsidian Theme)
- **Background**: #050505 (Deep Black)
- **Surface**: #121212 (Dark Gray)
- **Primary**: #6366f1 (Electric Indigo)
- **Secondary**: #a855f7 (Neon Purple)
- **Accent**: #ec4899 (Pink)

### Typography
- **Headings**: Outfit (300, 600, 800 weights)
- **Body Text**: Manrope (400, 500 weights)
- **Monospace**: JetBrains Mono (timecodes, technical data)

## Project Structure

```
/app
├── backend/
│   ├── server.py                    # Main FastAPI app
│   ├── models/
│   │   └── video_models.py         # Pydantic models
│   ├── routes/
│   │   └── video_routes.py         # API endpoints
│   ├── services/
│   │   ├── openai_tts_service.py   # TTS service
│   │   ├── gemini_image_service.py # Image generation
│   │   └── pexels_service.py       # Footage search
│   └── .env                        # Environment variables
└── frontend/
    ├── src/
    │   ├── pages/
    │   │   ├── HomePage.jsx        # Landing page
    │   │   └── StudioPage.jsx      # Video editor
    │   ├── components/
    │   │   ├── SceneList.jsx       # Scene management
    │   │   ├── CustomizationPanel.jsx
    │   │   └── Timeline.jsx        # Timeline view
    │   ├── App.js                  # Main app with routing
    │   ├── index.css               # Global styles
    │   └── App.css                 # Component styles
    └── tailwind.config.js          # Tailwind configuration
```

## Current Status

### ✅ Completed Features
- Prompt input and project creation
- Scene breakdown from prompts
- AI voiceover generation with multiple voices
- Pexels footage search integration
- Gemini AI image generation support
- Studio dashboard with tabs
- Timeline visualization
- Customization panel
- Responsive dark UI with Obsidian theme
- Toast notifications
- Project persistence in MongoDB

### 🚧 Next Steps (For Future Enhancement)
- Video assembly with FFmpeg
- Real-time video preview
- Subtitle generation and overlay
- Background music integration
- Export in multiple formats
- Batch processing of multiple videos
- Video templates
- Advanced timeline editing (drag & drop)
- Collaborative editing

## Usage Tips

1. **Write Detailed Prompts**: The more specific your prompt, the better the scene breakdown
2. **Use Scene Markers**: Include "Scene 1:", "Scene 2:" in your prompt for better parsing
3. **Test Different Voices**: Try various voices to find the best fit for your content
4. **Adjust Speed**: Use voice speed to control pacing (slower for educational, faster for energetic)
5. **Add Pexels Key**: Required for stock footage search functionality

## Notes

- The Emergent LLM Key is pre-configured and works for OpenAI TTS and Gemini image generation
- Pexels API key must be added manually (free tier: 200 requests/hour)
- All voiceovers are generated on-demand and returned as base64 audio data
- Projects are stored in MongoDB and persist across sessions
- The UI is fully responsive and works on desktop and tablet
