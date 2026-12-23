import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/**
 * One flat pictogram per product on a 64 unit grid.
 * Main shapes use the current text colour; `D` shapes use the family's detail colour.
 */
const D = 'hsl(var(--family-detail))';

const GLYPHS: Record<string, ReactNode> = {
  editorgpt: (
    <>
      <rect x="8" y="12" width="48" height="26" rx="5" />
      <path d="M27 18.5v13l11-6.5z" fill={D} />
      <rect x="8" y="44" width="14" height="8" rx="3" />
      <rect x="25" y="44" width="20" height="8" rx="3" fill={D} />
      <rect x="48" y="44" width="8" height="8" rx="3" />
    </>
  ),
  directgpt: (
    <>
      <path d="M8 16a6 6 0 0 1 6-6h26a6 6 0 0 1 6 6v12a6 6 0 0 1-6 6H20l-8 7v-7.3A6 6 0 0 1 8 28z" />
      <path d="M24 38h18a8 8 0 0 0 8-8v-6a6 6 0 0 1 6 6v14a6 6 0 0 1-4 5.7V57l-8-7H30a6 6 0 0 1-6-6z" fill={D} />
    </>
  ),
  'rafiei-builder': (
    <>
      <rect x="8" y="34" width="22" height="20" rx="3" />
      <rect x="34" y="34" width="22" height="20" rx="3" fill={D} />
      <rect x="21" y="10" width="22" height="20" rx="3" />
    </>
  ),
  'rafiei-studio': (
    <>
      <rect x="8" y="10" width="48" height="44" rx="5" />
      <circle cx="43" cy="23" r="6" fill={D} />
      <path d="M14 48l13-19 9 12 5-6 9 13z" fill={D} />
    </>
  ),
  synapse: (
    <>
      <path d="M17 17l30 8-18 24z" fill="none" stroke="currentColor" strokeWidth="5" strokeLinejoin="round" />
      <circle cx="17" cy="17" r="9" />
      <circle cx="48" cy="25" r="8" fill={D} />
      <circle cx="29" cy="49" r="8" />
    </>
  ),
  'rafiei-store': (
    <>
      <path d="M10 10h44l4 14H6z" />
      <path d="M10 28h44v26H10z" />
      <path d="M26 54V41a6 6 0 0 1 12 0v13z" fill={D} />
    </>
  ),
  'rafiei-dropship': (
    <>
      <path d="M32 7l23 11-23 11L9 18z" fill={D} />
      <path d="M8 23l22 10.5V57L8 46.5z" />
      <path d="M56 23L34 33.5V57l22-10.5z" />
    </>
  ),
  'rafiei-payment': (
    <>
      <rect x="6" y="14" width="52" height="36" rx="6" />
      <rect x="6" y="22" width="52" height="8" fill={D} />
      <rect x="13" y="38" width="14" height="5" rx="2.5" fill={D} />
    </>
  ),
  'rafiei-exchange': (
    <>
      <path d="M8 16h30V7l18 15-18 15v-9H8z" />
      <path d="M56 40H26v-7L8 46l18 13v-7h30z" fill={D} />
    </>
  ),
  agency: (
    <>
      <path d="M10 26h14L50 11v42L24 40H10z" />
      <path d="M14 43h10l4 13H18z" fill={D} />
      <path d="M53 25a8 8 0 0 1 0 14z" fill={D} />
    </>
  ),
  'calls-analyzer': (
    <>
      <rect x="7" y="26" width="7" height="12" rx="3.5" />
      <rect x="18" y="16" width="7" height="32" rx="3.5" />
      <rect x="29" y="8" width="7" height="48" rx="3.5" fill={D} />
      <rect x="40" y="19" width="7" height="26" rx="3.5" />
      <rect x="51" y="27" width="7" height="10" rx="3.5" />
    </>
  ),
  academy: (
    <>
      <path d="M32 10l28 13-28 13L4 23z" />
      <path d="M15 33l17 8 17-8v12c-4 5-10 8-17 8s-13-3-17-8z" fill={D} />
    </>
  ),
  'assessment-center': (
    <>
      <path d="M32 6l24 18-9 30H17L8 24z" />
      <path d="M32 17l13 9-6 17-18 3-5-18z" fill={D} />
    </>
  ),
  weavelearn: (
    <>
      <circle cx="32" cy="32" r="25" />
      <path d="M17 34c4-11 8-11 11-2s7 9 10 0 6-8 9-2" fill="none" stroke={D} strokeWidth="6" strokeLinecap="round" />
    </>
  ),
  'rafiei-mag': (
    <>
      <rect x="11" y="7" width="42" height="50" rx="4" />
      <rect x="18" y="14" width="28" height="17" fill={D} />
      <rect x="18" y="37" width="28" height="5" fill={D} />
      <rect x="18" y="46" width="17" height="5" fill={D} />
    </>
  ),
  eatfit: (
    <>
      <path d="M6 32h52a26 26 0 0 1-52 0z" />
      <path d="M31 28c-1-12 7-20 20-20 1 12-7 20-20 20z" fill={D} />
      <circle cx="19" cy="21" r="7" />
    </>
  ),
  aura: (
    <>
      <path d="M13 22h4v-8h4v8h4v22h-4v8h-4v-8h-4z" transform="translate(-4 2)" />
      <path d="M26 16h4V8h4v8h4v20h-4v8h-4v-8h-4z" fill={D} />
      <path d="M43 26h4v-8h4v8h4v18h-4v10h-4V44h-4z" />
    </>
  ),
  zenmind: (
    <>
      <circle cx="32" cy="17" r="10" fill={D} />
      <path d="M32 31c12 0 14 9 24 14-3 9-13 12-24 12S11 54 8 45c10-5 12-14 24-14z" />
    </>
  ),
  'rafiei-one': (
    <>
      <circle cx="19" cy="19" r="11" />
      <rect x="34" y="8" width="22" height="22" rx="4" />
      <rect x="8" y="34" width="22" height="22" rx="4" />
      <circle cx="45" cy="45" r="11" fill={D} />
    </>
  ),
  'rafiei-messenger': (
    <>
      <path d="M32 9c15 0 26 9 26 21S47 51 32 51c-3 0-6 0-9-1l-12 7 2-12C8 41 6 36 6 30 6 18 17 9 32 9z" />
      <circle cx="21" cy="30" r="4" fill={D} />
      <circle cx="32" cy="30" r="4" fill={D} />
      <circle cx="43" cy="30" r="4" fill={D} />
    </>
  ),
  'telegram-automation': (
    <>
      <path d="M5 31L59 9 48 55 31 44z" />
      <path d="M22 38l25-19-16 25-7 11z" fill={D} />
    </>
  ),
  'boundless-network': (
    <>
      <circle cx="32" cy="32" r="25" />
      <ellipse cx="32" cy="32" rx="11" ry="25" fill="none" stroke={D} strokeWidth="5" />
      <path d="M8 32h48" stroke={D} strokeWidth="5" />
    </>
  ),
  bettermx: (
    <>
      <path d="M6 18a5 5 0 0 1 5-5h42a5 5 0 0 1 5 5v28a5 5 0 0 1-5 5H11a5 5 0 0 1-5-5z" />
      <path d="M9 17l23 18 23-18" fill="none" stroke={D} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  'rafiei-cloud': (
    <>
      <path d="M18 50a13 13 0 0 1-1-26 17 17 0 0 1 32-2 14 14 0 0 1-2 28z" />
      <path d="M32 27l9 10h-6v8h-6v-8h-6z" fill={D} />
    </>
  ),
};

const ProductGlyph = ({ id, className }: { id: string; className?: string }) => (
  <svg viewBox="0 0 64 64" fill="currentColor" aria-hidden="true" className={cn('h-8 w-8', className)}>
    {GLYPHS[id] ?? <circle cx="32" cy="32" r="22" />}
  </svg>
);

export default ProductGlyph;
