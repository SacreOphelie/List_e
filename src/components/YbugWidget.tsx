'use client';

import { YbugProvider as Provider } from 'ybug-react';

export default function YbugProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Provider ybugId="hph54gs2dcfv12tt4zp6">
      {children}
    </Provider>
  );
}