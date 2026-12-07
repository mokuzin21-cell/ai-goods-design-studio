import React, { useState } from 'react';
import { Check, Sparkles, X } from 'lucide-react';
import {
  ART_STYLE_OPTIONS,
  CHARACTER_NAME_EXAMPLES,
  CHARACTER_OUTPUT_FORMAT_OPTIONS,
  COLOR_OPTIONS,
  FEATURE_CATEGORIES,
  MATERIAL_EXAMPLES,
  MOOD_OPTIONS,
} from '../data/studioData';
import { ArtStyleId, CharacterOutputFormat, MoodId, Step1State } from '../types';
import { generateStep1Prompt } from '../utils/promptGenerators';
import { PromptActionBar, SectionCard, StepHeaderBanner, VisualSelectCard } from './CommonUI';
import {
  FeatureIllustration,
  MaterialMiniIllustration,
} from './illustrations/SpitzIllustrations';

import q8RoundShapeImg from '../assets/images/q8_round_shape_1796644914671.jpg';
import q8SparklingBodyImg from '../assets/images/q8_sparkling_body_1796644915237.jpg';
import q8SpecialPatternImg from '../assets/images/q8_special_pattern_1796644915566.jpg';
import q8TransparentBodyImg from '../assets/images/q8_transparent_body_1796644915328.jpg';

const BASE_URL = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

const MOOD_IMAGE_PATHS: Record<MoodId, string> = {
  cute: `${BASE_URL}assets/aistudio/q6_cute_d883a8de.png`,
  cool: `${BASE_URL}assets/aistudio/q6_cool_1b5ebd86.png`,
  funny: `${BASE_URL}assets/aistudio/q6_funny_82dcf28f.png`,
  brave: `${BASE_URL}assets/aistudio/q6_brave_0379975d.png`,
  mysterious: `${BASE_URL}assets/aistudio/q6_mysterious_c5ab095f.png`,
  spooky: `${BASE_URL}assets/aistudio/q6_spooky_9a1b6ac2.png`,
};

const FEATURE_IMAGE_PATHS: Record<string, string> = {
  헤드폰: `${BASE_URL}assets/aistudio/q8_headphones_3e97a1cc.png`,
  안경: `${BASE_URL}assets/aistudio/q8_glasses_d5102206.png`,
  모자: `${BASE_URL}assets/aistudio/q8_hat_063153e8.png`,
  리본: `${BASE_URL}assets/aistudio/q8_ribbon_85d5b4f5.png`,
  왕관: `${BASE_URL}assets/aistudio/q8_crown_924d8380.png`,
  망토: `${BASE_URL}assets/aistudio/q8_cape_f1ff7c7e.png`,
  목도리: `${BASE_URL}assets/aistudio/q8_scarf_470491d3.png`,
  후드티: `${BASE_URL}assets/aistudio/q8_hoodie_3fffabcd.png`,
  우주복: `${BASE_URL}assets/aistudio/q8_spacesuit_82605ac7.png`,
  '큰 눈': `${BASE_URL}assets/aistudio/q8_big_eyes_85f69012.png`,
  '긴 귀': `${BASE_URL}assets/aistudio/q8_long_ears_2f28e45e.png`,
  '복슬복슬한 털': `${BASE_URL}assets/aistudio/q8_fluffy_fur_e52a8217.png`,
  '작은 날개': `${BASE_URL}assets/aistudio/q8_small_wings_50bd71fb.png`,
  '동글동글한 모양': q8RoundShapeImg,
  '반짝이는 몸': q8SparklingBodyImg,
  '특별한 무늬': q8SpecialPatternImg,
  '투명한 몸': q8TransparentBodyImg,
  마이크: `${BASE_URL}assets/aistudio/q8_microphone_811b64f8.png`,
  악기: `${BASE_URL}assets/aistudio/q8_instrument_bc025ca6.png`,
  게임기: `${BASE_URL}assets/aistudio/q8_game_console_54a04786.png`,
  '마법 지팡이': `${BASE_URL}assets/aistudio/q8_magic_wand_d59ddc74.png`,
};

