import React from 'react';
import { ArtStyleId, IntroStyleId, MoodId, StickerCount } from '../../types';
import { PlacementVisualType } from '../../data/studioData';

interface SpitzProps {
  x?: number;
  y?: number;
  scale?: number;
  styleVariant?: ArtStyleId | 'default';
  mood?: MoodId | 'default';
  headOnly?: boolean;
  hideDefaultHeadphones?: boolean;
  bigEyes?: boolean;
  longEars?: boolean;
  extraFluffy?: boolean;
}

/**
 * 대표 예시 캐릭터: 하늘색 헤드폰을 착용한 귀엽고 복슬복슬한 하얀색 스피츠
 */
export const SpitzCharacterSvg: React.FC<SpitzProps> = ({
  x = 60,
  y = 60,
  scale = 1,
  styleVariant = 'default',
  mood = 'default',
  headOnly = false,
  hideDefaultHeadphones = false,
  bigEyes = false,
  longEars = false,
  extraFluffy = false,
}) => {
  if (styleVariant === 'pixel') {
    // 전신 픽셀아트 버전의 하늘색 헤드폰 하얀 스피츠
    return (
      <g transform={`translate(${x - 36 * scale}, ${y - 42 * scale}) scale(${scale})`}>
        {/* 하늘색 헤드폰 밴드 */}
        <rect x="16" y="4" width="40" height="6" fill="#0284C7" />
        <rect x="10" y="10" width="8" height="12" fill="#38BDF8" />
        <rect x="54" y="10" width="8" height="12" fill="#38BDF8" />
        {/* 뾰족한 귀 */}
        <rect x="18" y="10" width="10" height="12" fill="#FFFFFF" stroke="#21172E" strokeWidth="2" />
        <rect x="44" y="10" width="10" height="12" fill="#FFFFFF" stroke="#21172E" strokeWidth="2" />
        <rect x="21" y="13" width="4" height="6" fill="#FDA4AF" />
        <rect x="47" y="13" width="4" height="6" fill="#FDA4AF" />
        {/* 얼굴 */}
        <rect x="16" y="20" width="40" height="28" fill="#FFFFFF" stroke="#21172E" strokeWidth="2" />
        {/* 헤드폰 이어컵 */}
        <rect x="8" y="22" width="10" height="16" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
        <rect x="54" y="22" width="10" height="16" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
        {/* 눈, 코, 볼 */}
        <rect x="24" y="30" width="5" height="5" fill="#21172E" />
        <rect x="43" y="30" width="5" height="5" fill="#21172E" />
        <rect x="25" y="30" width="2" height="2" fill="#FFFFFF" />
        <rect x="44" y="30" width="2" height="2" fill="#FFFFFF" />
        <rect x="20" y="37" width="5" height="3" fill="#FDA4AF" />
        <rect x="47" y="37" width="5" height="3" fill="#FDA4AF" />
        <rect x="33" y="36" width="6" height="4" fill="#21172E" />
        {!headOnly && (
          <>
            {/* 몸통, 꼬리, 다리 */}
            <rect x="20" y="48" width="32" height="22" fill="#F8FAFC" stroke="#21172E" strokeWidth="2" />
            <rect x="26" y="48" width="20" height="6" fill="#E2E8F0" />
            <rect x="21" y="70" width="11" height="9" fill="#FFFFFF" stroke="#21172E" strokeWidth="2" />
            <rect x="40" y="70" width="11" height="9" fill="#FFFFFF" stroke="#21172E" strokeWidth="2" />
            <rect x="52" y="46" width="10" height="14" fill="#FFFFFF" stroke="#21172E" strokeWidth="2" />
            <rect x="56" y="40" width="8" height="8" fill="#FFFFFF" stroke="#21172E" strokeWidth="2" />
          </>
        )}
      </g>
    );
  }

  const isChibi = styleVariant === 'chibi';
  const is3D = styleVariant === '3d';
  const isGame2D = styleVariant === 'game2d';
  const isWatercolor = styleVariant === 'watercolor';
  const isWebtoon = styleVariant === 'webtoon';

  const outlineColor = isWatercolor
    ? '#64748B'
    : isGame2D
      ? '#1E1B4B'
      : is3D
        ? '#CBD5E1'
        : '#21172E';
  const strokeW = isGame2D ? 3 : is3D ? 1.2 : isWatercolor ? 1.4 : isWebtoon ? 2.3 : 2;

  const headScale = isChibi ? 1.18 : 1;
  const bodyScale = isChibi ? 0.78 : 1;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* 3D Soft Ground Shadow */}
      {is3D && !headOnly && (
        <ellipse cx="0" cy="41" rx="28" ry="6.5" fill="#C4B5FD" opacity="0.45" />
      )}

      {/* Body & Fluffy Tail */}
      {!headOnly && (
        <g transform={`translate(0, ${isChibi ? 11 : 0}) scale(${bodyScale})`}>
          {/* Fluffy Tail */}
          <path
            d="M 16 24 C 35 22, 39 3, 24 3 C 16 3, 15 15, 16 24 Z"
            fill={is3D ? '#F1F5F9' : '#FFFFFF'}
            stroke={outlineColor}
            strokeWidth={strokeW}
            strokeLinejoin="round"
          />
          {/* Body */}
          <path
            d="M -18 14 C -23 30, -16 38, 0 38 C 16 38, 23 30, 18 14 Z"
            fill={is3D ? '#F8FAFC' : '#FFFFFF'}
            stroke={outlineColor}
            strokeWidth={strokeW}
            strokeLinejoin="round"
          />
          {/* Webtoon / Game2D Cel Shadow */}
          {(isWebtoon || isGame2D) && (
            <path
              d="M 8 16 C 14 24, 14 34, 4 37 C 14 37, 21 30, 17 15 Z"
              fill="#E2E8F0"
              opacity="0.7"
            />
          )}
          {/* Fluffy Chest Ruff */}
          <path
            d="M -16 14 Q -8 24 0 20 Q 8 24 16 14 Q 8 10 0 12 Q -8 10 -16 14 Z"
            fill="#F1F5F9"
            stroke={outlineColor}
            strokeWidth={strokeW * 0.7}
            strokeLinejoin="round"
          />
          {/* Little Paws */}
          <ellipse
            cx="-10"
            cy="37"
            rx="6.2"
            ry="4.5"
            fill="#FFFFFF"
            stroke={outlineColor}
            strokeWidth={strokeW}
          />
          <ellipse
            cx="10"
            cy="37"
            rx="6.2"
            ry="4.5"
            fill="#FFFFFF"
            stroke={outlineColor}
            strokeWidth={strokeW}
          />
        </g>
      )}

      {/* Head Group */}
      <g transform={`translate(0, ${headOnly ? 6 : isChibi ? -8 : -10}) scale(${headScale})`}>
        {/* Sky-blue Headphone Band */}
        {!hideDefaultHeadphones && (
          <>
            <path
              d="M -27 -4 C -29 -32, 29 -32, 27 -4"
              fill="none"
              stroke="#0284C7"
              strokeWidth="5.5"
              strokeLinecap="round"
            />
            <path
              d="M -25 -5 C -27 -30, 27 -30, 25 -5"
              fill="none"
              stroke="#7DD3FC"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </>
        )}

        {/* Pointy or Long Fluffy Ears */}
        {longEars ? (
          <>
            <path
              d="M -19 -14 C -28 -44, -14 -50, -8 -20 Z"
              fill="#FFFFFF"
              stroke={outlineColor}
              strokeWidth={strokeW}
              strokeLinejoin="round"
            />
            <path d="M -17 -19 C -23 -39, -15 -42, -11 -21 Z" fill="#FECDD3" />
            <path
              d="M 19 -14 C 28 -44, 14 -50, 8 -20 Z"
              fill="#FFFFFF"
              stroke={outlineColor}
              strokeWidth={strokeW}
              strokeLinejoin="round"
            />
            <path d="M 17 -19 C 23 -39, 15 -42, 11 -21 Z" fill="#FECDD3" />
          </>
        ) : (
          <>
            <path
              d="M -21 -12 L -25 -32 C -25 -34, -10 -26, -7 -19 Z"
              fill="#FFFFFF"
              stroke={outlineColor}
              strokeWidth={strokeW}
              strokeLinejoin="round"
            />
            <path d="M -19 -15 L -22 -28 L -11 -20 Z" fill="#FECDD3" />

            <path
              d="M 21 -12 L 25 -32 C 25 -34, 10 -26, 7 -19 Z"
              fill="#FFFFFF"
              stroke={outlineColor}
              strokeWidth={strokeW}
              strokeLinejoin="round"
            />
            <path d="M 19 -15 L 22 -28 L 11 -20 Z" fill="#FECDD3" />
          </>
        )}

        {/* Fluffy Spitz Head Shape */}
        {extraFluffy ? (
          <path
            d="M -28 -4 C -33 -14, -22 -24, -12 -22 C -6 -29, 6 -29, 12 -22 C 22 -24, 33 -14, 28 -4 C 34 4, 27 17, 17 18 C 10 23, -10 23, -17 18 C -27 17, -34 4, -28 -4 Z"
            fill="#FFFFFF"
            stroke={outlineColor}
            strokeWidth={strokeW}
            strokeLinejoin="round"
          />
        ) : (
          <path
            d="M -26 -2 C -28 -16, -15 -23, 0 -23 C 15 -23, 28 -16, 26 -2 C 29 5, 25 14, 16 17 C 9 20, -9 20, -16 17 C -25 14, -29 5, -26 -2 Z"
            fill={isWatercolor ? '#FFFDF9' : '#FFFFFF'}
            stroke={outlineColor}
            strokeWidth={strokeW}
            strokeLinejoin="round"
          />
        )}

        {/* Subtle 3D cheek shading or Watercolor blush */}
        {(is3D || isWatercolor) && (
          <ellipse cx="0" cy="8" rx="18" ry="8" fill="#E0F2FE" opacity="0.38" />
        )}

        {/* Sky-Blue Headphones Ear Cups */}
        {!hideDefaultHeadphones && (
          <>
            <rect
              x="-32"
              y="-9"
              width="9"
              height="18"
              rx="4.5"
              fill="#38BDF8"
              stroke="#0369A1"
              strokeWidth={strokeW * 0.9}
            />
            <rect x="-29" y="-5" width="3" height="10" rx="1.5" fill="#BAE6FD" />

            <rect
              x="23"
              y="-9"
              width="9"
              height="18"
              rx="4.5"
              fill="#38BDF8"
              stroke="#0369A1"
              strokeWidth={strokeW * 0.9}
            />
            <rect x="26" y="-5" width="3" height="10" rx="1.5" fill="#BAE6FD" />
          </>
        )}

        {/* Eyes */}
        {mood === 'cool' ? (
          <>
            <rect x="-18" y="-7" width="15" height="9" rx="3" fill="#21172E" />
            <rect x="3" y="-7" width="15" height="9" rx="3" fill="#21172E" />
            <line x1="-3" y1="-3" x2="3" y2="-3" stroke="#21172E" strokeWidth="2.5" />
            <line x1="-15" y1="-5" x2="-9" y2="0" stroke="#7DD3FC" strokeWidth="1.5" />
            <line x1="6" y1="-5" x2="12" y2="0" stroke="#7DD3FC" strokeWidth="1.5" />
          </>
        ) : (
          <>
            <circle
              cx="-10"
              cy="-2"
              r={bigEyes ? 5.6 : isChibi ? 4.4 : 3.5}
              fill="#21172E"
            />
            <circle
              cx="10"
              cy="-2"
              r={bigEyes ? 5.6 : isChibi ? 4.4 : 3.5}
              fill="#21172E"
            />
            <circle
              cx="-11.4"
              cy="-3.6"
              r={bigEyes ? 2.2 : isChibi ? 1.6 : 1.25}
              fill="#FFFFFF"
            />
            <circle
              cx="8.6"
              cy="-3.6"
              r={bigEyes ? 2.2 : isChibi ? 1.6 : 1.25}
              fill="#FFFFFF"
            />
            {(isChibi || bigEyes) && (
              <>
                <circle cx="-8.5" cy="-0.4" r={bigEyes ? 1.2 : 0.85} fill="#FFFFFF" />
                <circle cx="11.5" cy="-0.4" r={bigEyes ? 1.2 : 0.85} fill="#FFFFFF" />
              </>
            )}
          </>
        )}

        {/* Eyebrows for brave / spooky */}
        {mood === 'brave' && (
          <>
            <line x1="-15" y1="-10" x2="-7" y2="-6.5" stroke="#21172E" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="15" y1="-10" x2="7" y2="-6.5" stroke="#21172E" strokeWidth="2.2" strokeLinecap="round" />
          </>
        )}
        {mood === 'spooky' && (
          <>
            <circle cx="-10" cy="-2" r="5.5" fill="#6D28D9" opacity="0.25" />
            <circle cx="10" cy="-2" r="5.5" fill="#6D28D9" opacity="0.25" />
          </>
        )}

        {/* Cheeks */}
        <ellipse cx="-16" cy="4.5" rx="4.2" ry="2.3" fill="#FDA4AF" opacity="0.8" />
        <ellipse cx="16" cy="4.5" rx="4.2" ry="2.3" fill="#FDA4AF" opacity="0.8" />

        {/* Nose & Mouth */}
        <ellipse cx="0" cy="3" rx="3.2" ry="2.2" fill="#21172E" />
        {mood === 'funny' ? (
          <>
            <path d="M -6 7 Q 0 13 6 7" fill="none" stroke="#21172E" strokeWidth="2" strokeLinecap="round" />
            <path d="M -2.5 9.5 Q 0 16 2.5 9.5 Z" fill="#FB7185" />
          </>
        ) : mood === 'mysterious' ? (
          <path d="M -4 8 Q 0 10.5 4 8" fill="none" stroke="#21172E" strokeWidth="1.8" strokeLinecap="round" />
        ) : mood === 'spooky' ? (
          <path d="M -6 8 Q -3 11 0 8 Q 3 11 6 8" fill="none" stroke="#6D28D9" strokeWidth="2" strokeLinecap="round" />
        ) : (
          <path
            d="M -5 7 Q -2.5 10 0 7 Q 2.5 10 5 7"
            fill="none"
            stroke="#21172E"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        )}
      </g>
    </g>
  );
};

