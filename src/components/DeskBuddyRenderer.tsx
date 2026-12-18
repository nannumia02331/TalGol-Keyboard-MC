import React, { memo } from 'react';
import {
  DeskBuddyAccessory,
  DeskBuddyAction,
  DeskBuddyGlassesStyle,
  DeskBuddyId,
  DeskBuddyOutfit,
} from '../types/keyboard';

export interface DeskBuddyCatalogItem {
  id: Exclude<DeskBuddyId, 'none'>;
  name: string;
  bnTitle: string;
  bnDesc: string;
  badge: string;
  defaultPrimaryColor: string;
  defaultOutfitColor: string;
  defaultHasSunglasses?: boolean;
}

export const DESK_BUDDY_CATALOG: DeskBuddyCatalogItem[] = [
  {
    id: 'talgol_photo_boy',
    name: 'TalGol Photo Boy',
    bnTitle: 'TalGol ডেস্ক ফটো বয়',
    bnDesc: 'TalGol পেন কাপ, হাসিখুশি গাছ, 10:25 ঘড়ি ও রঙিন RGB কী-বোর্ডে লাইভ টাইপিং বয়',
    badge: 'Photo Boy',
    defaultPrimaryColor: '#38BDF8',
    defaultOutfitColor: '#7C3AED',
  },
  {
    id: 'talgol_3d_boy',
    name: 'TalGol Modern Boy',
    bnTitle: 'মডার্ন সানগ্লাস TalGol বয়',
    bnDesc: 'সানগ্লাস ও TalGol ডেস্কে 10:25 ঘড়ি ও RGB কী-বোর্ডে লাইভ টাইপিং বয়',
    badge: 'New Boy 2',
    defaultPrimaryColor: '#06B6D4',
    defaultOutfitColor: '#1E293B',
    defaultHasSunglasses: true,
  },
  {
    id: 'gamer_boy_rgb',
    name: 'RGB Gamer Boy',
    bnTitle: 'হ্যান্ডসাম গেমার বয় (3x RGB)',
    bnDesc: 'গেমিং চেয়ারে ৩ গুণ চওড়া RGB কী-বোর্ডে বাম ও ডান হাতে লাইভ টাইপিং বয়',
    badge: '3x RGB Boy',
    defaultPrimaryColor: '#38BDF8',
    defaultOutfitColor: '#1D4ED8',
  },
  {
    id: 'gamer_girl_rgb',
    name: 'RGB Gamer Girl',
    bnTitle: 'কিউট গেমার গার্ল (3x RGB)',
    bnDesc: 'গেমিং চেয়ারে ৩ গুণ চওড়া RGB কী-বোর্ডে বাম ও ডান হাতে লাইভ টাইপিং গার্ল',
    badge: '3x RGB Girl',
    defaultPrimaryColor: '#EC4899',
    defaultOutfitColor: '#BE185D',
  },
  {
    id: 'gamer_cat_rgb',
    name: 'RGB Gamer Cat',
    bnTitle: 'কিউট গেমার ক্যাট (3x RGB)',
    bnDesc: 'গেমিং চেয়ারে ৩ গুণ চওড়া RGB কী-বোর্ডে থাবা দিয়ে লাইভ টাইপিং ক্যাট',
    badge: '3x RGB Cat',
    defaultPrimaryColor: '#A855F7',
    defaultOutfitColor: '#4338CA',
  },
];

export const REALISTIC_BUDDY_IMAGE_MAP: Record<NormalizedBuddyKind, string> = {
  talgol_photo_boy: '/assets/images/buddy_talgol_boy.png',
  talgol_3d_boy: '/assets/images/buddy_new_boy_2.png',
  gamer_boy_rgb: '/assets/images/buddy_gamer_boy.png',
  gamer_girl_rgb: '/assets/images/buddy_gamer_girl.png',
  gamer_cat_rgb: '/assets/images/buddy_gamer_cat.png',
};

export interface DeskBuddyActivityMeta {
  id: DeskBuddyAction;
  bnLabel: string;
  emoji: string;
}

