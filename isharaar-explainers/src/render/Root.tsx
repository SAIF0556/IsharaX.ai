import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { Explainer, type ExplainerProps } from './Explainer.tsx';
import { FPS, H, W } from './theme.ts';

function Root() {
  return (
    <Composition
      id="Explainer"
      component={Explainer}
      width={W}
      height={H}
      fps={FPS}
      durationInFrames={FPS * 5}
      defaultProps={{} as ExplainerProps}
      calculateMetadata={({ props }) => ({
        durationInFrames: Math.max(1, Math.round((props.times.at(-1)!.endMs / 1000) * FPS)),
      })}
    />
  );
}

registerRoot(Root);