/**
 * STEP 1 상단 큰 전신 완성 예시 일러스트 (머리부터 발끝까지 잘리지 않게 표시)
 */
export const Step1HeroCharacterIllustration: React.FC = () => {
  return (
    <svg
      viewBox="0 0 240 240"
      className="w-full h-full"
      role="img"
      aria-label="하늘색 헤드폰을 착용한 하얀색 스피츠 캐릭터 전신 완성 예시"
    >
      <rect width="240" height="240" rx="22" fill="#FFF1E6" />
      {/* 은은한 장식 요소 */}
      <circle cx="42" cy="44" r="14" fill="#F3E8FF" opacity="0.85" />
      <circle cx="198" cy="190" r="18" fill="#F3E8FF" opacity="0.75" />
      <path
        d="M 192 42 L 195 49 L 202 52 L 195 55 L 192 62 L 189 55 L 182 52 L 189 49 Z"
        fill="#6D28D9"
        opacity="0.35"
      />
      <ellipse cx="120" cy="202" rx="64" ry="12" fill="#F3D6BE" opacity="0.6" />
      {/* 전신 캐릭터 (머리부터 발끝까지 여유 있게 배치) */}
      <SpitzCharacterSvg x={120} y={120} scale={2.15} styleVariant="3d" />
    </svg>
  );
};

