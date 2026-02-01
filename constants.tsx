
import React from 'react';
import { ShieldCheck, Zap, AlertTriangle, Users } from 'lucide-react';

export const THEME = {
  primary: '#06b6d4', // Neon Cyan
  danger: '#ef4444',  // Glitchy Red
  accent: '#8b5cf6',  // Electric Purple
  bg: '#000000',
};

export const DASHBOARD_STATS = [
  { label: 'Threats Blocked Today', value: '1,429', trend: '+12%', icon: 'Zap' },
  { label: 'Deepfakes Flagged', value: '842', trend: '+5%', icon: 'ShieldCheck' },
  { label: 'Accuracy Rating', value: '99.8%', trend: '+0.1%', icon: 'ShieldCheck' },
  { label: 'Community Verifiers', value: '12.4k', trend: '+240', icon: 'Users' },
];

export const MOCK_FEED: any[] = [
  {
    id: '1',
    author: 'BreakingGlobal',
    content: 'Unconfirmed reports suggest massive water discovery on Mars by private rover mission.',
    status: 'verified',
    time: '2m ago'
  },
  {
    id: '2',
    author: 'TechLeakerX',
    content: 'Leaked video shows upcoming flagship smartphone with transparent liquid battery technology.',
    status: 'warning',
    time: '15m ago'
  },
  {
    id: '3',
    author: 'FreeThinker99',
    content: 'URGENT: New law passed quietly banning all physical currency by next Friday!',
    status: 'fake',
    time: '45m ago'
  }
];
