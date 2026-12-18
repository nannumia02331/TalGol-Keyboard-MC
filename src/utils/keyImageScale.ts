import React from 'react';
import { KeyImageScaleType } from '../types/keyboard';

export const KEY_IMAGE_SCALE_OPTIONS: Array<{
  id: KeyImageScaleType;
  label: string;
  desc: string;
}> = [
  { id: 'full_cover', label: 'Full Cover', desc: 'কী-এর পুরো জায়গা জুড়ে থাকবে' },
  { id: 'fit_xy', label: 'Fit XY', desc: 'পুরো কী-তে স্ট্রেচ করে ফিট' },
  { id: 'fit_center', label: 'Fit Center', desc: 'অনুপাত ঠিক রেখে মাঝে ফিট' },
  { id: 'fit_start', label: 'Fit Start', desc: 'উপরে-বামে অনুপাতসহ ফিট' },
  { id: 'fit_end', label: 'Fit End', desc: 'নিচে-ডানে অনুপাতসহ ফিট' },
  { id: 'center', label: 'Center', desc: 'মূল সাইজে ঠিক মাঝে' },
  { id: 'center_crop', label: 'Center Crop', desc: 'পুরো কী পূর্ণ করে মাঝ থেকে ক্রপ' },
  { id: 'center_inside', label: 'Center Inside', desc: 'ভিতরে মানানসইভাবে ছোট করে ফিট' },
];

export function getKeyImageObjectStyle(scale?: KeyImageScaleType): React.CSSProperties {
  switch (scale) {
    case 'full_cover':
      return { width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center center' };
    case 'fit_xy':
      return { objectFit: 'fill', objectPosition: 'center center' };
    case 'fit_center':
      return { objectFit: 'contain', objectPosition: 'center center' };
    case 'fit_start':
      return { objectFit: 'contain', objectPosition: 'left top' };
    case 'fit_end':
      return { objectFit: 'contain', objectPosition: 'right bottom' };
    case 'center':
      return { objectFit: 'none', objectPosition: 'center center' };
    case 'center_inside':
      return { objectFit: 'scale-down', objectPosition: 'center center' };
    case 'center_crop':
    default:
      return { objectFit: 'cover', objectPosition: 'center center' };
  }
}