/**
 * STEP 1 Q1: 빠른 선택 소재 버튼 옆 작은 그림 아이콘
 */
export const MaterialMiniIllustration: React.FC<{ material: string }> = ({ material }) => {
  switch (material) {
    case '하얀색 스피츠':
      return (
        <svg viewBox="0 0 36 36" className="w-6 h-6 shrink-0" aria-hidden="true">
          <circle cx="18" cy="18" r="17" fill="#FFF1E6" />
          <SpitzCharacterSvg x={18} y={20} scale={0.4} headOnly />
        </svg>
      );
    case '스프런키':
      return (
        <svg viewBox="0 0 36 36" className="w-6 h-6 shrink-0" aria-hidden="true">
          <circle cx="18" cy="18" r="17" fill="#F3E8FF" />
          <path d="M 10 30 C 10 21, 26 21, 26 30 Z" fill="#F97316" />
          <circle cx="18" cy="15" r="7" fill="#F97316" stroke="#21172E" strokeWidth="1.5" />
          <line x1="18" y1="8" x2="18" y2="4" stroke="#21172E" strokeWidth="1.5" />
          <circle cx="18" cy="4" r="2" fill="#FACC15" />
          <circle cx="15.5" cy="14.5" r="1.3" fill="#21172E" />
          <circle cx="20.5" cy="14.5" r="1.3" fill="#21172E" />
        </svg>
      );
    case '고양이':
      return (
        <svg viewBox="0 0 36 36" className="w-6 h-6 shrink-0" aria-hidden="true">
          <circle cx="18" cy="18" r="17" fill="#FFF1E6" />
          <path d="M 9 14 L 10 6 L 16 11 Z" fill="#FDBA74" stroke="#21172E" strokeWidth="1.3" />
          <path d="M 27 14 L 26 6 L 20 11 Z" fill="#FDBA74" stroke="#21172E" strokeWidth="1.3" />
          <ellipse cx="18" cy="20" rx="10" ry="8.5" fill="#FDBA74" stroke="#21172E" strokeWidth="1.3" />
          <circle cx="14.5" cy="19" r="1.3" fill="#21172E" />
          <circle cx="21.5" cy="19" r="1.3" fill="#21172E" />
          <path d="M 16.5 22.5 Q 18 24 19.5 22.5" fill="none" stroke="#21172E" strokeWidth="1.3" />
        </svg>
      );
    case '공룡':
      return (
        <svg viewBox="0 0 36 36" className="w-6 h-6 shrink-0" aria-hidden="true">
          <circle cx="18" cy="18" r="17" fill="#ECFDF5" />
          <path d="M 9 26 C 9 14, 15 9, 22 10 C 27 11, 29 16, 25 19 L 21 19 L 21 28 L 12 28 Z" fill="#22C55E" stroke="#14532D" strokeWidth="1.4" />
          <circle cx="22" cy="13.5" r="1.3" fill="#14532D" />
        </svg>
      );
    case '로봇':
      return (
        <svg viewBox="0 0 36 36" className="w-6 h-6 shrink-0" aria-hidden="true">
          <circle cx="18" cy="18" r="17" fill="#E0F2FE" />
          <line x1="18" y1="6" x2="18" y2="10" stroke="#334155" strokeWidth="1.8" />
          <circle cx="18" cy="5.5" r="2" fill="#EF4444" />
          <rect x="9" y="10" width="18" height="15" rx="4" fill="#94A3B8" stroke="#1E293B" strokeWidth="1.5" />
          <circle cx="14" cy="16.5" r="2" fill="#38BDF8" />
          <circle cx="22" cy="16.5" r="2" fill="#38BDF8" />
          <rect x="13" y="21" width="10" height="2" rx="1" fill="#1E293B" />
        </svg>
      );
    case '자동차':
      return (
        <svg viewBox="0 0 36 36" className="w-6 h-6 shrink-0" aria-hidden="true">
          <circle cx="18" cy="18" r="17" fill="#FEF2F2" />
          <path d="M 8 20 L 11 13 L 25 13 L 28 20 Z" fill="#EF4444" stroke="#7F1D1D" strokeWidth="1.3" />
          <rect x="6" y="18" width="24" height="7" rx="2.5" fill="#EF4444" stroke="#7F1D1D" strokeWidth="1.3" />
          <circle cx="12" cy="25.5" r="2.8" fill="#1E293B" />
          <circle cx="24" cy="25.5" r="2.8" fill="#1E293B" />
        </svg>
      );
    case '딸기':
      return (
        <svg viewBox="0 0 36 36" className="w-6 h-6 shrink-0" aria-hidden="true">
          <circle cx="18" cy="18" r="17" fill="#FFF1F2" />
          <path d="M 18 29 C 11 26, 9 16, 13 13 C 16 11, 20 11, 23 13 C 27 16, 25 26, 18 29 Z" fill="#FB7185" stroke="#9F1239" strokeWidth="1.3" />
          <path d="M 13 12 L 18 8 L 23 12 L 18 14 Z" fill="#22C55E" />
          <circle cx="15" cy="18" r="0.9" fill="#FFF1F2" />
          <circle cx="20.5" cy="18" r="0.9" fill="#FFF1F2" />
          <circle cx="18" cy="23" r="0.9" fill="#FFF1F2" />
        </svg>
      );
    case '우주':
      return (
        <svg viewBox="0 0 36 36" className="w-6 h-6 shrink-0" aria-hidden="true">
          <circle cx="18" cy="18" r="17" fill="#312E81" />
          <circle cx="18" cy="18" r="6" fill="#38BDF8" />
          <ellipse cx="18" cy="18" rx="12" ry="4" transform="rotate(-22 18 18)" fill="none" stroke="#FDE047" strokeWidth="1.8" />
          <circle cx="9" cy="10" r="1.2" fill="#FFFFFF" />
          <circle cx="27" cy="25" r="1.3" fill="#FFFFFF" />
        </svg>
      );
    default:
      return null;
  }
};

/**
 * STEP 1 Q6: 6가지 그림 스타일 전신 예시 일러스트 (동일한 하늘색 헤드폰 스피츠)
 */
export const StylePreviewIllustration: React.FC<{ styleId: ArtStyleId }> = ({ styleId }) => {
  return (
    <svg
      viewBox="0 0 140 128"
      className="w-full h-full"
      role="img"
      aria-label={`${styleId} 스타일로 그린 하늘색 헤드폰 하얀색 스피츠 전신 예시`}
    >
      <rect width="140" height="128" rx="16" fill="#FFF1E6" />
      {styleId === 'watercolor' && (
        <>
          <circle cx="38" cy="36" r="28" fill="#BAE6FD" opacity="0.45" />
          <circle cx="102" cy="86" r="26" fill="#FDE68A" opacity="0.5" />
          <circle cx="104" cy="34" r="20" fill="#FBCFE8" opacity="0.45" />
        </>
      )}
      {styleId === 'game2d' && (
        <rect
          x="8"
          y="8"
          width="124"
          height="112"
          rx="12"
          fill="none"
          stroke="#6D28D9"
          strokeWidth="2"
          strokeDasharray="6 4"
          opacity="0.3"
        />
      )}
      {styleId === 'webtoon' && (
        <>
          <line x1="14" y1="22" x2="28" y2="30" stroke="#6D28D9" strokeWidth="2" strokeLinecap="round" opacity="0.35" />
          <line x1="126" y1="22" x2="112" y2="30" stroke="#6D28D9" strokeWidth="2" strokeLinecap="round" opacity="0.35" />
        </>
      )}
      {styleId === '3d' && (
        <circle cx="70" cy="64" r="46" fill="#FFFFFF" opacity="0.45" />
      )}
      <SpitzCharacterSvg x={70} y={68} scale={1.25} styleVariant={styleId} />
    </svg>
  );
};

/**
 * STEP 1 Q5: 6가지 느낌 일러스트 (얼굴 크게 + 표정과 자세로 차이 표현)
 */
export const MoodIllustration: React.FC<{ moodId: MoodId }> = ({ moodId }) => {
  return (
    <svg viewBox="0 0 140 120" className="w-full h-full" aria-hidden="true">
      <rect width="140" height="120" rx="16" fill="#FFF1E6" />

      {moodId === 'cute' && (
        <>
          {/* 하트 + 고개 살짝 갸우뚱 + 두 발 모으기 */}
          <path
            d="M 110 24 C 110 19, 118 19, 118 24 C 118 30, 110 35, 110 35 C 110 35, 102 30, 102 24 C 102 19, 110 19, 110 24 Z"
            fill="#FB7185"
          />
          <path
            d="M 28 32 C 28 29, 33 29, 33 32 C 33 36, 28 39, 28 39 C 28 39, 23 36, 23 32 C 23 29, 28 29, 28 32 Z"
            fill="#F472B6"
          />
          <g transform="rotate(-5 70 66)">
            <SpitzCharacterSvg x={70} y={66} scale={1.32} mood="cute" bigEyes />
            {/* 턱 밑에 모은 앞발 */}
            <ellipse cx="56" cy="84" rx="7" ry="5.5" fill="#FFFFFF" stroke="#21172E" strokeWidth="2" />
            <ellipse cx="84" cy="84" rx="7" ry="5.5" fill="#FFFFFF" stroke="#21172E" strokeWidth="2" />
          </g>
        </>
      )}

      {moodId === 'cool' && (
        <>
          {/* 선글라스 + 멋지게 한쪽 앞발 올리기 */}
          <path d="M 18 24 L 34 24 M 22 30 L 32 30" stroke="#6D28D9" strokeWidth="2.5" strokeLinecap="round" opacity="0.35" />
          <SpitzCharacterSvg x={70} y={66} scale={1.32} mood="cool" />
          {/* 엄지척 / 자신감 포즈 */}
          <ellipse cx="104" cy="78" rx="8" ry="6" fill="#FFFFFF" stroke="#21172E" strokeWidth="2" />
          <rect x="100" y="65" width="6" height="11" rx="3" fill="#FFFFFF" stroke="#21172E" strokeWidth="2" />
        </>
      )}

      {moodId === 'funny' && (
        <>
          {/* 메롱 표정 + 두 팔 흔드는 재미있는 자세 */}
          <path d="M 24 44 Q 18 32 28 24" fill="none" stroke="#F97316" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 116 44 Q 122 32 112 24" fill="none" stroke="#F97316" strokeWidth="2.5" strokeLinecap="round" />
          <g transform="rotate(6 70 66)">
            <SpitzCharacterSvg x={70} y={68} scale={1.3} mood="funny" />
            <ellipse cx="34" cy="64" rx="7" ry="5.5" transform="rotate(-25 34 64)" fill="#FFFFFF" stroke="#21172E" strokeWidth="2" />
            <ellipse cx="106" cy="58" rx="7" ry="5.5" transform="rotate(25 106 58)" fill="#FFFFFF" stroke="#21172E" strokeWidth="2" />
          </g>
        </>
      )}

      {moodId === 'brave' && (
        <>
          {/* 씩씩한 눈썹 + 주먹 불끈 올린 포즈 */}
          <path d="M 22 24 L 34 32 M 118 24 L 106 32" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
          <SpitzCharacterSvg x={70} y={68} scale={1.3} mood="brave" />
          <circle cx="104" cy="54" r="8.5" fill="#FFFFFF" stroke="#21172E" strokeWidth="2.2" />
          <line x1="94" y1="74" x2="102" y2="61" stroke="#21172E" strokeWidth="3" strokeLinecap="round" />
        </>
      )}

      {moodId === 'mysterious' && (
        <>
          {/* 보라색 별빛과 신비로운 분위기 */}
          <rect x="8" y="8" width="124" height="104" rx="14" fill="#F3E8FF" opacity="0.55" />
          <path d="M 28 22 L 30 28 L 36 30 L 30 32 L 28 38 L 26 32 L 20 30 L 26 28 Z" fill="#6D28D9" />
          <path d="M 112 24 L 114 29 L 119 31 L 114 33 L 112 38 L 110 33 L 105 31 L 110 29 Z" fill="#9333EA" />
          <circle cx="24" cy="76" r="2.5" fill="#6D28D9" opacity="0.6" />
          <circle cx="116" cy="74" r="2.5" fill="#6D28D9" opacity="0.6" />
          <SpitzCharacterSvg x={70} y={66} scale={1.32} mood="mysterious" />
        </>
      )}

      {moodId === 'spooky' && (
        <>
          {/* 으스스한 보름달, 작은 유령/박쥐 느낌, 놀래키는 양손 포즈 */}
          <rect x="8" y="8" width="124" height="104" rx="14" fill="#EDE9FE" opacity="0.7" />
          <path d="M 110 18 A 10 10 0 1 0 120 32 A 7.5 7.5 0 1 1 110 18 Z" fill="#F59E0B" />
          <path d="M 22 28 Q 27 22 32 28 Q 37 22 42 28 Q 34 32 32 30 Q 30 32 22 28 Z" fill="#4C1D95" />
          <SpitzCharacterSvg x={70} y={68} scale={1.3} mood="spooky" />
          {/* 깜짝 놀래키는 두 앞발 포즈 */}
          <ellipse cx="35" cy="68" rx="7" ry="6" fill="#FFFFFF" stroke="#21172E" strokeWidth="2" />
          <ellipse cx="105" cy="68" rx="7" ry="6" fill="#FFFFFF" stroke="#21172E" strokeWidth="2" />
        </>
      )}
    </svg>
  );
};

/**
 * STEP 1 Q4: 캐릭터가 직접 착용하거나 들고 있는 특징 일러스트
 */
export const FeatureIllustration: React.FC<{ featureId: string }> = ({ featureId }) => {
  return (
    <svg viewBox="0 0 130 112" className="w-full h-full" aria-hidden="true">
      <rect width="130" height="112" rx="14" fill="#FFF1E6" />
      {(() => {
        switch (featureId) {
          case '헤드폰':
            return <SpitzCharacterSvg x={65} y={62} scale={1.25} />;

          case '안경':
            return (
              <g>
                <SpitzCharacterSvg x={65} y={62} scale={1.25} hideDefaultHeadphones />
                <circle cx="52" cy="59" r="11" fill="#E0F2FE" fillOpacity="0.45" stroke="#21172E" strokeWidth="2.8" />
                <circle cx="78" cy="59" r="11" fill="#E0F2FE" fillOpacity="0.45" stroke="#21172E" strokeWidth="2.8" />
                <line x1="63" y1="59" x2="67" y2="59" stroke="#21172E" strokeWidth="2.8" />
              </g>
            );

          case '모자':
            return (
              <g>
                <SpitzCharacterSvg x={65} y={66} scale={1.2} hideDefaultHeadphones />
                {/* 머리 위 캡 모자 */}
                <path d="M 38 40 C 38 14, 92 14, 92 40 Z" fill="#F97316" stroke="#7C2D12" strokeWidth="2.4" />
                <path d="M 32 40 L 98 40 Q 98 48 80 48 L 40 48 Q 32 48 32 40 Z" fill="#EA580C" stroke="#7C2D12" strokeWidth="2.2" />
              </g>
            );

          case '리본':
            return (
              <g>
                <SpitzCharacterSvg x={65} y={62} scale={1.22} hideDefaultHeadphones />
                {/* 목에 큰 분홍 리본 */}
                <path d="M 65 82 L 45 72 L 45 92 Z" fill="#F472B6" stroke="#9D174D" strokeWidth="2" strokeLinejoin="round" />
                <path d="M 65 82 L 85 72 L 85 92 Z" fill="#F472B6" stroke="#9D174D" strokeWidth="2" strokeLinejoin="round" />
                <circle cx="65" cy="82" r="5.5" fill="#EC4899" stroke="#9D174D" strokeWidth="2" />
              </g>
            );

          case '왕관':
            return (
              <g>
                <SpitzCharacterSvg x={65} y={68} scale={1.18} hideDefaultHeadphones />
                {/* 머리 위 반짝이는 금빛 왕관 */}
                <path
                  d="M 45 36 L 45 16 L 56 25 L 65 11 L 74 25 L 85 16 L 85 36 Z"
                  fill="#FACC15"
                  stroke="#92400E"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <circle cx="65" cy="28" r="3" fill="#6D28D9" />
              </g>
            );

          case '망토':
            return (
              <g>
                {/* 뒤로 휘날리는 빨간 망토 */}
                <path
                  d="M 44 64 L 86 64 L 106 104 L 24 104 Z"
                  fill="#EF4444"
                  stroke="#7F1D1D"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <SpitzCharacterSvg x={65} y={60} scale={1.15} hideDefaultHeadphones />
                <rect x="47" y="68" width="36" height="6" rx="3" fill="#FACC15" stroke="#7F1D1D" strokeWidth="1.6" />
              </g>
            );

          case '목도리':
            return (
              <g>
                <SpitzCharacterSvg x={65} y={60} scale={1.2} hideDefaultHeadphones />
                {/* 포근한 보라빛 목도리 */}
                <rect x="40" y="70" width="50" height="13" rx="6.5" fill="#7C3AED" stroke="#4C1D95" strokeWidth="2.2" />
                <path d="M 70 78 L 84 78 L 82 103 L 68 100 Z" fill="#8B5CF6" stroke="#4C1D95" strokeWidth="2.2" strokeLinejoin="round" />
              </g>
            );

          case '후드티':
            return (
              <g>
                <SpitzCharacterSvg x={65} y={58} scale={1.15} hideDefaultHeadphones />
                {/* 후드티 몸통 */}
                <path
                  d="M 43 72 L 87 72 L 94 102 L 36 102 Z"
                  fill="#8B5CF6"
                  stroke="#4C1D95"
                  strokeWidth="2.3"
                  strokeLinejoin="round"
                />
                <path d="M 52 72 Q 65 82 78 72" fill="none" stroke="#DDD6FE" strokeWidth="2.5" strokeLinecap="round" />
                <line x1="59" y1="77" x2="59" y2="90" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
                <line x1="71" y1="77" x2="71" y2="90" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
              </g>
            );

          case '우주복':
            return (
              <g>
                {/* 투명 우주 헬멧 + 우주복 */}
                <rect x="42" y="72" width="46" height="30" rx="10" fill="#E2E8F0" stroke="#475569" strokeWidth="2.3" />
                <rect x="55" y="80" width="20" height="10" rx="3" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.6" />
                <circle cx="65" cy="48" r="36" fill="#E0F2FE" fillOpacity="0.45" stroke="#0284C7" strokeWidth="2.4" />
                <SpitzCharacterSvg x={65} y={52} scale={0.95} hideDefaultHeadphones headOnly />
              </g>
            );

          case '큰 눈':
            return <SpitzCharacterSvg x={65} y={56} scale={1.32} hideDefaultHeadphones headOnly bigEyes />;

          case '긴 귀':
            return <SpitzCharacterSvg x={65} y={66} scale={1.18} hideDefaultHeadphones headOnly longEars />;

          case '복슬복슬한 털':
            return <SpitzCharacterSvg x={65} y={60} scale={1.2} hideDefaultHeadphones extraFluffy />;

          case '작은 날개':
            return (
              <g>
                {/* 등 뒤의 귀여운 작은 날개 */}
                <path d="M 48 70 C 26 44, 14 54, 20 72 C 24 80, 38 82, 48 76 Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.2" />
                <path d="M 82 70 C 104 44, 116 54, 110 72 C 106 80, 92 82, 82 76 Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.2" />
                <SpitzCharacterSvg x={65} y={60} scale={1.15} hideDefaultHeadphones />
              </g>
            );

          case '마이크':
            return (
              <g>
                <SpitzCharacterSvg x={56} y={60} scale={1.14} hideDefaultHeadphones />
                {/* 마이크를 들고 노래하는 포즈 */}
                <g transform="translate(92, 52) rotate(-18)">
                  <rect x="-4" y="10" width="8" height="26" rx="3" fill="#6D28D9" />
                  <circle cx="0" cy="6" r="10" fill="#CBD5E1" stroke="#334155" strokeWidth="2.2" />
                </g>
                <ellipse cx="86" cy="78" rx="7" ry="5.5" fill="#FFFFFF" stroke="#21172E" strokeWidth="2" />
              </g>
            );

          case '악기':
            return (
              <g>
                <SpitzCharacterSvg x={58} y={58} scale={1.14} hideDefaultHeadphones />
                {/* 귀여운 기타 악기를 안고 있는 모습 */}
                <g transform="translate(76, 68) rotate(-28)">
                  <ellipse cx="0" cy="14" rx="13" ry="10" fill="#F59E0B" stroke="#78350F" strokeWidth="2.2" />
                  <circle cx="0" cy="14" r="3.5" fill="#78350F" />
                  <rect x="-3" y="-12" width="6" height="20" rx="2" fill="#92400E" />
                </g>
              </g>
            );

          case '게임기':
            return (
              <g>
                <SpitzCharacterSvg x={65} y={54} scale={1.15} hideDefaultHeadphones />
                {/* 두 발로 보라색 게임기를 들고 있는 모습 */}
                <rect x="41" y="72" width="48" height="25" rx="11" fill="#6D28D9" stroke="#21172E" strokeWidth="2.2" />
                <path d="M 52 80 L 52 89 M 47.5 84.5 L 56.5 84.5" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
                <circle cx="75" cy="82" r="2.5" fill="#FDE047" />
                <circle cx="80" cy="87" r="2.5" fill="#38BDF8" />
                <ellipse cx="42" cy="84" rx="6" ry="5" fill="#FFFFFF" stroke="#21172E" strokeWidth="2" />
                <ellipse cx="88" cy="84" rx="6" ry="5" fill="#FFFFFF" stroke="#21172E" strokeWidth="2" />
              </g>
            );

          case '마법 지팡이':
            return (
              <g>
                <SpitzCharacterSvg x={56} y={60} scale={1.14} hideDefaultHeadphones />
                {/* 별 마법 지팡이 */}
                <line x1="84" y1="88" x2="102" y2="42" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
                <path
                  d="M 103 24 L 106 33 L 116 34 L 108 40 L 110 49 L 103 44 L 96 49 L 98 40 L 90 34 L 100 33 Z"
                  fill="#FACC15"
                  stroke="#92400E"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <ellipse cx="84" cy="78" rx="7" ry="5.5" fill="#FFFFFF" stroke="#21172E" strokeWidth="2" />
              </g>
            );

          case '직접 입력':
            return (
              <g transform="translate(25, 16)">
                <path
                  d="M 20 66 L 26 48 L 54 20 L 68 34 L 40 62 Z"
                  fill="#FDE047"
                  stroke="#854D0E"
                  strokeWidth="2.6"
                  strokeLinejoin="round"
                />
                <path d="M 20 66 L 30 63 L 24 56 Z" fill="#21172E" />
              </g>
            );

          default:
            return (
              <g>
                <circle cx="65" cy="56" r="26" fill="#FFFFFF" stroke="#64748B" strokeWidth="3" />
                <line x1="48" y1="39" x2="82" y2="73" stroke="#64748B" strokeWidth="3.5" strokeLinecap="round" />
              </g>
            );
        }
      })()}
    </svg>
  );
};

/**
 * STEP 2 Q1: 스티커 개수별 배열 예시 (4개 2x2, 6개 3x2, 8개 4x2)
 */