export const DESK_BUDDY_EXTRA_ACTIVITIES: DeskBuddyActivityMeta[] = [
  { id: 'magic', bnLabel: 'হাত দিয়ে ম্যাজিক দেখানো', emoji: '🪄' },
  { id: 'scatter_flowers', bnLabel: 'ফুল ছড়িয়ে দেওয়া', emoji: '🌸' },
  { id: 'water_plants', bnLabel: 'পানি ঢালা', emoji: '🚿' },
  { id: 'sing_song', bnLabel: 'গান গাওয়া', emoji: '🎶' },
  { id: 'cry', bnLabel: 'চোখে পানি নিয়ে কাঁদা', emoji: '😭' },
  { id: 'laugh', bnLabel: 'প্রাণ খুলে হাসা', emoji: '🤣' },
  { id: 'rainbow', bnLabel: 'রংধনু তৈরি করা', emoji: '🌈' },
  { id: 'confetti', bnLabel: 'চারদিকে রঙিন কাগজ ছড়ানো', emoji: '🎊' },
  { id: 'mouth_bubbles', bnLabel: 'মুখ দিয়ে বুদবুদ ছাড়া', emoji: '🫧' },
  { id: 'heart_hands', bnLabel: 'হাত দিয়ে হার্ট তৈরি করা', emoji: '🫶' },
  { id: 'butterflies', bnLabel: 'হাত থেকে প্রজাপতি উড়িয়ে দেওয়া', emoji: '🦋' },
  { id: 'sleep_snore', bnLabel: 'ঘুমিয়ে পড়বে, নাক ডাকবে', emoji: '😴' },
  { id: 'surprised', bnLabel: 'অবাক হয়ে তাকাবে', emoji: '😲' },
  { id: 'angry', bnLabel: 'রাগ করে মুখ লাল করা', emoji: '😡' },
  { id: 'shy', bnLabel: 'লজ্জা পেয়ে মুখ ঢাকবে', emoji: '🙈' },
  { id: 'yawn_sneeze', bnLabel: 'হাই তুলবে ও হাঁচি দেবে', emoji: '🤧' },
  { id: 'dance', bnLabel: 'নিজের জায়গায় দাঁড়িয়ে নাচবে', emoji: '🕺' },
  { id: 'clap', bnLabel: 'হাততালি দেবে', emoji: '👏' },
  { id: 'facepalm', bnLabel: 'নিজের কপালে হাত মারবে', emoji: '🤦' },
  { id: 'eye_roll', bnLabel: 'চোখ ঘুরিয়ে তাকাবে', emoji: '🙄' },
  { id: 'sing_mic', bnLabel: 'মাইক্রোফোন হাতে গান গাইবে', emoji: '🎤' },
  { id: 'play_guitar', bnLabel: 'গিটার বাজাবে', emoji: '🎸' },
  { id: 'play_drums', bnLabel: 'ড্রাম বাজাবে', emoji: '🥁' },
  { id: 'music_dance', bnLabel: 'গানের তালে নাচবে', emoji: '💃' },
  { id: 'whistle', bnLabel: 'শিস দেবে', emoji: '😗' },
  { id: 'dj_wave', bnLabel: 'DJ-এর মতো হাত নাড়াবে', emoji: '🎧' },
  { id: 'blow_bubbles', bnLabel: 'চারদিকে বুদবুদ ছড়াবে', emoji: '🫧' },
  { id: 'rain_dance', bnLabel: 'বৃষ্টিতে নাচবে', emoji: '🌧️' },
  { id: 'smell_flower', bnLabel: 'ফুলের ঘ্রাণ নেবে', emoji: '🌷' },
  { id: 'snowfall', bnLabel: 'চারদিকে তুষার পড়বে', emoji: '❄️' },
  { id: 'shed_leaves', bnLabel: 'গাছের পাতা ঝরাবে', emoji: '🍂' },
  { id: 'offer_rose', bnLabel: 'ব্যবহারকারীর দিকে গোলাপ এগিয়ে দেবে', emoji: '🌹' },
  { id: 'welcome_wave', bnLabel: 'হাত নেড়ে স্বাগত জানাবে', emoji: '👋' },
  { id: 'think', bnLabel: 'মাথায় হাত দিয়ে চিন্তা করবে', emoji: '🤔' },
  { id: 'read_book', bnLabel: 'হাতে বই নিয়ে পড়বে', emoji: '📖' },
  { id: 'camera_pose', bnLabel: 'ক্যামেরা দিয়ে ছবি তুলবে', emoji: '📸' },
  { id: 'gift_box', bnLabel: 'একটি গিফট বক্স খুলে চমক দেখাবে', emoji: '🎁' },
];

export type BuddyFunctionalReaction =
  | 'none'
  | 'enter'
  | 'space'
  | 'backspace'
  | 'shift'
  | 'numpad'
  | 'edit'
  | 'symbol';

export type BuddyIdleSubState = 'calm' | 'coffee' | 'music';

export interface DeskBuddyRendererProps {
  buddyId: DeskBuddyId;
  sizePx?: number;
  widthPx?: number;
  primaryColor?: string;
  outfit?: DeskBuddyOutfit;
  outfitColor?: string;
  hatEnabled?: boolean;
  hat?: DeskBuddyAccessory;
  hatColor?: string;
  glassesEnabled?: boolean;
  glassesStyle?: DeskBuddyGlassesStyle;
  glassesColor?: string;
  isTyping?: boolean;
  typingSpeedCps?: number;
  typingZone?: 'left' | 'center' | 'right';
  typingXPct?: number;
  idleSubState?: BuddyIdleSubState;
  functionalReaction?: BuddyFunctionalReaction;
  activeActivity?: DeskBuddyAction;
  animationSpeed?: number;
  className?: string;
}

export type NormalizedBuddyKind =
  | 'talgol_photo_boy'
  | 'talgol_3d_boy'
  | 'gamer_boy_rgb'
  | 'gamer_girl_rgb'
  | 'gamer_cat_rgb';

export function normalizeBuddyId(id: DeskBuddyId): NormalizedBuddyKind {
  if (id === 'talgol_3d_boy' || id === 'coder_girl') return 'talgol_3d_boy';
  if (id === 'gamer_boy_rgb' || id === 'rgb_gamer_boy' || id === 'gamer_boy') {
    return 'gamer_boy_rgb';
  }
  if (id === 'gamer_girl_rgb' || id === 'cute_girl_typer' || id === 'gamer_girl') {
    return 'gamer_girl_rgb';
  }
  if (
    id === 'gamer_cat_rgb' ||
    id === 'cute_cat_typer' ||
    id === 'bongo_cat' ||
    id === 'pixel_cat' ||
    id === 'white_kitten'
  ) {
    return 'gamer_cat_rgb';
  }
  return 'talgol_photo_boy';
}

export function isWideGamerBuddy(kind: NormalizedBuddyKind): boolean {
  return (
    kind === 'gamer_boy_rgb' ||
    kind === 'gamer_girl_rgb' ||
    kind === 'gamer_cat_rgb'
  );
}

export function resolveBuddyHandKinematics(
  typingZone: 'left' | 'center' | 'right',
  typingXPct: number | undefined,
  isTyping: boolean,
  isWideGamer: boolean
): {
  leftHandTyping: boolean;
  rightHandTyping: boolean;
  leftHandShiftX: number;
  rightHandShiftX: number;
  activeKeyLocalX: number;
  gazeShiftX: number;
} {
  const clampedPct =
    typeof typingXPct === 'number' && Number.isFinite(typingXPct)
      ? Math.max(4, Math.min(96, typingXPct))
      : typingZone === 'left'
      ? 22
      : typingZone === 'right'
      ? 78
      : 50;

  const effectiveZone: 'left' | 'center' | 'right' =
    typeof typingXPct === 'number'
      ? clampedPct < 45
        ? 'left'
        : clampedPct > 55
        ? 'right'
        : 'center'
      : typingZone;

  const leftHandTyping = isTyping && (effectiveZone === 'left' || effectiveZone === 'center');
  const rightHandTyping = isTyping && (effectiveZone === 'right' || effectiveZone === 'center');

  if (!isWideGamer) {
    return {
      leftHandTyping,
      rightHandTyping,
      leftHandShiftX: leftHandTyping && effectiveZone === 'left' ? -12 : 0,
      rightHandShiftX: rightHandTyping && effectiveZone === 'right' ? 12 : 0,
      activeKeyLocalX: effectiveZone === 'left' ? 22 : effectiveZone === 'right' ? 86 : 54,
      gazeShiftX: effectiveZone === 'left' ? -3.2 : effectiveZone === 'right' ? 3.2 : 0,
    };
  }

  // Wide 3x RGB keyboard spans x = -36 .. 162 (width = 198) in character coordinate space (center = 63)
  const kbStartX = -36;
  const kbWidth = 198;
  const targetX = kbStartX + 10 + (clampedPct / 100) * (kbWidth - 20);
  const restLeftX = 28;
  const restRightX = 98;

  return {
    leftHandTyping,
    rightHandTyping,
    leftHandShiftX: isTyping && effectiveZone === 'left' ? Math.max(-54, Math.min(20, targetX - restLeftX)) : 0,
    rightHandShiftX: isTyping && effectiveZone === 'right' ? Math.max(-20, Math.min(54, targetX - restRightX)) : 0,
    activeKeyLocalX: targetX,
    gazeShiftX: ((clampedPct - 50) / 50) * 4.5,
  };
}

