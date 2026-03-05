import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Play, Download, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';
import SceneList from '../components/SceneList';
import CustomizationPanel from '../components/CustomizationPanel';
import Timeline from '../components/Timeline';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const StudioPage = () => {
  const { projectId } = useParams();
  const [project, setProject] = useState(null);
  const [scenes, setScenes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [activeTab, setActiveTab] = useState('scenes');

  useEffect(() => {
    loadProject();
  }, [projectId]);

  const loadProject = async () => {
    try {
      const response = await axios.get(`${API}/video/projects/${projectId}`);
      if (response.data.success) {
        setProject(response.data.project);
        
        if (!response.data.project.scenes || response.data.project.scenes.length === 0) {
          analyzePrompt(response.data.project.prompt);
        } else {
          setScenes(response.data.project.scenes);
          setLoading(false);
        }
      }
    } catch (error) {
      console.error('Error loading project:', error);
      toast.error('Failed to load project');
      setLoading(false);
    }
  };

  const analyzePrompt = async (prompt) => {
    setAnalyzing(true);
    try {
      const response = await axios.post(`${API}/video/analyze-prompt`, { prompt });
      if (response.data.success) {
        setScenes(response.data.scenes);
        
        await axios.put(`${API}/video/projects/${projectId}`, {
          scenes: response.data.scenes
        });
        
        toast.success(`Generated ${response.data.total_scenes} scenes`);
      }
    } catch (error) {
      console.error('Error analyzing prompt:', error);
      toast.error('Failed to analyze prompt');
    } finally {
      setAnalyzing(false);
      setLoading(false);
    }
  };

  const updateScene = async (sceneId, updates) => {
    const updatedScenes = scenes.map(s => 
      s.id === sceneId ? { ...s, ...updates } : s
    );
    setScenes(updatedScenes);
    
    try {
      await axios.put(`${API}/video/projects/${projectId}`, {
        scenes: updatedScenes
      });
    } catch (error) {
      console.error('Error updating scene:', error);
    }
  };

  const generateVoiceover = async (sceneId, text, voice, speed) => {
    try {
      toast.info('Generating voiceover...');
      const response = await axios.post(`${API}/video/voiceover`, {
        text,
        voice,
        speed
      });
      
      if (response.data.success) {
        updateScene(sceneId, {
          voiceover_url: `data:audio/mp3;base64,${response.data.audio_data}`,
          voiceover_generated: true
        });
        toast.success('Voiceover generated!');
      }
    } catch (error) {
      console.error('Error generating voiceover:', error);
      toast.error('Failed to generate voiceover');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto" />
          <p className="text-white text-lg">Loading project...</p>
          {analyzing && (
            <p className="text-muted-foreground text-sm">Analyzing prompt and generating scenes...</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-white" data-testid="studio-page">
      <div className="border-b border-border bg-[#121212]">
        <div className="max-w-[1920px] mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold" data-testid="project-title">{project?.title}</h1>
            <p className="text-sm text-muted-foreground">{scenes.length} scenes</p>
          </div>
          <div className="flex items-center gap-3">
            <Button
              data-testid="preview-button"
              variant="outline"
              size="sm"
              className="border-border hover:border-primary/50"
            >
              <Play className="w-4 h-4 mr-2" />
              Preview
            </Button>
            <Button
              data-testid="export-button"
              size="sm"
              className="bg-primary hover:bg-primary/90"
            >
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 h-[calc(100vh-5rem)]">
        <div className="lg:col-span-3 space-y-4 overflow-y-auto">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-[#121212]" data-testid="studio-tabs">
              <TabsTrigger value="scenes" data-testid="scenes-tab">Scenes</TabsTrigger>
              <TabsTrigger value="customize" data-testid="customize-tab">Customize</TabsTrigger>
            </TabsList>
            
            <TabsContent value="scenes" className="mt-4">
              <SceneList
                scenes={scenes}
                onUpdateScene={updateScene}
                onGenerateVoiceover={generateVoiceover}
                projectSettings={project?.settings}
              />
            </TabsContent>
            
            <TabsContent value="customize" className="mt-4">
              <CustomizationPanel
                settings={project?.settings}
                onUpdateSettings={(updates) => {
                  setProject(prev => ({
                    ...prev,
                    settings: { ...prev.settings, ...updates }
                  }));
                }}
              />
            </TabsContent>
          </Tabs>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="glass-card p-6 rounded-xl" data-testid="video-preview-section">
            <div className="video-preview rounded-lg flex items-center justify-center text-muted-foreground">
              <div className="text-center space-y-2">
                <Play className="w-16 h-16 mx-auto opacity-50" />
                <p>Video preview will appear here</p>
                <p className="text-sm">Generate voiceovers and add footage to preview</p>
              </div>
            </div>
          </div>

          <Timeline scenes={scenes} />
        </div>

        <div className="lg:col-span-3 glass-card p-6 rounded-xl overflow-y-auto" data-testid="scene-details-panel">
          <h3 className="text-lg font-semibold mb-4">Scene Details</h3>
          {scenes.length > 0 ? (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Select a scene from the left panel to view and edit details
              </p>
              <div className="space-y-2">
                <div className="text-sm">
                  <span className="text-muted-foreground">Total Duration:</span>
                  <span className="ml-2 font-mono">{scenes.reduce((sum, s) => sum + s.duration, 0).toFixed(1)}s</span>
                </div>
                <div className="text-sm">
                  <span className="text-muted-foreground">Voice:</span>
                  <span className="ml-2">{project?.settings?.voice || 'Nova'}</span>
                </div>
                <div className="text-sm">
                  <span className="text-muted-foreground">Aspect Ratio:</span>
                  <span className="ml-2">{project?.settings?.aspect_ratio || '16:9'}</span>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No scenes yet</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudioPage;