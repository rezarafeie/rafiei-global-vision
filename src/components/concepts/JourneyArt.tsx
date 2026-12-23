import type { FamilyId } from '@/data/catalog';
import RafieiMark from './RafieiMark';

/** One line drawing per product family, in the same heavy stroke as the group's mark. */
const SCENES: Record<FamilyId, { lines: string[]; fill: string }> = {
  learn: {
    fill: 'M200 58a58 58 0 0 1 32 106v22h-64v-22a58 58 0 0 1 32-106Z',
    lines: ['M200 334V230C168 206 118 200 62 204V312C118 308 168 314 200 334', 'M200 334C232 314 282 308 338 312V204C282 200 232 206 200 230', 'M180 210H220'],
  },
  create: {
    fill: 'M168 176 250 226 168 276Z',
    lines: ['M92 128H308A32 32 0 0 1 340 160V292A32 32 0 0 1 308 324H92A32 32 0 0 1 60 292V160A32 32 0 0 1 92 128Z', 'M112 128 146 76', 'M200 128 234 76', 'M288 128 322 76'],
  },
  business: {
    fill: 'M168 338V262A32 32 0 0 1 232 262V338Z',
    lines: ['M84 206V338H316V206', 'M92 82H308L346 162A36 36 0 0 1 273 166 36 36 0 0 1 200 166 36 36 0 0 1 127 166 36 36 0 0 1 54 162Z'],
  },
  connect: {
    fill: 'M200 52a148 148 0 0 1 0 296a148 148 0 0 1 0-296Z',
    lines: ['M200 52a148 148 0 0 1 0 296a148 148 0 0 1 0-296Z', 'M200 52C140 92 118 144 118 200C118 256 140 308 200 348', 'M200 52C260 92 282 144 282 200C282 256 260 308 200 348', 'M54 200H346'],
  },
  life: {
    fill: 'M206 118C206 74 238 50 280 50C280 94 250 118 206 118Z',
    lines: ['M200 146C160 116 82 132 82 222C82 292 132 350 170 350C186 350 188 342 200 342C212 342 214 350 230 350C268 350 318 292 318 222C318 132 240 116 200 146Z', 'M118 236H164L184 200 212 272 232 236H282'],
  },
};

export const JOURNEY_ORDER: FamilyId[] = ['learn', 'create', 'business', 'connect', 'life'];

export const SceneArt = ({ family }: { family: FamilyId }) => (
  <svg viewBox="0 0 400 400" fill="none" aria-hidden="true">
    <path className="jr-fill" d={SCENES[family].fill} />
    {SCENES[family].lines.map((line) => (
      <path key={line} className="jr-line" d={line} pathLength={1} />
    ))}
  </svg>
);

/** The opening picture: one road from the group's mark through every chapter. */
export const RoadArt = ({ labels }: { labels: Record<FamilyId, string> }) => (
  <div className="jr-road" dir="ltr">
    <svg viewBox="0 0 1440 460" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <path
        pathLength={1}
        d="M1480 60C1300 60 1290 270 1150 270C1010 270 1010 90 870 90C730 90 730 270 590 270C450 270 450 90 310 90C170 90 170 270 40 270"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
    <RafieiMark className="jr-road-mark" />
    {JOURNEY_ORDER.map((family) => (
      <a key={family} href={`#${family}`} className="jr-stop" data-family={family}>
        <span>
          <SceneArt family={family} />
        </span>
        <b>{labels[family]}</b>
      </a>
    ))}
  </div>
);