const ART_STYLE_IMAGE_PATHS: Record<ArtStyleId, string> = {
  '3d': `${BASE_URL}assets/aistudio/q9_3d_animation_97c08821.png`,
  webtoon: `${BASE_URL}assets/aistudio/q9_webtoon_109cb2ab.png`,
  chibi: `${BASE_URL}assets/aistudio/q9_chibi_d2a5affb.png`,
  game2d: `${BASE_URL}assets/aistudio/q9_2d_game_e0998664.png`,
  pixel: `${BASE_URL}assets/aistudio/q9_pixel_art_06768831.png`,
  watercolor: `${BASE_URL}assets/aistudio/q9_watercolor_10475ff7.png`,
};

const STEP1_COMPLETE_EXAMPLE_IMAGE_PATH = `${BASE_URL}assets/aistudio/step1_complete_example.png_7fcddcc4.png`;

const OUTPUT_FORMAT_IMAGE_PATHS: Record<CharacterOutputFormat, string> = {
  single: `${BASE_URL}assets/aistudio/format_single_character_5acde7ed.png`,
  sheet: `${BASE_URL}assets/aistudio/format_character_sheet.png_8062efd9.png`,
};

interface Step1CharacterProps {
  state: Step1State;
  onChange: (next: Step1State) => void;
  onResetStep: () => void;
  onNextStep: () => void;
}