export const StickerLayoutIllustration: React.FC<{ count: StickerCount }> = ({ count }) => {
  const cols = count === 4 ? 2 : count === 6 ? 3 : 4;
  const rows = 2;
  const cellW = 140 / cols;
  const cellH = 88 / rows;

  const cells = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cx = 10 + c * cellW + cellW / 2;
      const cy = 10 + r * cellH + cellH / 2;
      const s = count === 4 ? 0.56 : count === 6 ? 0.45 : 0.36;
      cells.push(
        <g key={`${r}-${c}`}>
          <rect
            x={10 + c * cellW + 3}
            y={10 + r * cellH + 3}
            width={cellW - 6}
            height={cellH - 6}
            rx="8"
            fill="#FFFFFF"
            stroke="#DDD6FE"
            strokeWidth="1.5"
          />
          <SpitzCharacterSvg x={cx} y={cy + 2} scale={s} headOnly />
        </g>
      );
    }
  }

  return (
    <svg
      viewBox="0 0 160 108"
      className="w-full h-full"
      role="img"
      aria-label={`스티커 ${count}개 (${cols}열 × ${rows}행) 배열 예시`}
    >
      <rect width="160" height="108" rx="12" fill="#FFF1E6" />
      {cells}
    </svg>
  );
};

/**
 * STEP 2 Q3: 글자 포함 여부 예시
 */
export const StickerTextOptionIllustration: React.FC<{ mode: 'image_only' | 'image_and_text' }> = ({
  mode,
}) => {
  return (
    <svg
      viewBox="0 0 140 100"
      className="w-full h-full"
      role="img"
      aria-label={mode === 'image_only' ? '그림만 넣은 스티커 예시' : '그림과 글자를 함께 넣은 스티커 예시'}
    >
      <rect width="140" height="100" rx="12" fill="#FFF1E6" />
      <rect x="20" y="10" width="100" height="80" rx="16" fill="#FFFFFF" stroke="#DDD6FE" strokeWidth="2" />
      <SpitzCharacterSvg x={mode === 'image_only' ? 70 : 52} y={53} scale={0.85} />
      {mode === 'image_and_text' && (
        <g>
          <rect x="76" y="20" width="40" height="22" rx="10" fill="#F3E8FF" stroke="#6D28D9" strokeWidth="1.8" />
          <text x="96" y="35" textAnchor="middle" fontSize="11" fontWeight="700" fill="#6D28D9">
            안녕!
          </text>
        </g>
      )}
    </svg>
  );
};

/**
 * STEP 2 Q4: 스티커 배경 4가지 예시
 */
