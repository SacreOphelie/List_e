'use client';

import { useEffect } from 'react';
import markerSDK from '@marker.io/browser';

export default function MarkerIO() {
  useEffect(() => {
    let widget: Awaited<ReturnType<typeof markerSDK.loadWidget>> | undefined;

    markerSDK
      .loadWidget({ project: process.env.NEXT_PUBLIC_MARKER_PROJECT_ID! })
      .then((w) => (widget = w));

    return () => widget?.unload();
  }, []);

  return null;
}