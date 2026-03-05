import React from 'react';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Card } from '@/components/ui/card';

const CustomizationPanel = ({ settings, onUpdateSettings }) => {
  const voices = [
    { id: 'alloy', name: 'Alloy' },
    { id: 'echo', name: 'Echo' },
    { id: 'fable', name: 'Fable' },
    { id: 'nova', name: 'Nova' },
    { id: 'onyx', name: 'Onyx' },
    { id: 'shimmer', name: 'Shimmer' },
  ];

  const aspectRatios = [
    { id: '16:9', name: 'YouTube (16:9)' },
    { id: '9:16', name: 'Shorts/Reels (9:16)' },
    { id: '1:1', name: 'Square (1:1)' },
  ];

  const transitions = [
    { id: 'fade', name: 'Fade' },
    { id: 'dissolve', name: 'Dissolve' },
    { id: 'slide', name: 'Slide' },
    { id: 'zoom', name: 'Zoom' },
  ];

  return (
    <div className="space-y-6" data-testid="customization-panel">
      <Card className="glass-card p-4">
        <h3 className="text-sm font-semibold mb-4">Voice Settings</h3>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label className="text-xs uppercase tracking-wider text-muted-foreground">Voice</Label>
            <Select
              value={settings?.voice || 'nova'}
              onValueChange={(value) => onUpdateSettings({ voice: value })}
            >
              <SelectTrigger data-testid="voice-select" className="bg-black/50 border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {voices.map(voice => (
                  <SelectItem key={voice.id} value={voice.id}>{voice.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-xs uppercase tracking-wider text-muted-foreground">
              Speed: {settings?.voice_speed || 1.0}x
            </Label>
            <Slider
              data-testid="voice-speed-slider"
              value={[settings?.voice_speed || 1.0]}
              onValueChange={([value]) => onUpdateSettings({ voice_speed: value })}
              min={0.5}
              max={2.0}
              step={0.1}
              className="w-full"
            />
          </div>
        </div>
      </Card>

      <Card className="glass-card p-4">
        <h3 className="text-sm font-semibold mb-4">Video Settings</h3>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label className="text-xs uppercase tracking-wider text-muted-foreground">Aspect Ratio</Label>
            <Select
              value={settings?.aspect_ratio || '16:9'}
              onValueChange={(value) => onUpdateSettings({ aspect_ratio: value })}
            >
              <SelectTrigger data-testid="aspect-ratio-select" className="bg-black/50 border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {aspectRatios.map(ratio => (
                  <SelectItem key={ratio.id} value={ratio.id}>{ratio.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-xs uppercase tracking-wider text-muted-foreground">Transition Type</Label>
            <Select
              value={settings?.transition_type || 'fade'}
              onValueChange={(value) => onUpdateSettings({ transition_type: value })}
            >
              <SelectTrigger data-testid="transition-select" className="bg-black/50 border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {transitions.map(transition => (
                  <SelectItem key={transition.id} value={transition.id}>{transition.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      <Card className="glass-card p-4">
        <h3 className="text-sm font-semibold mb-4">Subtitle Settings</h3>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label className="text-xs uppercase tracking-wider text-muted-foreground">
              Font Size: {settings?.subtitle_font_size || 24}px
            </Label>
            <Slider
              data-testid="subtitle-size-slider"
              value={[settings?.subtitle_font_size || 24]}
              onValueChange={([value]) => onUpdateSettings({ subtitle_font_size: value })}
              min={16}
              max={48}
              step={2}
              className="w-full"
            />
          </div>
        </div>
      </Card>
    </div>
  );
};

export default CustomizationPanel;