'use client';

import { useEffect } from 'react';
import { fbqTrack } from '@/lib/fbq';

export default function PixelTracker() {
  useEffect(() => {
    fbqTrack('ViewContent', {
      content_ids: ['reels-class'],
      content_name: '따라만 하면 매출로 연결되는 릴스 만들기',
      content_type: 'product',
      content_category: 'course',
      value: 209000,
      currency: 'KRW',
    });
  }, []);

  return null;
}
