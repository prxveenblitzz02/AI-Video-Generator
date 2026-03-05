import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Wand2, Play, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const HomePage = () => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error('Please enter a video prompt');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${API}/video/projects`, {
        prompt: prompt,
        title: prompt.substring(0, 50) + '...',
      });

      if (response.data.success) {
        toast.success('Project created! Analyzing prompt...');
        navigate(`/studio/${response.data.project.id}`);
      }
    } catch (error) {
      console.error('Error creating project:', error);
      toast.error('Failed to create project');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white" data-testid="home-page">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 hero-gradient"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32">
          <div className="text-center space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm text-primary">
                <Sparkles className="w-4 h-4" />
                <span>AI-Powered Video Generation</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-none">
                Create Videos from
                <br />
                <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                  A Single Prompt
                </span>
              </h1>
              
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Transform your ideas into professional videos instantly. AI generates script, voiceover, footage, and edits everything automatically.
              </p>
            </div>

            <div className="max-w-3xl mx-auto space-y-4" data-testid="prompt-input-section">
              <Textarea
                data-testid="video-prompt-input"
                placeholder="Paste your video prompt here... (e.g., Create a video about sustainable energy solutions, featuring solar panels, wind turbines, and clean technology)

Tip: Use detailed descriptions with specific scenes for best results."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="min-h-[200px] bg-black/50 border-border focus:border-primary focus:ring-1 focus:ring-primary/50 text-white placeholder:text-muted-foreground rounded-xl px-6 py-4 text-base resize-none"
              />
              
              <Button
                data-testid="generate-video-button"
                onClick={handleGenerate}
                disabled={loading || !prompt.trim()}
                size="lg"
                className="w-full md:w-auto bg-primary text-white hover:bg-primary/90 shadow-lg hover:shadow-primary/25 transition-all duration-300 font-medium px-8 py-6 text-lg rounded-md"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Wand2 className="w-5 h-5 mr-2" />
                    Generate Video
                  </>
                )}
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-5xl mx-auto">
              <div className="glass-card p-6 rounded-xl space-y-3 hover:border-primary/30 transition-all">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                  <Wand2 className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">AI Script Generation</h3>
                <p className="text-sm text-muted-foreground">Automatically breaks down your prompt into scenes with professional narration</p>
              </div>

              <div className="glass-card p-6 rounded-xl space-y-3 hover:border-primary/30 transition-all">
                <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center">
                  <Play className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold">Smart Footage Matching</h3>
                <p className="text-sm text-muted-foreground">Finds perfect stock footage or generates AI visuals for each scene</p>
              </div>

              <div className="glass-card p-6 rounded-xl space-y-3 hover:border-primary/30 transition-all">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold">Full Customization</h3>
                <p className="text-sm text-muted-foreground">Adjust voice, subtitles, music, and transitions to match your style</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