export const StickerBackgroundIllustration: React.FC<{
  mode: 'transparent' | 'white' | 'pastel' | 'custom';
}> = ({ mode }) => {
  if (mode === 'transparent') {
    return (
      <svg viewBox="0 0 120 90" className="w-full h-full" role="img" aria-label="투명 배경 체크무늬 예시">
        <defs>
          <pattern id="checker" width="16" height="16" patternUnits="userSpaceOnUse">
            <rect width="8" height="8" fill="#E2E8F0" />
            <rect x="8" width="8" height="8" fill="#FFFFFF" />
            <rect y="8" width="8" height="8" fill="#FFFFFF" />
            <rect x="8" y="8" width="8" height="8" fill="#E2E8F0" />
          </pattern>
        </defs>
        <rect width="120" height="90" rx="12" fill="url(#checker)" />
        <circle cx="60" cy="45" r="31" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
        <SpitzCharacterSvg x={60} y={47} scale={0.72} headOnly />
      </svg>
    );
  }

  if (mode === 'white') {
    return (
      <svg viewBox="0 0 120 90" className="w-full h-full" role="img" aria-label="흰색 배경 예시">
        <rect width="120" height="90" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
        <circle cx="60" cy="45" r="30" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <SpitzCharacterSvg x={60} y={47} scale={0.72} headOnly />
      </svg>
    );
  }

  if (mode === 'pastel') {
    return (
      <svg viewBox="0 0 120 90" className="w-full h-full" role="img" aria-label="파스텔 배경 예시">
        <defs>
          <linearGradient id="pastelBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F3E8FF" />
            <stop offset="50%" stopColor="#FFF1E6" />
            <stop offset="100%" stopColor="#E0F2FE" />
          </linearGradient>
        </defs>
        <rect width="120" height="90" rx="12" fill="url(#pastelBg)" />
        <circle cx="60" cy="45" r="30" fill="#FFFFFF" />
        <SpitzCharacterSvg x={60} y={47} scale={0.72} headOnly />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 90" className="w-full h-full" role="img" aria-label="배경 직접 입력 연필 아이콘">
      <rect width="120" height="90" rx="12" fill="#FFF1E6" />
      <g transform="translate(36, 20)">
        <path d="M 8 44 L 13 30 L 36 7 L 46 17 L 23 40 Z" fill="#FDE047" stroke="#854D0E" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M 8 44 L 16 41 L 11 36 Z" fill="#21172E" />
      </g>
    </svg>
  );
};

/**
 * Helper: Renders character(s) inside a bounding area according to placement visual type
 */
function renderPlacedCharacters(
  visualType: PlacementVisualType,
  cx: number,
  cy: number,
  boxW: number,
  boxH: number
) {
  if (visualType === 'ai') {
    return (
      <g>
        <SpitzCharacterSvg x={cx} y={cy} scale={Math.min(boxW, boxH) / 92} headOnly />
        <path
          d={`M ${cx + boxW * 0.34} ${cy - boxH * 0.32} l 3 6 6 2 -6 2 -3 6 -3 -6 -6 -2 6 -2 z`}
          fill="#6D28D9"
        />
      </g>
    );
  }

  if (visualType === 'large' || visualType === 'chest_large' || visualType === 'hat_center' || visualType === 'clock_center') {
    return <SpitzCharacterSvg x={cx} y={cy + 2} scale={Math.min(boxW, boxH) / 72} headOnly />;
  }

  if (visualType === 'small' || visualType === 'chest_small' || visualType === 'hat_side') {
    const sx = cx + boxW * 0.2;
    const sy = visualType === 'chest_small' ? cy - boxH * 0.14 : cy + boxH * 0.12;
    return <SpitzCharacterSvg x={sx} y={sy} scale={Math.min(boxW, boxH) / 145} headOnly />;
  }

  if (visualType === 'repeat') {
    const offsets = [
      [-0.24, -0.22],
      [0.24, -0.22],
      [0, 0.03],
      [-0.24, 0.26],
      [0.24, 0.26],
    ];
    return (
      <g>
        {offsets.map(([ox, oy], i) => (
          <SpitzCharacterSvg
            key={i}
            x={cx + boxW * ox}
            y={cy + boxH * oy}
            scale={Math.min(boxW, boxH) / 185}
            headOnly
          />
        ))}
      </g>
    );
  }

  if (visualType === 'clock_rim') {
    const r = Math.min(boxW, boxH) * 0.36;
    const angles = [0, 60, 120, 180, 240, 300];
    return (
      <g>
        {angles.map((deg) => {
          const rad = (deg * Math.PI) / 180;
          return (
            <SpitzCharacterSvg
              key={deg}
              x={cx + Math.cos(rad) * r}
              y={cy + Math.sin(rad) * r}
              scale={0.22}
              headOnly
            />
          );
        })}
      </g>
    );
  }

  if (visualType === 'custom') {
    return (
      <g transform={`translate(${cx - 16}, ${cy - 16})`}>
        <path d="M 4 28 L 8 18 L 24 2 L 30 8 L 14 24 Z" fill="#FDE047" stroke="#854D0E" strokeWidth="2" />
      </g>
    );
  }

  return <SpitzCharacterSvg x={cx} y={cy} scale={Math.min(boxW, boxH) / 86} headOnly />;
}

/**
 * STEP 3 Q1 & Q2: 16가지 굿즈 + 상품별 디자인 배치 차이 예시 일러스트
 */
export const GoodsDesignIllustration: React.FC<{
  goodsId: string;
  visualType?: PlacementVisualType;
}> = ({ goodsId, visualType = 'large' }) => {
  const renderProduct = () => {
    switch (goodsId) {
      case 'keyring': {
        return (
          <g>
            <circle cx="60" cy="18" r="8" fill="none" stroke="#94A3B8" strokeWidth="3" />
            <line x1="60" y1="26" x2="60" y2="35" stroke="#94A3B8" strokeWidth="3" />
            {visualType === 'circle' ? (
              <>
                <circle cx="60" cy="68" r="32" fill="#F3E8FF" stroke="#6D28D9" strokeWidth="2.5" />
                <SpitzCharacterSvg x={60} y={70} scale={0.78} headOnly />
              </>
            ) : visualType === 'square' ? (
              <>
                <rect x="28" y="36" width="64" height="64" rx="10" fill="#F3E8FF" stroke="#6D28D9" strokeWidth="2.5" />
                <SpitzCharacterSvg x={60} y={70} scale={0.78} headOnly />
              </>
            ) : (
              <>
                <circle cx="60" cy="68" r="32" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="3 3" />
                <SpitzCharacterSvg x={60} y={68} scale={0.82} />
                {visualType === 'ai' && (
                  <path d="M 94 34 l 3 6 6 2 -6 2 -3 6 -3 -6 -6 -2 6 -2 z" fill="#6D28D9" />
                )}
              </>
            )}
          </g>
        );
      }

      case 'mug': {
        return (
          <g>
            <path d="M 88 42 C 106 42, 106 80, 88 80" fill="none" stroke="#CBD5E1" strokeWidth="8" strokeLinecap="round" />
            <path d="M 88 42 C 106 42, 106 80, 88 80" fill="none" stroke="#64748B" strokeWidth="2" />
            <rect x="24" y="28" width="66" height="68" rx="10" fill="#FFFFFF" stroke="#475569" strokeWidth="2.5" />
            <ellipse cx="57" cy="28" rx="33" ry="6" fill="#F1F5F9" stroke="#475569" strokeWidth="2" />
            {renderPlacedCharacters(visualType, 57, 65, 58, 52)}
          </g>
        );
      }

      case 'ecobag': {
        return (
          <g>
            <path d="M 40 34 C 40 12, 80 12, 80 34" fill="none" stroke="#D6D3D1" strokeWidth="6" strokeLinecap="round" />
            <path d="M 40 34 C 40 12, 80 12, 80 34" fill="none" stroke="#78716C" strokeWidth="1.8" />
            <path d="M 26 34 L 94 34 L 98 98 L 22 98 Z" fill="#FFFFFF" stroke="#78716C" strokeWidth="2.5" strokeLinejoin="round" />
            {renderPlacedCharacters(visualType, 60, 68, 60, 52)}
          </g>
        );
      }

      case 'tshirt': {
        return (
          <g>
            <path
              d="M 42 22 Q 60 32 78 22 L 102 36 L 94 54 L 84 50 L 84 98 L 36 98 L 36 50 L 26 54 L 18 36 Z"
              fill="#FFFFFF"
              stroke="#475569"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            {renderPlacedCharacters(visualType, 60, 65, 44, 54)}
          </g>
        );
      }

      case 'tumbler': {
        return (
          <g>
            <rect x="40" y="16" width="40" height="10" rx="3" fill="#21172E" />
            <path d="M 38 26 L 82 26 L 77 100 L 43 100 Z" fill="#F3E8FF" stroke="#475569" strokeWidth="2.5" strokeLinejoin="round" />
            {renderPlacedCharacters(visualType, 60, 64, 34, 58)}
          </g>
        );
      }

      case 'badge': {
        return (
          <g>
            {visualType === 'square' ? (
              <>
                <rect x="24" y="24" width="72" height="72" rx="10" fill="#F3E8FF" stroke="#6D28D9" strokeWidth="2.8" />
                <SpitzCharacterSvg x={60} y={62} scale={0.85} headOnly />
              </>
            ) : visualType === 'shape' ? (
              <>
                <circle cx="60" cy="60" r="36" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="3 3" />
                <SpitzCharacterSvg x={60} y={60} scale={0.92} />
              </>
            ) : (
              <>
                <circle cx="60" cy="60" r="36" fill="#F3E8FF" stroke="#6D28D9" strokeWidth="3" />
                <SpitzCharacterSvg x={60} y={62} scale={0.88} headOnly />
                {visualType === 'ai' && (
                  <path d="M 92 22 l 3 6 6 2 -6 2 -3 6 -3 -6 -6 -2 6 -2 z" fill="#6D28D9" />
                )}
              </>
            )}
          </g>
        );
      }

      case 'cushion': {
        return (
          <g>
            {visualType === 'shape' ? (
              <>
                <rect x="20" y="20" width="80" height="80" rx="36" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 3" />
                <SpitzCharacterSvg x={60} y={62} scale={1.0} />
              </>
            ) : (
              <>
                <path
                  d="M 22 26 Q 60 18 98 26 Q 104 60 98 94 Q 60 102 22 94 Q 16 60 22 26 Z"
                  fill="#F3E8FF"
                  stroke="#6D28D9"
                  strokeWidth="2.5"
                />
                {renderPlacedCharacters(visualType, 60, 60, 62, 58)}
              </>
            )}
          </g>
        );
      }

      case 'phonecase': {
        return (
          <g>
            <rect x="34" y="14" width="52" height="92" rx="10" fill="#FFFFFF" stroke="#21172E" strokeWidth="2.8" />
            <rect x="40" y="20" width="16" height="16" rx="4" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.5" />
            <circle cx="45" cy="25" r="2.2" fill="#21172E" />
            <circle cx="51" cy="31" r="2.2" fill="#21172E" />
            {renderPlacedCharacters(visualType, 60, 66, 44, 58)}
          </g>
        );
      }

      case 'notebook': {
        return (
          <g>
            <rect x="28" y="16" width="66" height="88" rx="6" fill="#FFFFFF" stroke="#475569" strokeWidth="2.5" />
            {[28, 42, 56, 70, 84].map((ry) => (
              <rect key={ry} x="22" y={ry} width="12" height="4" rx="2" fill="#64748B" />
            ))}
            {renderPlacedCharacters(visualType, 64, 60, 50, 64)}
          </g>
        );
      }

      case 'pencilcase': {
        return (
          <g>
            <rect x="16" y="42" width="88" height="42" rx="12" fill="#F3E8FF" stroke="#6D28D9" strokeWidth="2.5" />
            <line x1="20" y1="50" x2="100" y2="50" stroke="#6D28D9" strokeWidth="2" strokeDasharray="3 2" />
            <circle cx="96" cy="46" r="4" fill="#FACC15" stroke="#854D0E" strokeWidth="1.5" />
            {renderPlacedCharacters(visualType, 60, 68, 66, 28)}
          </g>
        );
      }

      case 'hat': {
        return (
          <g>
            <path d="M 24 68 C 24 30, 96 30, 96 68 Z" fill="#F3E8FF" stroke="#6D28D9" strokeWidth="2.5" />
            <path d="M 20 68 Q 60 82 100 68 L 96 76 Q 60 88 24 76 Z" fill="#C4B5FD" stroke="#6D28D9" strokeWidth="2.2" />
            {renderPlacedCharacters(visualType, 60, 52, 52, 30)}
          </g>
        );
      }

      case 'clock': {
        return (
          <g>
            <circle cx="60" cy="60" r="42" fill="#FFFFFF" stroke="#21172E" strokeWidth="3.5" />
            <circle cx="60" cy="60" r="36" fill="none" stroke="#E2E8F0" strokeWidth="1.5" />
            {renderPlacedCharacters(visualType, 60, 60, 64, 64)}
            <line x1="60" y1="60" x2="60" y2="38" stroke="#21172E" strokeWidth="3" strokeLinecap="round" />
            <line x1="60" y1="60" x2="76" y2="60" stroke="#21172E" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="60" cy="60" r="3.5" fill="#6D28D9" />
          </g>
        );
      }

      case 'plush': {
        return (
          <g>
            <ellipse cx="60" cy="64" rx="34" ry="38" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 3" />
            <SpitzCharacterSvg x={60} y={62} scale={0.96} />
            <rect x="78" y="84" width="12" height="7" rx="2" fill="#F3E8FF" stroke="#6D28D9" strokeWidth="1.5" />
          </g>
        );
      }

      case 'figure': {
        return (
          <g>
            {visualType === 'figure_base' && (
              <>
                <ellipse cx="60" cy="96" rx="30" ry="9" fill="#6D28D9" stroke="#4C1D95" strokeWidth="2" />
                <ellipse cx="60" cy="93" rx="30" ry="7" fill="#C4B5FD" stroke="#4C1D95" strokeWidth="1.5" />
              </>
            )}
            <SpitzCharacterSvg x={60} y={56} scale={0.95} styleVariant="3d" />
          </g>
        );
      }

      case 'mousepad': {
        return (
          <g>
            {visualType === 'shape' ? (
              <>
                <circle cx="60" cy="60" r="38" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 3" />
                <SpitzCharacterSvg x={60} y={60} scale={0.9} />
              </>
            ) : (
              <>
                <rect x="16" y="26" width="88" height="68" rx="12" fill="#F1F5F9" stroke="#475569" strokeWidth="2.5" />
                {renderPlacedCharacters(visualType, 60, 60, 72, 54)}
              </>
            )}
          </g>
        );
      }

      case 'postcard': {
        return (
          <g>
            <rect x="18" y="24" width="84" height="72" rx="6" fill="#FFFFFF" stroke="#475569" strokeWidth="2.5" />
            <rect x="82" y="30" width="14" height="16" rx="2" fill="#F3E8FF" stroke="#6D28D9" strokeWidth="1.5" />
            {renderPlacedCharacters(visualType, 56, 62, 62, 50)}
          </g>
        );
      }

      default: {
        return (
          <g>
            <rect x="22" y="24" width="76" height="72" rx="14" fill="#FFFFFF" stroke="#475569" strokeWidth="2.5" strokeDasharray="4 3" />
            {renderPlacedCharacters(visualType, 60, 60, 62, 54)}
          </g>
        );
      }
    }
  };

  return (
    <svg viewBox="0 0 120 116" className="w-full h-full" aria-hidden="true">
      <rect width="120" height="116" rx="12" fill="#FFF1E6" />
      {renderProduct()}
    </svg>
  );
};

/**
 * STEP 4 Q6: 5가지 소개서 디자인 느낌 예시 (A4 세로형 비율)
 */
export const IntroPosterIllustration: React.FC<{ styleId: IntroStyleId }> = ({ styleId }) => {
  const palette: Record<
    IntroStyleId,
    { bg: string; header: string; accent: string; card: string; text: string }
  > = {
    ai: { bg: '#FFF1E6', header: '#6D28D9', accent: '#A855F7', card: '#FFFFFF', text: '#6D28D9' },
    cute: { bg: '#FFF1F2', header: '#F472B6', accent: '#FDBA74', card: '#FFFFFF', text: '#BE185D' },
    dynamic: { bg: '#EFF6FF', header: '#1D4ED8', accent: '#FACC15', card: '#FFFFFF', text: '#1E3A8A' },
    colorful: { bg: '#FEFCE8', header: '#F97316', accent: '#A855F7', card: '#FFFFFF', text: '#9A3412' },
    clean: { bg: '#F8FAFC', header: '#21172E', accent: '#94A3B8', card: '#FFFFFF', text: '#334155' },
  };

  const c = palette[styleId];

  return (
    <svg
      viewBox="0 0 90 124"
      className="w-full h-full"
      role="img"
      aria-label={`${styleId} 스타일 소개서 레이아웃 예시`}
    >
      <rect x="4" y="4" width="82" height="116" rx="6" fill={c.bg} stroke="#CBD5E1" strokeWidth="1.5" />
      <rect x="10" y="10" width="70" height="14" rx="4" fill={c.header} />
      <rect x="18" y="15" width="54" height="4" rx="2" fill="#FFFFFF" opacity="0.9" />
      <rect x="10" y="29" width="36" height="40" rx="5" fill={c.card} stroke={c.accent} strokeWidth="1.5" />
      <SpitzCharacterSvg x={28} y={50} scale={0.42} />
      <rect x="50" y="30" width="30" height="6" rx="2" fill={c.accent} opacity="0.5" />
      <rect x="50" y="40" width="28" height="4" rx="2" fill={c.text} opacity="0.3" />
      <rect x="50" y="48" width="24" height="4" rx="2" fill={c.text} opacity="0.3" />
      <rect x="50" y="56" width="26" height="4" rx="2" fill={c.text} opacity="0.3" />
      <rect x="10" y="74" width="33" height="22" rx="4" fill={c.card} stroke="#E2E8F0" strokeWidth="1" />
      <SpitzCharacterSvg x={26} y={85} scale={0.22} headOnly />
      <rect x="47" y="74" width="33" height="22" rx="4" fill={c.card} stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="63" cy="85" r="7" fill={c.accent} opacity="0.35" />
      <rect x="10" y="100" width="70" height="14" rx="4" fill={c.card} stroke={c.header} strokeWidth="1" />
      <rect x="16" y="105" width="58" height="4" rx="2" fill={c.text} opacity="0.35" />
    </svg>
  );
};

/**
 * 상단 STEP 탭 전용 직관적 미니 일러스트 아이콘
 */
export const StepTabIllustration: React.FC<{ step: 1 | 2 | 3 | 4 }> = ({ step }) => {
  if (step === 1) {
    return (
      <svg viewBox="0 0 40 40" className="w-8 h-8 shrink-0" aria-hidden="true">
        <rect width="40" height="40" rx="10" fill="#FFF1E6" />
        <SpitzCharacterSvg x={20} y={22} scale={0.42} headOnly />
      </svg>
    );
  }
  if (step === 2) {
    return (
      <svg viewBox="0 0 40 40" className="w-8 h-8 shrink-0" aria-hidden="true">
        <rect width="40" height="40" rx="10" fill="#FFF1E6" />
        <circle cx="13" cy="14" r="6" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="1.2" />
        <circle cx="27" cy="14" r="6" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="1.2" />
        <circle cx="13" cy="27" r="6" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="1.2" />
        <circle cx="27" cy="27" r="6" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="1.2" />
        <circle cx="13" cy="14" r="2" fill="#21172E" />
        <circle cx="27" cy="14" r="2" fill="#21172E" />
        <circle cx="13" cy="27" r="2" fill="#21172E" />
        <circle cx="27" cy="27" r="2" fill="#21172E" />
      </svg>
    );
  }
  if (step === 3) {
    return (
      <svg viewBox="0 0 40 40" className="w-8 h-8 shrink-0" aria-hidden="true">
        <rect width="40" height="40" rx="10" fill="#FFF1E6" />
        <rect x="11" y="13" width="16" height="17" rx="3" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="1.8" />
        <path d="M 27 17 C 32 17, 32 25, 27 25" fill="none" stroke="#6D28D9" strokeWidth="2" />
        <circle cx="19" cy="21" r="4" fill="#38BDF8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 40 40" className="w-8 h-8 shrink-0" aria-hidden="true">
      <rect width="40" height="40" rx="10" fill="#FFF1E6" />
      <rect x="10" y="7" width="20" height="26" rx="3" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="1.8" />
      <rect x="13" y="11" width="14" height="4" rx="1.5" fill="#6D28D9" />
      <rect x="13" y="18" width="14" height="6" rx="1.5" fill="#F3E8FF" />
      <rect x="13" y="26" width="10" height="3" rx="1.5" fill="#DDD6FE" />
    </svg>
  );
};
