'use client';

import dynamic from 'next/dynamic';

const HeroScene = dynamic(() => import('./HeroScene'), {
  ssr: false,
  loading: () => <div className="scene-fallback" />,
});

export default function HeroSceneLoader() {
  return <HeroScene />;
}
