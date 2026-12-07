import React from "react";
import { Composition } from "remotion";
import { AlanMageeShort, ALAN_MAGEE_FRAMES } from "./videos/alan-magee/Bridge";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="AlanMageeShort" component={AlanMageeShort} durationInFrames={ALAN_MAGEE_FRAMES} fps={30} width={1080} height={1920} />
  </>
);