export const DeskBuddyRenderer: React.FC<DeskBuddyRendererProps> = memo(({
  buddyId,
  sizePx = 56,
  widthPx,
  primaryColor = '#38BDF8',
  outfit = 'none',
  outfitColor = '#7C3AED',
  hatEnabled = false,
  hat = 'cap',
  hatColor = '#F59E0B',
  glassesEnabled = false,
  glassesStyle = 'cool_shades',
  glassesColor = '#0F172A',
  isTyping = false,
  typingSpeedCps = 3,
  typingZone = 'center',
  typingXPct,
  idleSubState = 'calm',
  functionalReaction = 'none',
  activeActivity = 'idle',
  animationSpeed = 1,
  className = '',
}) => {
  if (buddyId === 'none') return null;
  const kind = normalizeBuddyId(buddyId);
  const wideGamer = isWideGamerBuddy(kind);
  const speedScale = Math.max(0.45, Math.min(2.4, animationSpeed || 1));
  const tapSpeedMs = Math.max(
    110,
    Math.round((isTyping ? Math.max(150, 440 - typingSpeedCps * 28) : 900) / speedScale)
  );
  const {
    leftHandTyping,
    rightHandTyping,
    leftHandShiftX,
    rightHandShiftX,
    activeKeyLocalX,
    gazeShiftX,
  } = resolveBuddyHandKinematics(typingZone, typingXPct, isTyping, wideGamer);

  const isDancing =
    activeActivity === 'dance' ||
    activeActivity === 'music_dance' ||
    activeActivity === 'rain_dance' ||
    activeActivity === 'dj_wave';
  const isSleeping = activeActivity === 'sleep_snore' || activeActivity === 'tired_lie';
  const isAngry = activeActivity === 'angry';
  const isCrying = activeActivity === 'cry';
  const isLaughing = activeActivity === 'laugh';
  const isSurprised = activeActivity === 'surprised';
  const isShy = activeActivity === 'shy';
  const isMusicIdle = !isTyping && activeActivity === 'idle' && idleSubState === 'music';
  const isCoffeeIdle = !isTyping && activeActivity === 'idle' && idleSubState === 'coffee';

  const bodyAnimClass = isDancing
    ? 'animate-talgol-buddy-dance'
    : functionalReaction === 'enter' || functionalReaction === 'shift'
    ? 'animate-talgol-buddy-hop'
    : isSleeping
    ? 'animate-talgol-buddy-sleep'
    : isTyping
    ? 'animate-talgol-buddy-breathe'
    : '';

  const effectiveHat = hatEnabled && hat !== 'none' ? hat : 'none';
  // Note: buddy_new_boy_2.png already wears photorealistic sunglasses; only draw SVG glasses when user chooses reading/star or enables on other buddies
  const effectiveGlasses: DeskBuddyGlassesStyle | 'none' = glassesEnabled
    ? kind === 'talgol_3d_boy' && glassesStyle === 'cool_shades'
      ? 'none'
      : glassesStyle
    : 'none';

  const aspectW = wideGamer ? 240 : 186;
  const aspectH = 92;
  const baseWidth =
    typeof widthPx === 'number' && widthPx > 0
      ? Math.round(widthPx)
      : Math.round((sizePx * aspectW) / aspectH);
  const renderedWidth = wideGamer
    ? Math.max(Math.round(baseWidth * 1.38), Math.round((sizePx * aspectW) / aspectH))
    : baseWidth;

  const skinColor =
    kind === 'gamer_cat_rgb'
      ? '#FFF8F0'
      : kind === 'gamer_girl_rgb'
      ? '#FCE0D2'
      : kind === 'gamer_boy_rgb'
      ? '#F6CBB1'
      : kind === 'talgol_3d_boy'
      ? '#F7C9AA'
      : '#ECC1A1';

  const skinShade =
    kind === 'gamer_cat_rgb'
      ? '#F3DFC8'
      : kind === 'gamer_girl_rgb'
      ? '#EBB39A'
      : '#DBA37E';

  const portraitSrc = REALISTIC_BUDDY_IMAGE_MAP[kind];
  const portraitAlt = DESK_BUDDY_CATALOG.find((c) => c.id === kind)?.name ?? 'Desk Buddy';
  const clampedXPct =
    typeof typingXPct === 'number' && Number.isFinite(typingXPct)
      ? Math.max(8, Math.min(92, typingXPct))
      : typingZone === 'left'
      ? 24
      : typingZone === 'right'
      ? 76
      : 50;
  const leftHandPct = Math.max(24, Math.min(48, 36 + (leftHandShiftX / 54) * 12));
  const rightHandPct = Math.max(52, Math.min(76, 62 + (rightHandShiftX / 54) * 12));

  return (
    <div
      className={`relative inline-flex items-end justify-center select-none pointer-events-none ${className}`}
      style={
        {
          width: `${renderedWidth}px`,
          height: `${sizePx}px`,
          '--talgol-buddy-tap-ms': `${tapSpeedMs}ms`,
          '--talgol-buddy-speed': `${(1 / speedScale).toFixed(2)}s`,
        } as React.CSSProperties
      }
      aria-label={kind}
    >
      {/* Modern Realistic Cutout Portrait */}
      <div
        className={`relative w-full h-full flex items-end justify-center ${bodyAnimClass}`}
        style={{
          transform: isTyping
            ? `translate3d(${(gazeShiftX * 0.55).toFixed(1)}px, 0, 0) rotate(${(gazeShiftX * 0.35).toFixed(2)}deg)`
            : undefined,
          transition: 'transform 110ms ease-out',
        }}
      >
        <img
          src={portraitSrc}
          alt={portraitAlt}
          referrerPolicy="no-referrer"
          className={`w-full h-full ${
            kind === 'talgol_photo_boy' ? 'object-fill' : 'object-contain object-bottom'
          } select-none pointer-events-none drop-shadow-[0_4px_10px_rgba(2,6,23,0.42)]`}
          draggable={false}
        />

        {/* Position-Reactive RGB Keypress Glow Along Keyboard Track */}
        {isTyping && (
          <span
            className="absolute bottom-[8%] h-[16%] w-[18%] -translate-x-1/2 rounded-full blur-[4px] pointer-events-none transition-all duration-75"
            style={{
              left: `${clampedXPct}%`,
              background:
                kind === 'gamer_girl_rgb'
                  ? 'radial-gradient(circle, rgba(244,114,182,0.85), rgba(56,189,248,0))'
                  : kind === 'gamer_cat_rgb'
                  ? 'radial-gradient(circle, rgba(168,85,247,0.85), rgba(34,211,238,0))'
                  : 'radial-gradient(circle, rgba(34,211,238,0.88), rgba(168,85,247,0))',
            }}
          />
        )}

        {/* Left-Hand Key Press Ripple on Keyboard */}
        {leftHandTyping && (
          <span
            className="absolute bottom-[13%] w-[14%] h-[16%] -translate-x-1/2 rounded-full bg-cyan-300/75 blur-[3px] animate-talgol-buddy-hand-left pointer-events-none transition-all duration-75"
            style={{
              left: `${leftHandPct}%`,
              boxShadow: `0 0 11px ${primaryColor}`,
            }}
          />
        )}

        {/* Right-Hand Key Press Ripple on Keyboard */}
        {rightHandTyping && (
          <span
            className="absolute bottom-[13%] w-[14%] h-[16%] -translate-x-1/2 rounded-full bg-fuchsia-400/75 blur-[3px] animate-talgol-buddy-hand-right pointer-events-none transition-all duration-75"
            style={{
              left: `${rightHandPct}%`,
              boxShadow: '0 0 11px #E879F9',
            }}
          />
        )}
      </div>

      {/* Overlay Layer for Custom Hats, Glasses, Idle Props, Key Feedback & All 37 Extra Activities */}
      <svg
        viewBox={`0 0 ${aspectW} ${aspectH}`}
        className="absolute inset-0 w-full h-full overflow-visible"
        aria-hidden="true"
      >
        <g transform={`translate(${aspectW / 2 - 63}, 0)`}>
          {/* Custom Hats */}
          {effectiveHat !== 'none' && (
            <g transform="translate(0, -4)">
              {effectiveHat === 'cap' && (
                <g>
                  <path d="M46,21 Q48,8 63,8 Q78,8 80,21 Z" fill={hatColor} />
                  <path d="M45,20 Q64,17 85,22 Q68,24 45,20 Z" fill="#0F172A" opacity="0.82" />
                </g>
              )}
              {effectiveHat === 'crown' && (
                <polygon
                  points="51,16 53,6 59,12 63,4 67,12 73,6 75,16"
                  fill={hatColor}
                  stroke="#FEF08A"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
              )}
              {effectiveHat === 'wizard_hat' && (
                <g>
                  <ellipse cx="63" cy="17" rx="18" ry="3.5" fill={hatColor} />
                  <polygon points="52,17 63,1 74,17" fill={hatColor} />
                  <text x="63" y="13" textAnchor="middle" fontSize="5" fill="#FEF08A">★</text>
                </g>
              )}
              {effectiveHat === 'santa_hat' && (
                <g>
                  <path d="M48,18 Q60,3 77,13 L75,18 Z" fill={hatColor} />
                  <rect x="47" y="15.5" width="30" height="4.2" rx="2" fill="#FFFFFF" />
                  <circle cx="78" cy="13" r="3" fill="#FFFFFF" />
                </g>
              )}
              {effectiveHat === 'beret' && (
                <g>
                  <ellipse cx="61" cy="14" rx="15" ry="6" transform="rotate(-8 61 14)" fill={hatColor} />
                  <line x1="61" y1="8" x2="62" y2="5.5" stroke={hatColor} strokeWidth="1.8" strokeLinecap="round" />
                </g>
              )}
              {effectiveHat === 'bunny_ears' && (
                <g fill="#FFFFFF" stroke={hatColor} strokeWidth="1.4">
                  <ellipse cx="55" cy="7" rx="3.2" ry="9" transform="rotate(-8 55 7)" />
                  <ellipse cx="71" cy="7" rx="3.2" ry="9" transform="rotate(8 71 7)" />
                </g>
              )}
              {effectiveHat === 'halo' && (
                <ellipse cx="63" cy="6.5" rx="12" ry="2.8" fill="none" stroke={hatColor} strokeWidth="2.4" />
              )}
            </g>
          )}

          {/* Optional Glasses Overlay */}
          {effectiveGlasses !== 'none' && (
            <g transform="translate(0, -1)">
              {effectiveGlasses === 'cool_shades' && (
                <g>
                  <rect x="51" y="21.5" width="10.5" height="6.2" rx="2.2" fill={glassesColor} stroke="#E2E8F0" strokeWidth="0.7" />
                  <rect x="64.5" y="21.5" width="10.5" height="6.2" rx="2.2" fill={glassesColor} stroke="#E2E8F0" strokeWidth="0.7" />
                  <line x1="61.5" y1="23.5" x2="64.5" y2="23.5" stroke="#E2E8F0" strokeWidth="1.1" />
                </g>
              )}
              {effectiveGlasses === 'reading_glasses' && (
                <g fill="rgba(224,242,254,0.28)" stroke={glassesColor} strokeWidth="1.3">
                  <circle cx="56" cy="24.5" r="4.6" />
                  <circle cx="70" cy="24.5" r="4.6" />
                  <line x1="60.6" y1="24.5" x2="65.4" y2="24.5" />
                </g>
              )}
              {effectiveGlasses === 'star_glasses' && (
                <g fill={glassesColor} stroke="#FDE047" strokeWidth="0.9">
                  <polygon points="56,18 57.6,22.2 62,22.6 58.6,25.5 59.6,29.8 56,27.5 52.4,29.8 53.4,25.5 50,22.6 54.4,22.2" />
                  <polygon points="70,18 71.6,22.2 76,22.6 72.6,25.5 73.6,29.8 70,27.5 66.4,29.8 67.4,25.5 64,22.6 68.4,22.2" />
                </g>
              )}
            </g>
          )}

          {/* Headphones on Music Idle or DJ Wave */}
          {(isMusicIdle || activeActivity === 'dj_wave') && (
            <g transform="translate(0, -3)">
              <path d="M46,27 Q46,9 63,9 Q80,9 80,27" fill="none" stroke={primaryColor} strokeWidth="3" strokeLinecap="round" />
              <rect x="43.5" y="22" width="5" height="9.5" rx="2.4" fill="#0F172A" stroke={primaryColor} strokeWidth="1.1" />
              <rect x="77.5" y="22" width="5" height="9.5" rx="2.4" fill="#0F172A" stroke={primaryColor} strokeWidth="1.1" />
            </g>
          )}

          {/* Subtle Emotion Indicators over Realistic Portrait */}
          {isSleeping && (
            <text x="63" y="13" textAnchor="middle" fontSize="9.5">😴</text>
          )}
          {isAngry && (
            <text x="63" y="13" textAnchor="middle" fontSize="9.5">😡</text>
          )}
          {isSurprised && (
            <text x="63" y="13" textAnchor="middle" fontSize="9.5">😲</text>
          )}
          {isCrying && (
            <g fill="#38BDF8">
              <path d="M55.5,27 Q53.5,32 55.5,35 Q57.5,32 55.5,27 Z" className="animate-talgol-buddy-tear" />
              <path d="M70.5,27 Q68.5,32 70.5,35 Q72.5,32 70.5,27 Z" className="animate-talgol-buddy-tear" />
            </g>
          )}

          {/* 6. Idle States (Coffee Sip / Music Notes) */}
          {isCoffeeIdle && (
            <g transform="translate(88, 52)">
              <rect x="0" y="6" width="11" height="12" rx="2.5" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1" />
              <path d="M11,9 Q14.5,9 14.5,12 Q14.5,15 11,15" fill="none" stroke="#94A3B8" strokeWidth="1.4" />
              <rect x="1.5" y="7" width="8" height="2.2" rx="1" fill="#78350F" />
              <path d="M4,4 Q3,1 5,-2 M8,4 Q7,1 9,-2" fill="none" stroke="#CBD5E1" strokeWidth="1.2" strokeLinecap="round" className="animate-pulse" />
            </g>
          )}
          {isMusicIdle && (
            <g fill={primaryColor} fontSize="11" fontWeight="700">
              <text x="26" y="20" className="animate-bounce">♪</text>
              <text x="90" y="17" className="animate-bounce">♫</text>
            </g>
          )}

          {/* 7. Functional Key Feedback Overlay */}
          {functionalReaction !== 'none' && activeActivity === 'idle' && (
            <g>
              {functionalReaction === 'enter' && (
                <g transform="translate(89, 14)">
                  <rect x="0" y="0" width="24" height="16" rx="6" fill="#10B981" />
                  <text x="12" y="11" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#FFFFFF">✓ ↵</text>
                </g>
              )}
              {functionalReaction === 'space' && (
                <g transform="translate(46, 3)">
                  <rect x="0" y="0" width="34" height="11" rx="5" fill="#0EA5E9" opacity="0.92" />
                  <text x="17" y="8" textAnchor="middle" fontSize="7" fontWeight="800" fill="#FFFFFF">SPACE ⎵</text>
                </g>
              )}
              {functionalReaction === 'backspace' && (
                <g transform="translate(85, 16)">
                  <rect x="0" y="0" width="24" height="15" rx="6" fill="#F43F5E" />
                  <text x="12" y="10.5" textAnchor="middle" fontSize="9" fontWeight="800" fill="#FFFFFF">⌫ Oops</text>
                </g>
              )}
              {functionalReaction === 'shift' && (
                <g transform="translate(15, 14)">
                  <rect x="0" y="0" width="24" height="15" rx="6" fill="#F59E0B" />
                  <text x="12" y="10.5" textAnchor="middle" fontSize="9" fontWeight="800" fill="#FFFFFF">⇧ UP</text>
                </g>
              )}
              {functionalReaction === 'numpad' && (
                <g transform="translate(86, 16)">
                  <rect x="0" y="0" width="24" height="15" rx="6" fill="#8B5CF6" />
                  <text x="12" y="10.5" textAnchor="middle" fontSize="9" fontWeight="800" fill="#FFFFFF">123</text>
                </g>
              )}
              {functionalReaction === 'edit' && (
                <g transform="translate(86, 16)">
                  <rect x="0" y="0" width="24" height="15" rx="6" fill="#0D9488" />
                  <text x="12" y="10.5" textAnchor="middle" fontSize="9" fontWeight="800" fill="#FFFFFF">✎ Edit</text>
                </g>
              )}
              {functionalReaction === 'symbol' && (
                <g transform="translate(86, 16)">
                  <rect x="0" y="0" width="24" height="15" rx="6" fill="#EC4899" />
                  <text x="12" y="10.5" textAnchor="middle" fontSize="9" fontWeight="800" fill="#FFFFFF">★ #+=</text>
                </g>
              )}
            </g>
          )}

          {/* 8. All 37 Extra Activities Rich SVG Stage */}
          {activeActivity !== 'idle' && (
            <g>
              {activeActivity === 'magic' && (
                <g>
                  <line x1="87" y1="62" x2="104" y2="34" stroke="#1E1B4B" strokeWidth="2.6" strokeLinecap="round" />
                  <circle cx="104" cy="34" r="3" fill="#FACC15" />
                  <text x="95" y="24" fontSize="11">✨</text>
                  <text x="19" y="26" fontSize="10">🪄</text>
                  <text x="56" y="9" fontSize="9">⭐</text>
                </g>
              )}
              {activeActivity === 'scatter_flowers' && (
                <g className="animate-talgol-buddy-float">
                  <text x="10" y="25" fontSize="12">🌸</text>
                  <text x="34" y="12" fontSize="10">🌺</text>
                  <text x="86" y="18" fontSize="12">🌼</text>
                  <text x="102" y="42" fontSize="11">🌷</text>
                  <text x="18" y="49" fontSize="10">🌸</text>
                </g>
              )}
              {activeActivity === 'water_plants' && (
                <g>
                  <text x="4" y="34" fontSize="15">🚿</text>
                  <circle cx="22" cy="42" r="1.8" fill="#38BDF8" />
                  <circle cx="26" cy="48" r="2" fill="#0EA5E9" />
                  <circle cx="19" cy="51" r="1.6" fill="#7DD3FC" />
                  <text x="88" y="32" fontSize="13">🌱</text>
                </g>
              )}
              {(activeActivity === 'sing_song' || activeActivity === 'sing_mic') && (
                <g>
                  {activeActivity === 'sing_mic' && <text x="78" y="54" fontSize="15">🎤</text>}
                  <text x="20" y="22" fontSize="12" fill="#EC4899">🎵</text>
                  <text x="88" y="19" fontSize="13" fill="#8B5CF6">🎶</text>
                  <text x="58" y="9" fontSize="10" fill="#06B6D4">♪</text>
                </g>
              )}
              {activeActivity === 'play_guitar' && (
                <g>
                  <text x="72" y="64" fontSize="22">🎸</text>
                  <text x="22" y="24" fontSize="11">🎶</text>
                </g>
              )}
              {activeActivity === 'play_drums' && (
                <g>
                  <text x="84" y="64" fontSize="19">🥁</text>
                  <line x1="40" y1="68" x2="54" y2="56" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" />
                  <line x1="86" y1="68" x2="72" y2="56" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" />
                </g>
              )}
              {(activeActivity === 'dance' || activeActivity === 'music_dance') && (
                <g>
                  <text x="14" y="25" fontSize="12">🎶</text>
                  <text x="92" y="25" fontSize="12">✨</text>
                  <text x="95" y="48" fontSize="11">💃</text>
                </g>
              )}
              {activeActivity === 'whistle' && (
                <g>
                  <text x="76" y="34" fontSize="11">🎵</text>
                  <text x="90" y="23" fontSize="10">♪</text>
                </g>
              )}
              {activeActivity === 'dj_wave' && (
                <g>
                  <rect x="35" y="68" width="56" height="12" rx="3" fill="#0F172A" stroke="#EC4899" strokeWidth="1.2" />
                  <circle cx="48" cy="74" r="4" fill="#38BDF8" />
                  <circle cx="78" cy="74" r="4" fill="#A855F7" />
                  <text x="14" y="24" fontSize="12">🎧</text>
                  <text x="92" y="24" fontSize="12">🎚️</text>
                </g>
              )}
              {(activeActivity === 'blow_bubbles' || activeActivity === 'mouth_bubbles') && (
                <g className="animate-talgol-buddy-float">
                  <circle cx="75" cy="36" r="4.5" fill="rgba(125,211,252,0.45)" stroke="#38BDF8" strokeWidth="1" />
                  <circle cx="88" cy="24" r="6" fill="rgba(244,114,182,0.35)" stroke="#F472B6" strokeWidth="1" />
                  <circle cx="24" cy="22" r="5" fill="rgba(167,243,208,0.4)" stroke="#34D399" strokeWidth="1" />
                  <circle cx="100" cy="40" r="4" fill="rgba(196,181,253,0.45)" stroke="#A78BFA" strokeWidth="1" />
                </g>
              )}
              {activeActivity === 'heart_hands' && (
                <g>
                  <text x="53" y="54" fontSize="16">🫶</text>
                  <text x="20" y="25" fontSize="11">💖</text>
                  <text x="90" y="23" fontSize="11">💗</text>
                </g>
              )}
              {activeActivity === 'butterflies' && (
                <g className="animate-talgol-buddy-float">
                  <text x="14" y="34" fontSize="13">🦋</text>
                  <text x="86" y="20" fontSize="13">🦋</text>
                  <text x="98" y="45" fontSize="11">🦋</text>
                </g>
              )}
              {activeActivity === 'rainbow' && (
                <g opacity="0.88">
                  <path d="M8,36 Q63,-10 118,36" fill="none" stroke="#EF4444" strokeWidth="3" />
                  <path d="M12,38 Q63,-4 114,38" fill="none" stroke="#F59E0B" strokeWidth="3" />
                  <path d="M16,40 Q63,2 110,40" fill="none" stroke="#22C55E" strokeWidth="3" />
                  <path d="M20,42 Q63,8 106,42" fill="none" stroke="#3B82F6" strokeWidth="3" />
                </g>
              )}
              {activeActivity === 'confetti' && (
                <g className="animate-talgol-buddy-float">
                  <rect x="14" y="18" width="5" height="3" fill="#EC4899" transform="rotate(20 14 18)" />
                  <rect x="30" y="9" width="5" height="3" fill="#FACC15" transform="rotate(-35 30 9)" />
                  <rect x="88" y="14" width="5" height="3" fill="#22D3EE" transform="rotate(40 88 14)" />
                  <rect x="102" y="32" width="5" height="3" fill="#22C55E" transform="rotate(-15 102 32)" />
                  <circle cx="22" cy="40" r="2.2" fill="#A855F7" />
                  <circle cx="96" cy="50" r="2.2" fill="#F97316" />
                </g>
              )}
              {activeActivity === 'sleep_snore' && (
                <g fill="#38BDF8" fontWeight="800">
                  <text x="80" y="22" fontSize="10">Z</text>
                  <text x="89" y="15" fontSize="13">z</text>
                  <text x="98" y="10" fontSize="9">z</text>
                </g>
              )}
              {activeActivity === 'surprised' && (
                <text x="84" y="24" fontSize="14" fontWeight="900" fill="#EF4444">!?</text>
              )}
              {activeActivity === 'angry' && (
                <g>
                  <text x="84" y="24" fontSize="13">💢</text>
                  <text x="24" y="24" fontSize="11">😤</text>
                </g>
              )}
              {activeActivity === 'shy' && (
                <g>
                  <ellipse cx="53" cy="34" rx="5.5" ry="6.5" fill={skinColor} stroke={skinShade} strokeWidth="0.9" />
                  <ellipse cx="73" cy="34" rx="5.5" ry="6.5" fill={skinColor} stroke={skinShade} strokeWidth="0.9" />
                  <text x="86" y="25" fontSize="11">💗</text>
                </g>
              )}
              {(activeActivity === 'yawn_sneeze' || activeActivity === 'yawn' || activeActivity === 'sneeze') && (
                <g>
                  <text x="80" y="24" fontSize="12">🤧</text>
                  <text x="94" y="34" fontSize="9" fontWeight="700" fill="#38BDF8">Achoo!</text>
                </g>
              )}
              {activeActivity === 'clap' && (
                <g>
                  <text x="53" y="56" fontSize="16">👏</text>
                  <text x="24" y="25" fontSize="10">✨</text>
                  <text x="90" y="25" fontSize="10">✨</text>
                </g>
              )}
              {activeActivity === 'facepalm' && (
                <ellipse cx="63" cy="27" rx="6" ry="7.5" fill={skinColor} stroke={skinShade} strokeWidth="1" transform="rotate(-14 63 27)" />
              )}
              {activeActivity === 'eye_roll' && (
                <text x="86" y="24" fontSize="11">🙄</text>
              )}
              {activeActivity === 'rain_dance' && (
                <g stroke="#38BDF8" strokeWidth="1.6" strokeLinecap="round">
                  <line x1="16" y1="12" x2="13" y2="23" />
                  <line x1="34" y1="8" x2="31" y2="19" />
                  <line x1="88" y1="10" x2="85" y2="21" />
                  <line x1="104" y1="16" x2="101" y2="27" />
                  <line x1="24" y1="36" x2="21" y2="47" />
                </g>
              )}
              {activeActivity === 'smell_flower' && (
                <g>
                  <text x="72" y="45" fontSize="14">🌷</text>
                  <text x="86" y="28" fontSize="10">✨</text>
                </g>
              )}
              {activeActivity === 'snowfall' && (
                <g fill="#FFFFFF" fontSize="11" className="animate-talgol-buddy-float">
                  <text x="12" y="22">❄️</text>
                  <text x="34" y="11">❄️</text>
                  <text x="86" y="16">❄️</text>
                  <text x="102" y="38">❄️</text>
                  <text x="20" y="46">❄️</text>
                </g>
              )}
              {activeActivity === 'shed_leaves' && (
                <g fontSize="12" className="animate-talgol-buddy-float">
                  <text x="12" y="22">🍂</text>
                  <text x="36" y="12">🍁</text>
                  <text x="88" y="18">🍂</text>
                  <text x="100" y="42">🍁</text>
                </g>
              )}
              {activeActivity === 'offer_rose' && (
                <g>
                  <text x="78" y="54" fontSize="19">🌹</text>
                  <text x="93" y="34" fontSize="11">💖</text>
                </g>
              )}
              {activeActivity === 'welcome_wave' && (
                <g>
                  <text x="84" y="34" fontSize="16" className="animate-bounce">👋</text>
                </g>
              )}
              {activeActivity === 'think' && (
                <g>
                  <text x="84" y="24" fontSize="15">💭</text>
                  <text x="90" y="22" fontSize="9">💡</text>
                </g>
              )}
              {activeActivity === 'read_book' && (
                <text x="53" y="64" fontSize="18">📖</text>
              )}
              {activeActivity === 'camera_pose' && (
                <g>
                  <text x="74" y="48" fontSize="16">📸</text>
                  <circle cx="94" cy="30" r="6" fill="#FEF08A" opacity="0.7" />
                </g>
              )}
              {activeActivity === 'gift_box' && (
                <g>
                  <text x="78" y="60" fontSize="18">🎁</text>
                  <text x="88" y="34" fontSize="12">✨</text>
                  <text x="72" y="32" fontSize="11">🎉</text>
                </g>
              )}
              {activeActivity === 'laugh' && (
                <text x="86" y="24" fontSize="12">🤣</text>
              )}
            </g>
          )}
        </g>
      </svg>
    </div>
  );
});
