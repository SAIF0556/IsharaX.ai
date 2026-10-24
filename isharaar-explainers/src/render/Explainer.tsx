import React from 'react';
import { AbsoluteFill, Sequence } from 'remotion';
import type { TimedScene } from '../timeline.ts';
import type { ResolvedScene, ResolvedStoryboard } from '../verify/storyboard.ts';
import { ChemEquation } from './scenes/ChemEquation.tsx';
import { PhysicsLaw } from './scenes/PhysicsLaw.tsx';
import { ProcessLoop } from './scenes/ProcessLoop.tsx';
import { Pythagoras } from './scenes/Pythagoras.tsx';
import { CAPTION_H, FPS, colors, font } from './theme.ts';

// A type alias, not an interface: Remotion requires props assignable to Record<string, unknown>.
export type ExplainerProps = {
  storyboard: ResolvedStoryboard;
  times: TimedScene[];
};

function SceneBody({ scene }: { scene: ResolvedScene }) {
  switch (scene.kind) {
    case 'pythagoras':
      return <Pythagoras {...scene} />;
    case 'chemEquation':
      return <ChemEquation {...scene} />;
    case 'physicsLaw':
      return <PhysicsLaw {...scene} />;
    case 'processLoop':
      return <ProcessLoop {...scene} />;
  }
}

/** Calm by design (PRD section 10): one task per screen, nothing moving at the edges, caption fixed at the bottom. */
export function Explainer({ storyboard, times }: ExplainerProps) {
  const ms = (t: number) => Math.round((t / 1000) * FPS);
  return (
    <AbsoluteFill style={{ background: colors.bg }}>
      {storyboard.scenes.map((scene, i) => {
        const t = times[i]!;
        return (
          <Sequence key={i} from={ms(t.startMs)} durationInFrames={ms(t.endMs) - ms(t.startMs)}>
            <AbsoluteFill>
              <div style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: CAPTION_H }}>
                <SceneBody scene={scene} />
              </div>
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  bottom: 0,
                  height: CAPTION_H,
                  padding: '0 28px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  background: colors.ink,
                  color: '#fff',
                  fontFamily: font,
                  fontSize: 27,
                  fontWeight: 600,
                  lineHeight: 1.25,
                }}
              >
                {scene.caption}
              </div>
            </AbsoluteFill>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
}
