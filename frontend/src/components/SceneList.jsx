import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Mic, Film, Check, Loader2, Image as ImageIcon } from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const SceneList = ({ scenes, onUpdateScene, onGenerateVoiceover, projectSettings }) => {
  const [loadingFootage, setLoadingFootage] = useState({});
  const [generatingVoice, setGeneratingVoice] = useState({});

  const searchFootage = async (scene) => {
    setLoadingFootage(prev => ({ ...prev, [scene.id]: true }));
    try {
      const response = await axios.post(`${API}/video/footage/search`, {
        query: scene.search_query || scene.description,
        type: 'photos',
        per_page: 5,
        orientation: 'landscape'
      });

      if (response.data && response.data.photos && response.data.photos.length > 0) {
        const photo = response.data.photos[0];
        onUpdateScene(scene.id, {
          footage_url: photo.src.large,
          footage_type: 'pexels'
        });
        toast.success('Footage added!');
      } else {
        toast.error('No footage found. Try different search terms.');
      }
    } catch (error) {
      console.error('Error searching footage:', error);
      toast.error('Failed to search footage');
    } finally {
      setLoadingFootage(prev => ({ ...prev, [scene.id]: false }));
    }
  };

  const handleGenerateVoice = async (scene) => {
    setGeneratingVoice(prev => ({ ...prev, [scene.id]: true }));
    try {
      await onGenerateVoiceover(
        scene.id,
        scene.script_text,
        projectSettings?.voice || 'nova',
        projectSettings?.voice_speed || 1.0
      );
    } finally {
      setGeneratingVoice(prev => ({ ...prev, [scene.id]: false }));
    }
  };

  return (
    <div className="space-y-4" data-testid="scene-list">
      {scenes.map((scene, index) => (
        <Card key={scene.id} className="scene-card p-4" data-testid={`scene-card-${index}`}>
          <div className="space-y-3">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono text-muted-foreground">Scene {scene.scene_number}</span>
                  <span className="text-xs text-muted-foreground">•</span>
                  <span className="text-xs font-mono text-muted-foreground">{scene.duration}s</span>
                </div>
                <p className="text-sm">{scene.script_text}</p>
              </div>
            </div>

            {scene.footage_url && (
              <div className="w-full h-32 rounded-md overflow-hidden bg-black/20">
                <img
                  src={scene.footage_url}
                  alt="Scene footage"
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="flex items-center gap-2">
              <Button
                data-testid={`add-footage-button-${index}`}
                size="sm"
                variant="outline"
                onClick={() => searchFootage(scene)}
                disabled={loadingFootage[scene.id]}
                className="flex-1 border-border hover:border-primary/50"
              >
                {loadingFootage[scene.id] ? (
                  <Loader2 className="w-3 h-3 mr-1 animate-spin" />
                ) : scene.footage_url ? (
                  <Check className="w-3 h-3 mr-1" />
                ) : (
                  <Film className="w-3 h-3 mr-1" />
                )}
                {scene.footage_url ? 'Footage Added' : 'Add Footage'}
              </Button>

              <Button
                data-testid={`generate-voice-button-${index}`}
                size="sm"
                variant="outline"
                onClick={() => handleGenerateVoice(scene)}
                disabled={generatingVoice[scene.id] || scene.voiceover_generated}
                className="flex-1 border-border hover:border-primary/50"
              >
                {generatingVoice[scene.id] ? (
                  <Loader2 className="w-3 h-3 mr-1 animate-spin" />
                ) : scene.voiceover_generated ? (
                  <Check className="w-3 h-3 mr-1" />
                ) : (
                  <Mic className="w-3 h-3 mr-1" />
                )}
                {scene.voiceover_generated ? 'Voice Added' : 'Add Voice'}
              </Button>
            </div>

            {scene.voiceover_generated && scene.voiceover_url && (
              <audio controls className="w-full h-8">
                <source src={scene.voiceover_url} type="audio/mp3" />
              </audio>
            )}
          </div>
        </Card>
      ))}
    </div>
  );
};

export default SceneList;