export const Step1Character: React.FC<Step1CharacterProps> = ({
  state,
  onChange,
  onResetStep,
  onNextStep,
}) => {
  const [colorLimitMessage, setColorLimitMessage] = useState<string>('');

  const handleMaterialExampleClick = (example: string) => {
    const m1 = state.material1.trim();
    const m2 = state.material2.trim();

    if (m1 === example) {
      onChange({ ...state, material1: m2, material2: '' });
      return;
    }
    if (m2 === example) {
      onChange({ ...state, material2: '' });
      return;
    }
    if (!m1) {
      onChange({ ...state, material1: example });
    } else if (!m2) {
      onChange({ ...state, material2: example });
    } else {
      onChange({ ...state, material2: example });
    }
  };

  const handleSelectAiColor = () => {
    setColorLimitMessage('');
    onChange({
      ...state,
      colorMode: 'ai',
      colors: [],
    });
  };

  const handleToggleColor = (colorName: string) => {
    setColorLimitMessage('');
    if (state.colorMode === 'ai') {
      onChange({
        ...state,
        colorMode: 'custom',
        colors: [colorName],
      });
      return;
    }

    const exists = state.colors.includes(colorName);
    if (exists) {
      const nextColors = state.colors.filter((c) => c !== colorName);
      onChange({
        ...state,
        colorMode: 'custom',
        colors: nextColors,
      });
    } else {
      if (state.colors.length >= 3) {
        setColorLimitMessage(
          '색상은 최대 3가지까지만 고를 수 있어요! 다른 색을 한 번 더 눌러 해제한 뒤 골라 보세요.'
        );
        return;
      }
      onChange({
        ...state,
        colorMode: 'custom',
        colors: [...state.colors, colorName],
      });
    }
  };

  const handleToggleFeature = (featureId: string) => {
    const exists = state.features.includes(featureId);
    const nextFeatures = exists
      ? state.features.filter((f) => f !== featureId)
      : [...state.features, featureId];
    onChange({
      ...state,
      noFeatures: false,
      features: nextFeatures,
    });
  };

  const handleToggleCustomFeature = () => {
    onChange({
      ...state,
      noFeatures: false,
      customFeatureEnabled: !state.customFeatureEnabled,
    });
  };

  const handleSelectNoFeatures = () => {
    const nextNo = !state.noFeatures;
    onChange({
      ...state,
      noFeatures: nextNo,
      features: nextNo ? [] : state.features,
      customFeatureEnabled: nextNo ? false : state.customFeatureEnabled,
      customFeatureText: nextNo ? '' : state.customFeatureText,
    });
  };

  const handleSelectMood = (moodId: MoodId) => {
    onChange({
      ...state,
      mood: state.mood === moodId ? '' : moodId,
    });
  };

  const handleSelectArtStyle = (styleId: ArtStyleId) => {
    onChange({
      ...state,
      artStyle: state.artStyle === styleId ? '' : styleId,
    });
  };

  const handleSelectOutputFormat = (outputFormat: CharacterOutputFormat) => {
    onChange({
      ...state,
      outputFormat,
    });
  };

  const isSheetFormat = state.outputFormat === 'sheet';
  const promptText = generateStep1Prompt(state);
  const canCopy = Boolean(state.material1.trim());

  return (
    <div className="space-y-6">
      <StepHeaderBanner
        stepNumber={1}
        subtitle="캐릭터 디자인"
        title="나만의 캐릭터 디자인하기"
        description="내가 좋아하는 것을 나만의 특별한 캐릭터로 만들어요!"
        onResetStep={onResetStep}
        heroShowcase={
          <figure className="w-[240px] sm:w-[260px] lg:w-[280px] rounded-2xl border border-orange-200/90 bg-[#FFF1E6] p-2 text-center shadow-xs">
            <div className="w-full aspect-square overflow-hidden rounded-xl bg-white flex items-center justify-center">
              <img
                src={STEP1_COMPLETE_EXAMPLE_IMAGE_PATH}
                alt="완성 예시 캐릭터"
                className="w-full h-full object-contain block"
              />
            </div>
            <figcaption className="mt-2 pb-0.5 text-sm sm:text-base font-extrabold text-[#21172E]">
              완성 예시
            </figcaption>
          </figure>
        }
      />

      {/* Q1. 무엇을 캐릭터로 만들까요? */}
      <SectionCard
        title="Q1. 무엇을 캐릭터로 만들까요?"
        description="캐릭터로 만들고 싶은 동물, 과일, 장소 등을 골라요. 아래 예시를 누르거나 직접 적어도 돼요."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="step1-material-1"
              className="block text-sm font-bold text-[#21172E] mb-1.5"
            >
              첫 번째 소재 <span className="text-[#6D28D9]">(필수)</span>
            </label>
            <div className="relative">
              <input
                id="step1-material-1"
                type="text"
                value={state.material1}
                onChange={(e) => onChange({ ...state, material1: e.target.value })}
                placeholder="예: 하얀색 스피츠"
                className="w-full rounded-xl border-2 border-purple-200 bg-white px-4 py-3 pr-10 text-base font-medium text-[#21172E] placeholder:text-slate-400 focus:border-[#6D28D9] focus:outline-none focus:ring-4 focus:ring-[#6D28D9]/20"
              />
              {state.material1 && (
                <button
                  type="button"
                  onClick={() => onChange({ ...state, material1: '' })}
                  aria-label="첫 번째 소재 지우기"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-500 hover:text-[#21172E] hover:bg-[#F3E8FF]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="step1-material-2"
              className="block text-sm font-bold text-[#21172E] mb-1.5"
            >
              두 번째 소재 <span className="text-[#5A4B6C] font-normal">(선택 사항)</span>
            </label>
            <div className="relative">
              <input
                id="step1-material-2"
                type="text"
                value={state.material2}
                onChange={(e) => onChange({ ...state, material2: e.target.value })}
                placeholder="예: 우주 (안 써도 괜찮아요)"
                className="w-full rounded-xl border-2 border-purple-200 bg-white px-4 py-3 pr-10 text-base font-medium text-[#21172E] placeholder:text-slate-400 focus:border-[#6D28D9] focus:outline-none focus:ring-4 focus:ring-[#6D28D9]/20"
              />
              {state.material2 && (
                <button
                  type="button"
                  onClick={() => onChange({ ...state, material2: '' })}
                  aria-label="두 번째 소재 지우기"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-500 hover:text-[#21172E] hover:bg-[#F3E8FF]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="mt-4">
          <p className="text-sm font-semibold text-[#4A3B5C] mb-2.5">
            눌러서 바로 넣기 (소재 예시):
          </p>
          <div className="flex flex-wrap gap-2.5">
            {MATERIAL_EXAMPLES.map((example) => {
              const isSelected =
                state.material1.trim() === example || state.material2.trim() === example;
              return (
                <button
                  key={example}
                  type="button"
                  onClick={() => handleMaterialExampleClick(example)}
                  aria-pressed={isSelected}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm sm:text-base font-bold transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6D28D9]/45 ${
                    isSelected
                      ? 'bg-[#F3E8FF] text-[#4C1D95] border-2 border-[#6D28D9] shadow-xs'
                      : 'bg-white text-[#21172E] border border-purple-200 hover:border-[#6D28D9]/70 hover:bg-[#F3E8FF]/40'
                  }`}
                >
                  <MaterialMiniIllustration material={example} />
                  <span>{example}</span>
                  {isSelected && <Check className="w-4 h-4 text-[#6D28D9] stroke-[3]" />}
                </button>
              );
            })}
          </div>
        </div>
      </SectionCard>

      {/* Q2. 내 캐릭터의 이름은 무엇인가요? */}
      <SectionCard
        title="Q2. 내 캐릭터의 이름은 무엇인가요?"
        description="이름이 아직 생각나지 않으면 나중에 정해도 돼요."
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="w-full sm:max-w-xs relative">
            <label htmlFor="step1-char-name" className="sr-only">
              캐릭터 이름 입력
            </label>
            <input
              id="step1-char-name"
              type="text"
              value={state.characterName}
              onChange={(e) => onChange({ ...state, characterName: e.target.value })}
              placeholder="예: 구름이 (비워 두어도 돼요)"
              className="w-full rounded-xl border-2 border-purple-200 bg-white px-4 py-2.5 pr-10 text-base font-medium text-[#21172E] placeholder:text-slate-400 focus:border-[#6D28D9] focus:outline-none focus:ring-4 focus:ring-[#6D28D9]/20"
            />
            {state.characterName && (
              <button
                type="button"
                onClick={() => onChange({ ...state, characterName: '' })}
                aria-label="캐릭터 이름 지우기"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-500 hover:text-[#21172E] hover:bg-[#F3E8FF]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-[#4A3B5C]">예시:</span>
            {CHARACTER_NAME_EXAMPLES.map((nameEx) => {
              const isSelected = state.characterName.trim() === nameEx;
              return (
                <button
                  key={nameEx}
                  type="button"
                  onClick={() =>
                    onChange({
                      ...state,
                      characterName: isSelected ? '' : nameEx,
                    })
                  }
                  aria-pressed={isSelected}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6D28D9]/45 ${
                    isSelected
                      ? 'bg-[#F3E8FF] text-[#4C1D95] border-2 border-[#6D28D9]'
                      : 'bg-white text-[#21172E] border border-purple-200 hover:border-[#6D28D9]/70 hover:bg-[#F3E8FF]/40'
                  }`}
                >
                  {isSelected && <Check className="w-3.5 h-3.5 text-[#6D28D9] stroke-[3]" />}
                  <span>{nameEx}</span>
                </button>
              );
            })}
          </div>
        </div>
      </SectionCard>

      {/* Q3. 내 캐릭터는 어떤 성격인가요? */}
      <SectionCard
        title="Q3. 내 캐릭터는 어떤 성격인가요?"
        description="내 말로 짧게 적어 보세요. 적지 않고 넘어가도 괜찮아요."
      >
        <div className="max-w-xl">
          <label htmlFor="step1-personality" className="sr-only">
            내 캐릭터는 어떤 성격인가요?
          </label>
          <div className="relative">
            <input
              id="step1-personality"
              type="text"
              value={state.personality}
              onChange={(e) => onChange({ ...state, personality: e.target.value })}
              placeholder="캐릭터의 성격을 짧게 적어 보세요 (비워 두어도 돼요)"
              className="w-full rounded-xl border-2 border-purple-200 bg-white px-4 py-3 pr-10 text-base font-medium text-[#21172E] placeholder:text-slate-400 focus:border-[#6D28D9] focus:outline-none focus:ring-4 focus:ring-[#6D28D9]/20"
            />
            {state.personality && (
              <button
                type="button"
                onClick={() => onChange({ ...state, personality: '' })}
                aria-label="캐릭터 성격 지우기"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-500 hover:text-[#21172E] hover:bg-[#F3E8FF]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <p className="mt-2 text-sm text-[#5A4B6C]">
            입력 예시: 명랑해요, 다정해요, 호기심이 많아요
          </p>
        </div>
      </SectionCard>

      {/* Q4. 내 캐릭터는 무엇을 잘하거나 좋아하나요? */}
      <SectionCard
        title="Q4. 내 캐릭터는 무엇을 잘하거나 좋아하나요?"
        description="잘하거나 좋아하는 것을 짧게 적어 보세요. 비워 두어도 돼요."
      >
        <div className="max-w-xl">
          <label htmlFor="step1-trait" className="sr-only">
            내 캐릭터는 무엇을 잘하거나 좋아하나요?
          </label>
          <div className="relative">
            <input
              id="step1-trait"
              type="text"
              value={state.trait}
              onChange={(e) => onChange({ ...state, trait: e.target.value })}
              placeholder="잘하거나 좋아하는 것을 짧게 적어 보세요 (비워 두어도 돼요)"
              className="w-full rounded-xl border-2 border-purple-200 bg-white px-4 py-3 pr-10 text-base font-medium text-[#21172E] placeholder:text-slate-400 focus:border-[#6D28D9] focus:outline-none focus:ring-4 focus:ring-[#6D28D9]/20"
            />
            {state.trait && (
              <button
                type="button"
                onClick={() => onChange({ ...state, trait: '' })}
                aria-label="잘하거나 좋아하는 것 지우기"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-500 hover:text-[#21172E] hover:bg-[#F3E8FF]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <p className="mt-2 text-sm text-[#5A4B6C]">
            입력 예시: 춤을 잘 춰요, 빛을 좋아해요
          </p>
        </div>
      </SectionCard>

      {/* Q5. 내 캐릭터는 어떤 특별한 힘이 있나요? */}
      <SectionCard
        title="Q5. 내 캐릭터는 어떤 특별한 힘이 있나요?"
        description="특별한 능력이나 마법이 있는지 적어 보세요. 없거나 비워 두어도 괜찮아요."
      >
        <div className="max-w-xl">
          <label htmlFor="step1-special-power" className="sr-only">
            내 캐릭터는 어떤 특별한 힘이 있나요?
          </label>
          <div className="relative">
            <input
              id="step1-special-power"
              type="text"
              value={state.specialPower}
              onChange={(e) => onChange({ ...state, specialPower: e.target.value })}
              placeholder="특별한 힘을 짧게 적어 보세요 (비워 두어도 돼요)"
              className="w-full rounded-xl border-2 border-purple-200 bg-white px-4 py-3 pr-10 text-base font-medium text-[#21172E] placeholder:text-slate-400 focus:border-[#6D28D9] focus:outline-none focus:ring-4 focus:ring-[#6D28D9]/20"
            />
            {state.specialPower && (
              <button
                type="button"
                onClick={() => onChange({ ...state, specialPower: '' })}
                aria-label="특별한 힘 지우기"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-500 hover:text-[#21172E] hover:bg-[#F3E8FF]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <p className="mt-2 text-sm text-[#5A4B6C]">
            입력 예시: 눈꽃을 만들어요, 동물과 말해요, 특별한 힘은 없어요
          </p>
        </div>
      </SectionCard>

      {/* Q6. 어떤 느낌으로 그릴까요? (PC 3열 × 2행, 모바일 2열) */}
      <SectionCard
        title="Q6. 어떤 느낌으로 그릴까요?"
        description="표정과 자세를 보고 원하는 느낌 하나를 고르거나, 고르지 않고 넘어가도 괜찮아요."
      >
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5">
          {MOOD_OPTIONS.map((mood) => {
            const isSelected = state.mood === mood.id;
            return (
              <button
                key={mood.id}
                type="button"
                onClick={() => handleSelectMood(mood.id)}
                aria-pressed={isSelected}
                aria-label={mood.label}
                className={`group relative flex flex-col items-center text-center rounded-2xl p-1.5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6D28D9]/45 focus-visible:border-[#6D28D9] ${
                  isSelected
                    ? 'bg-[#F3E8FF] border-2 border-[#6D28D9] shadow-sm'
                    : 'bg-white border border-purple-200 hover:border-[#6D28D9]/70 hover:bg-[#F3E8FF]/40'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-2.5 right-2.5 z-10 w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                    isSelected
                      ? 'bg-[#6D28D9] text-white shadow-xs'
                      : 'bg-white/95 text-transparent border border-purple-300 group-hover:border-[#6D28D9]'
                  }`}
                >
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </span>

                <div className="w-full aspect-square rounded-xl overflow-hidden bg-white flex items-center justify-center">
                  <img
                    src={MOOD_IMAGE_PATHS[mood.id]}
                    alt={`${mood.label} 느낌 예시 캐릭터`}
                    className="w-full h-full object-contain block"
                  />
                </div>

                <span
                  className={`mt-1.5 pb-0.5 text-sm sm:text-base font-bold leading-snug break-keep ${
                    isSelected ? 'text-[#4C1D95]' : 'text-[#21172E]'
                  }`}
                >
                  {mood.label}
                </span>
              </button>
            );
          })}
        </div>
      </SectionCard>

      {/* Q7. 내 캐릭터에 어떤 색을 쓰고 싶나요? */}
      <SectionCard
        title="Q7. 내 캐릭터에 어떤 색을 쓰고 싶나요?"
        description="캐릭터에 넣고 싶은 색을 최대 3가지 골라요. 색을 AI가 정해 주길 원하면 ‘AI에게 맡기기’를 눌러요."
        rightSlot={
          <span className="text-sm sm:text-base font-bold text-[#6D28D9] tabular-nums">
            {state.colorMode === 'ai'
              ? 'AI에게 맡기기 선택됨'
              : `선택한 색상: ${state.colors.length} / 3개`}
          </span>
        }
      >
        <div className="mb-4">
          <button
            type="button"
            onClick={handleSelectAiColor}
            aria-pressed={state.colorMode === 'ai'}
            className={`inline-flex items-center gap-2.5 px-5 py-3 rounded-xl font-bold text-base transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6D28D9]/45 ${
              state.colorMode === 'ai'
                ? 'bg-[#F3E8FF] text-[#4C1D95] border-2 border-[#6D28D9] shadow-xs'
                : 'bg-white text-[#21172E] border border-purple-200 hover:border-[#6D28D9]/70 hover:bg-[#F3E8FF]/40'
            }`}
          >
            <Sparkles className="w-5 h-5 text-[#6D28D9]" />
            <span>AI에게 맡기기</span>
            {state.colorMode === 'ai' && <Check className="w-4 h-4 text-[#6D28D9] stroke-[3]" />}
          </button>
        </div>

        {colorLimitMessage && (
          <p
            role="status"
            className="mb-3 rounded-xl bg-[#FFF1E6] border border-amber-300 px-4 py-2.5 text-sm font-semibold text-[#21172E]"
          >
            {colorLimitMessage}
          </p>
        )}

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3.5">
          {COLOR_OPTIONS.map((color) => {
            const isSelected = state.colorMode === 'custom' && state.colors.includes(color.id);
            return (
              <button
                key={color.id}
                type="button"
                onClick={() => handleToggleColor(color.id)}
                aria-pressed={isSelected}
                aria-label={`${color.name} ${isSelected ? '선택됨' : ''}`}
                className={`relative flex flex-col items-center gap-2.5 rounded-2xl p-3.5 transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6D28D9]/45 ${
                  isSelected
                    ? 'bg-[#F3E8FF] border-2 border-[#6D28D9] shadow-sm'
                    : 'bg-white border border-purple-200 hover:border-[#6D28D9]/70 hover:bg-[#F3E8FF]/30'
                }`}
              >
                {/* 우측 상단 체크 표시 (테두리 + 체크 동시 제공) */}
                <span
                  aria-hidden="true"
                  className={`absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center ${
                    isSelected
                      ? 'bg-[#6D28D9] text-white'
                      : 'bg-white text-transparent border border-purple-300'
                  }`}
                >
                  <Check className="w-3 h-3 stroke-[3]" />
                </span>

                <span
                  aria-hidden="true"
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center transition-transform ${
                    color.needsBorder ? 'border-2 border-slate-300' : 'border border-black/10'
                  } ${isSelected ? 'scale-105 ring-2 ring-[#6D28D9]/30' : ''}`}
                  style={{ backgroundColor: color.hex }}
                >
                  {isSelected && (
                    <Check
                      className={`w-6 h-6 stroke-[3] ${
                        color.id === '흰색' || color.id === '노란색'
                          ? 'text-[#21172E]'
                          : 'text-white'
                      }`}
                    />
                  )}
                </span>
                <span
                  className={`text-base sm:text-lg font-bold ${
                    isSelected ? 'text-[#4C1D95]' : 'text-[#21172E]'
                  }`}
                >
                  {color.name}
                </span>
              </button>
            );
          })}
        </div>
      </SectionCard>

      {/* Q8. 어떤 모습으로 꾸밀까요? */}
      <SectionCard
        title="Q8. 어떤 모습으로 꾸밀까요?"
        description="캐릭터를 특별하게 만들어 줄 특징과 소품을 골라요."
      >
        <div className="space-y-6">
          {FEATURE_CATEGORIES.map((category) => (
            <div key={category.id}>
              <h3 className="text-base sm:text-lg font-bold text-[#21172E] mb-2.5">
                {category.label}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
                {category.items.map((item) => {
                  const isSelected = !state.noFeatures && state.features.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleToggleFeature(item.id)}
                      aria-pressed={isSelected}
                      aria-label={item.label}
                      className={`group relative flex flex-col items-center text-center rounded-2xl p-1.5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6D28D9]/45 focus-visible:border-[#6D28D9] ${
                        isSelected
                          ? 'bg-[#F3E8FF] border-2 border-[#6D28D9] shadow-sm'
                          : 'bg-white border border-purple-200 hover:border-[#6D28D9]/70 hover:bg-[#F3E8FF]/40'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute top-2.5 right-2.5 z-10 w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                          isSelected
                            ? 'bg-[#6D28D9] text-white shadow-xs'
                            : 'bg-white/95 text-transparent border border-purple-300 group-hover:border-[#6D28D9]'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>

                      <div className="w-full aspect-square rounded-xl overflow-hidden bg-white flex items-center justify-center">
                        <img
                          src={FEATURE_IMAGE_PATHS[item.id]}
                          alt={item.label}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain block"
                        />
                      </div>

                      <span
                        className={`mt-1.5 pb-0.5 text-sm sm:text-base font-bold leading-snug break-keep ${
                          isSelected ? 'text-[#4C1D95]' : 'text-[#21172E]'
                        }`}
                      >
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {/* 기타 */}
          <div>
            <h3 className="text-base sm:text-lg font-bold text-[#21172E] mb-2.5">기타</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
              <VisualSelectCard
                selected={!state.noFeatures && state.customFeatureEnabled}
                onClick={handleToggleCustomFeature}
                label="직접 입력"
                largeVisual
                visual={<FeatureIllustration featureId="직접 입력" />}
              />
              <VisualSelectCard
                selected={state.noFeatures}
                onClick={handleSelectNoFeatures}
                label="추가하지 않기"
                largeVisual
                visual={<FeatureIllustration featureId="추가하지 않기" />}
              />
            </div>

            {!state.noFeatures && state.customFeatureEnabled && (
              <div className="mt-3 max-w-md">
                <label
                  htmlFor="step1-custom-feature"
                  className="block text-sm font-bold text-[#21172E] mb-1"
                >
                  직접 생각한 생김새나 꾸미기 요소를 적어 주세요
                </label>
                <input
                  id="step1-custom-feature"
                  type="text"
                  value={state.customFeatureText}
                  onChange={(e) =>
                    onChange({ ...state, customFeatureText: e.target.value })
                  }
                  placeholder="예: 별 모양 꼬리가 있어요, 별 모양 목걸이"
                  className="w-full rounded-xl border-2 border-[#6D28D9] bg-white px-4 py-2.5 text-base font-medium text-[#21172E] focus:outline-none focus:ring-4 focus:ring-[#6D28D9]/20"
                />
              </div>
            )}
          </div>
        </div>
      </SectionCard>

      {/* Q9. 어떤 그림 스타일로 만들까요? (PC 3열 × 2행, 모바일 2열) */}
      <SectionCard
        title="Q9. 어떤 그림 스타일로 만들까요?"
        description="똑같은 캐릭터 전신 그림을 보고 마음에 드는 그림 스타일 하나를 골라 보세요."
      >
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5">
          {ART_STYLE_OPTIONS.map((style) => {
            const isSelected = state.artStyle === style.id;
            return (
              <button
                key={style.id}
                type="button"
                onClick={() => handleSelectArtStyle(style.id)}
                aria-pressed={isSelected}
                aria-label={style.label}
                className={`group relative flex flex-col items-center text-center rounded-2xl p-1.5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6D28D9]/45 focus-visible:border-[#6D28D9] ${
                  isSelected
                    ? 'bg-[#F3E8FF] border-2 border-[#6D28D9] shadow-sm'
                    : 'bg-white border border-purple-200 hover:border-[#6D28D9]/70 hover:bg-[#F3E8FF]/40'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-2.5 right-2.5 z-10 w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                    isSelected
                      ? 'bg-[#6D28D9] text-white shadow-xs'
                      : 'bg-white/95 text-transparent border border-purple-300 group-hover:border-[#6D28D9]'
                  }`}
                >
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </span>

                <div className="w-full aspect-square rounded-xl overflow-hidden bg-white flex items-center justify-center">
                  <img
                    src={ART_STYLE_IMAGE_PATHS[style.id]}
                    alt={style.label}
                    className="w-full h-full object-contain block"
                  />
                </div>

                <span
                  className={`mt-1.5 pb-0.5 text-sm sm:text-base font-bold leading-snug break-keep ${
                    isSelected ? 'text-[#4C1D95]' : 'text-[#21172E]'
                  }`}
                >
                  {style.label}
                </span>
              </button>
            );
          })}
        </div>
      </SectionCard>

      {/* 어떤 형태로 만들까요? */}
      <SectionCard
        title="어떤 형태로 만들까요?"
        description="처음에 만들 캐릭터 그림 구성을 하나 골라 주세요. 선택한 그림 스타일이 적용돼요."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CHARACTER_OUTPUT_FORMAT_OPTIONS.map((opt) => {
            const isSelected = (state.outputFormat || 'single') === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleSelectOutputFormat(opt.id)}
                aria-pressed={isSelected}
                aria-label={opt.label}
                className={`group relative flex flex-col items-center text-center rounded-2xl p-1.5 sm:p-2 transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6D28D9]/45 focus-visible:border-[#6D28D9] ${
                  isSelected
                    ? 'bg-[#F3E8FF] border-2 border-[#6D28D9] shadow-sm'
                    : 'bg-white border border-purple-200 hover:border-[#6D28D9]/70 hover:bg-[#F3E8FF]/40'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-2.5 right-2.5 z-10 w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                    isSelected
                      ? 'bg-[#6D28D9] text-white shadow-xs'
                      : 'bg-white/95 text-transparent border border-purple-300 group-hover:border-[#6D28D9]'
                  }`}
                >
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </span>

                <div className="w-full aspect-square rounded-xl overflow-hidden bg-white flex items-center justify-center">
                  <img
                    src={OUTPUT_FORMAT_IMAGE_PATHS[opt.id]}
                    alt={opt.label}
                    className="w-full h-full object-contain block"
                  />
                </div>

                <span
                  className={`mt-2.5 text-lg sm:text-xl font-extrabold leading-snug break-keep ${
                    isSelected ? 'text-[#4C1D95]' : 'text-[#21172E]'
                  }`}
                >
                  {opt.label}
                </span>
                <span
                  className={`mt-1 pb-1 px-2 text-sm sm:text-base leading-relaxed break-keep ${
                    isSelected ? 'text-[#4C1D95]' : 'text-[#4A3B5C]'
                  }`}
                >
                  {opt.description}
                </span>
              </button>
            );
          })}
        </div>

        {isSheetFormat && (
          <div className="mt-4 rounded-xl bg-[#FFF1E6] border border-orange-200/90 px-4 py-3 text-sm sm:text-base text-[#21172E] leading-relaxed">
            STEP 2·3에서 정면 이미지가 필요하면 설정집에서 앞모습 부분을 잘라 사용하세요.
          </div>
        )}
      </SectionCard>

      <PromptActionBar
        promptText={promptText}
        canCopy={canCopy}
        disabledReason="Q1에서 첫 번째 소재를 입력하거나 선택하면 프롬프트를 복사할 수 있어요."
        copySuccessMessage={
          isSheetFormat
            ? '복사했어요! ChatGPT에 붙여넣어 캐릭터 설정집 이미지를 만들어 보세요.'
            : '복사했어요! ChatGPT에 붙여넣어 캐릭터 이미지를 만들어 보세요.'
        }
        nextStepLabel="다음 단계 (STEP 2)"
        onNextStep={onNextStep}
      />
    </div>
  );
};
