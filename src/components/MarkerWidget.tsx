'use client';

import { useEffect } from 'react';
import markerSDK from '@marker.io/browser';

export default function MarkerWidget() {
  useEffect(() => {
    let widget: Awaited<ReturnType<typeof markerSDK.loadWidget>> | undefined;

    markerSDK
      .loadWidget({ project: '6b1964ee0c15a5c272052638' })
      .then((w) => (widget = w));

    return () => widget?.unload();
  }, []);

  return null;
}