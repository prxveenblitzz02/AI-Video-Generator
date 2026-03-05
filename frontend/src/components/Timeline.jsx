import React from 'react';
import { Card } from '@/components/ui/card';
import { Clock } from 'lucide-react';

const Timeline = ({ scenes }) => {
  const totalDuration = scenes.reduce((sum, s) => sum + s.duration, 0);

  return (
    <Card className="glass-card p-4" data-testid="timeline">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm font-medium">Timeline</span>
        </div>
        <span className="text-xs font-mono text-muted-foreground">
          {totalDuration.toFixed(1)}s total
        </span>
      </div>

      <div className="timeline-track rounded-md h-16 relative overflow-x-auto">
        <div className="flex h-full gap-1 p-1">
          {scenes.map((scene, index) => {
            const widthPercent = (scene.duration / totalDuration) * 100;
            return (
              <div
                key={scene.id}
                data-testid={`timeline-clip-${index}`}
                className="timeline-clip flex-shrink-0 rounded-sm px-2 flex flex-col justify-center"
                style={{ width: `${widthPercent}%`, minWidth: '60px' }}
              >
                <div className="text-[10px] font-mono text-white/80 truncate">
                  Scene {scene.scene_number}
                </div>
                <div className="text-[9px] text-white/50 font-mono">
                  {scene.duration}s
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
        <div className="text-center">
          <div className="text-muted-foreground">Scenes</div>
          <div className="font-mono font-medium">{scenes.length}</div>
        </div>
        <div className="text-center">
          <div className="text-muted-foreground">With Voice</div>
          <div className="font-mono font-medium">
            {scenes.filter(s => s.voiceover_generated).length}
          </div>
        </div>
        <div className="text-center">
          <div className="text-muted-foreground">With Footage</div>
          <div className="font-mono font-medium">
            {scenes.filter(s => s.footage_url).length}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default Timeline;