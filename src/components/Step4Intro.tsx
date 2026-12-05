import React, { useState } from 'react';
import { Check, Edit3, Plus, RefreshCw, X } from 'lucide-react';
import {
  ART_STYLE_OPTIONS,
  CREATE_REASON_OPTIONS,
  FAVORITE_REASON_OPTIONS,
  GIFT_RECIPIENT_OPTIONS,
  GOODS_DEFINITIONS,
  INTRO_STYLE_OPTIONS,
  MOOD_OPTIONS,
} from '../data/studioData';
import { IntroStyleId, Step4GoodsEntry, Step4State, StudioAppState } from '../types';
import {
  generateStep4ImagePrompt,
  generateStep4TextOnlyPrompt,
  getGoodsDesignShortLabel,
  getStep1FeaturesList,
} from '../utils/promptGenerators';
import { PromptActionBar, SectionCard, StepHeaderBanner } from './CommonUI';
import { GoodsDesignIllustration } from './illustrations/SpitzIllustrations';

const BASE_URL = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

const STEP4_Q1_IMAGE_PATHS: Record<string, string> = {
  '내가 좋아해서': `${BASE_URL}assets/aistudio/step4_q1_like_b159205f.png`,
  '귀여워서': `${BASE_URL}assets/aistudio/step4_q1_cute_fffe097c.png`,
  '멋있어서': `${BASE_URL}assets/aistudio/step4_q1_cool_dd57cbcf.png`,
  '특별한 캐릭터를 만들고 싶어서': `${BASE_URL}assets/aistudio/step4_q1_special_bfe1e8f1.png`,
  '재미있을 것 같아서': `${BASE_URL}assets/aistudio/step4_q1_fun_cceb55b8.png`,
  '상상 속 캐릭터를 만들고 싶어서': `${BASE_URL}assets/aistudio/step4_q1_imagination_979dc88c.png`,
};

const STEP4_Q4_IMAGE_PATHS: Record<string, string> = {
  '귀여워서': `${BASE_URL}assets/aistudio/step4_q4_cute_96b024c2.png`,
  '멋있어서': `${BASE_URL}assets/aistudio/step4_q4_cool_1a20e325.png`,
  '색상이 예뻐서': `${BASE_URL}assets/aistudio/step4_q4_pretty_colors_6700bae6.png`,
  '캐릭터가 잘 어울려서': `${BASE_URL}assets/aistudio/step4_q4_matches_character_28247a2b.png`,
  '사용하고 싶어서': `${BASE_URL}assets/aistudio/step4_q4_want_to_use_a3dffadd.png`,
  '선물하고 싶어서': `${BASE_URL}assets/aistudio/step4_q4_want_to_gift_81b9b21d.png`,
};

const STEP4_Q5_IMAGE_PATHS: Record<string, string> = {
  '나 자신': `${BASE_URL}assets/aistudio/step4_q5_self_18a8337b.png`,
  '엄마': `${BASE_URL}assets/aistudio/step4_q5_mother_f45697dc.png`,
  '아빠': `${BASE_URL}assets/aistudio/step4_q5_father_f8d7860e.png`,
  '가족': `${BASE_URL}assets/aistudio/step4_q5_family_e4c4f306.png`,
  '친구': `${BASE_URL}assets/aistudio/step4_q5_friend_2d499033.png`,
  '선생님': `${BASE_URL}assets/aistudio/step4_q5_teacher_2375d6d8.png`,
};

const STEP4_Q6_IMAGE_PATHS: Record<IntroStyleId, string> = {
  ai: `${BASE_URL}assets/aistudio/step4_q6_ai_31c4d242.png`,
  cute: `${BASE_URL}assets/aistudio/step4_q6_cute_7fbe6f4c.png`,
  dynamic: `${BASE_URL}assets/aistudio/step4_q6_dynamic_7dfb992f.png`,
  colorful: `${BASE_URL}assets/aistudio/step4_q6_colorful_9b04504a.png`,
  clean: `${BASE_URL}assets/aistudio/step4_q6_minimal_8cb002cf.png`,
};

// STEP 3 Q1에서 등록된 상품 이미지 16종을 그대로 재활용
const STEP3_GOODS_IMAGE_PATHS: Record<string, string> = {
  keyring: `${BASE_URL}assets/aistudio/step3_q1_keyring_9d1ee9ea.png`,
  mug: `${BASE_URL}assets/aistudio/step3_q1_mug_4ccf1d42.png`,
  ecobag: `${BASE_URL}assets/aistudio/step3_q1_ecobag_a3b6ff91.png`,
  tshirt: `${BASE_URL}assets/aistudio/step3_q1_tshirt_3dc0e049.png`,
  tumbler: `${BASE_URL}assets/aistudio/step3_q1_tumbler_9eef0fee.png`,
  badge: `${BASE_URL}assets/aistudio/step3_q1_badge_c13d6c6a.png`,
  cushion: `${BASE_URL}assets/aistudio/step3_q1_cushion_efcabb61.png`,
  phonecase: `${BASE_URL}assets/aistudio/step3_q1_phonecase_53e7cba0.png`,
  notebook: `${BASE_URL}assets/aistudio/step3_q1_notebook_5448757e.png`,
  pencilcase: `${BASE_URL}assets/aistudio/step3_q1_pencilcase_279ae47d.png`,
  hat: `${BASE_URL}assets/aistudio/step3_q1_cap_8d65fd78.png`,
  clock: `${BASE_URL}assets/aistudio/step3_q1_clock_fe75a4e7.png`,
  plush: `${BASE_URL}assets/aistudio/step3_q1_plush_615f8436.png`,
  figure: `${BASE_URL}assets/aistudio/step3_q1_figure_1cc97834.png`,
  mousepad: `${BASE_URL}assets/aistudio/step3_q1_mousepad_d4452018.png`,
  postcard: `${BASE_URL}assets/aistudio/step3_q1_postcard_b6385237.png`,
};

interface Step4OptionImageProps {
  src?: string;
  alt: string;
  decorative?: boolean;
  fallbackEmoji?: string;
  fallbackGoodsId?: string;
  isCustomGoods?: boolean;
}

const Step4OptionImage: React.FC<Step4OptionImageProps> = ({
  src,
  alt,
  decorative = true,
  fallbackEmoji,
  fallbackGoodsId,
  isCustomGoods = false,
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    if (fallbackGoodsId !== undefined || isCustomGoods) {
      return (
        <div className="w-full h-full bg-[#FFF1E6] flex items-center justify-center p-2">
          <GoodsDesignIllustration
            goodsId={isCustomGoods ? 'custom' : fallbackGoodsId || 'custom'}
            visualType="large"
          />
        </div>
      );
    }
    if (fallbackEmoji) {
      return (
        <div
          aria-hidden="true"
          className="w-full h-full bg-[#FFF1E6]/80 flex items-center justify-center text-5xl sm:text-6xl select-none"
        >
          {fallbackEmoji}
        </div>
      );
    }
    return (
      <div className="w-full h-full bg-slate-50 flex items-center justify-center px-3 text-center text-sm font-bold text-[#4A3B5C]">
        {alt}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={decorative ? '' : alt}
      aria-hidden={decorative ? true : undefined}
      onError={() => setHasError(true)}
      className="w-full h-full object-contain block"
    />
  );
};

interface Step4IntroProps {
  appState: StudioAppState;
  onChange: (next: Step4State) => void;
  onResetStep: () => void;
  onPrevStep: () => void;
  onGoToStep1: () => void;
}

export const Step4Intro: React.FC<Step4IntroProps> = ({
  appState,
  onChange,
  onResetStep,
  onPrevStep,
  onGoToStep1,
}) => {
  const { step1, step3, step4 } = appState;
  const [showAddGoodsPicker, setShowAddGoodsPicker] = useState(false);
  const [customGoodsName, setCustomGoodsName] = useState('');

  const materialText = [step1.material1.trim(), step1.material2.trim()]
    .filter(Boolean)
    .join(', ');
  const personalityText = (step1.personality ?? '').trim();
  const traitText = (step1.trait ?? '').trim();
  const specialPowerText = (step1.specialPower ?? '').trim();
  const featuresList = getStep1FeaturesList(step1);
  const moodLabel = MOOD_OPTIONS.find((m) => m.id === step1.mood)?.label;
  const styleLabel = ART_STYLE_OPTIONS.find((s) => s.id === step1.artStyle)?.label;
  const colorSummary =
    step1.colorMode === 'ai'
      ? 'AI에게 맡기기'
      : step1.colors.length > 0
        ? step1.colors.join(', ')
        : '정하지 않음';

  const handleSyncFromStep3 = () => {
    const synced: Step4GoodsEntry[] = step3.selectedGoods.map((item) => ({
      entryId: item.instanceId,
      goodsId: item.goodsId,
      name: item.name,
      isCustom: item.isCustom,
      designLabel: getGoodsDesignShortLabel(
        item.goodsId,
        item.isCustom,
        item.designOptionId,
        item.customDesignText
      ),
    }));

    const stillHasFav = synced.some((g) => g.entryId === step4.favoriteGoodsEntryId);

    onChange({
      ...step4,
      madeGoods: synced,
      hasManuallyEditedGoods: false,
      favoriteGoodsEntryId: stillHasFav ? step4.favoriteGoodsEntryId : '',
    });
  };

  const handleAddGoodsToStep4 = (goodsId: string, name: string, isCustom: boolean) => {
    const newEntry: Step4GoodsEntry = {
      entryId: `s4_${goodsId}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      goodsId,
      name,
      isCustom,
    };
    onChange({
      ...step4,
      madeGoods: [...step4.madeGoods, newEntry],
      hasManuallyEditedGoods: true,
    });
  };

  const handleAddCustomGoods = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customGoodsName.trim();
    if (!trimmed) return;
    handleAddGoodsToStep4('custom', trimmed, true);
    setCustomGoodsName('');
  };

  const handleRemoveMadeGoods = (entryId: string) => {
    const nextGoods = step4.madeGoods.filter((g) => g.entryId !== entryId);
    const shouldClearFav = step4.favoriteGoodsEntryId === entryId;
    onChange({
      ...step4,
      madeGoods: nextGoods,
      hasManuallyEditedGoods: true,
      favoriteGoodsEntryId: shouldClearFav ? '' : step4.favoriteGoodsEntryId,
    });
  };

  const handleSelectReason = (
    field: 'createReason' | 'favoriteReason' | 'giftRecipient',
    value: string
  ) => {
    onChange({
      ...step4,
      [field]: step4[field] === value ? '' : value,
    });
  };

  const imagePromptText = generateStep4ImagePrompt(appState);
  const textOnlyPromptText = generateStep4TextOnlyPrompt(appState);

  return (
    <div className="space-y-6">
      <StepHeaderBanner
        stepNumber={4}
        subtitle="굿즈 소개서"
        title="나만의 디자인 굿즈 소개서 만들기"
        description="내가 만든 캐릭터와 멋진 굿즈를 소개해요!"
        onResetStep={onResetStep}
        showExampleNote={false}
      />

      {/* 캐릭터 정보 자동 연동 영역 */}
      <section className="bg-white rounded-2xl border-2 border-purple-200 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[#21172E]">
              내가 만든 캐릭터 정보 (STEP 1 자동 연동)
            </h2>
            <p className="text-sm text-[#4A3B5C] mt-0.5">
              앞에서 정한 캐릭터 정보가 소개서에 자동으로 들어가요.
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToStep1}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#6D28D9]/40 bg-[#F3E8FF] hover:bg-purple-200/70 text-[#4C1D95] font-bold text-sm transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6D28D9]/40"
          >
            <Edit3 className="w-4 h-4" />
            <span>STEP 1에서 수정하기</span>
          </button>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <div className="rounded-xl bg-[#FAF9FC] border border-purple-200/80 p-3.5">
            <dt className="text-xs font-bold text-[#5A4B6C]">캐릭터 이름</dt>
            <dd className="mt-1 text-base font-bold text-[#21172E]">
              {step1.characterName.trim() || '아직 정하지 않았어요'}
            </dd>
          </div>

          <div className="rounded-xl bg-[#FAF9FC] border border-purple-200/80 p-3.5">
            <dt className="text-xs font-bold text-[#5A4B6C]">캐릭터 소재</dt>
            <dd className="mt-1 text-base font-bold text-[#21172E]">
              {materialText || '아직 입력하지 않았어요'}
            </dd>
          </div>

          <div className="rounded-xl bg-[#FAF9FC] border border-purple-200/80 p-3.5">
            <dt className="text-xs font-bold text-[#5A4B6C]">캐릭터 성격</dt>
            <dd className="mt-1 text-base font-bold text-[#21172E]">
              {personalityText || '입력하지 않았어요'}
            </dd>
          </div>

          <div className="rounded-xl bg-[#FAF9FC] border border-purple-200/80 p-3.5">
            <dt className="text-xs font-bold text-[#5A4B6C]">좋아하거나 잘하는 것</dt>
            <dd className="mt-1 text-base font-bold text-[#21172E]">
              {traitText || '입력하지 않았어요'}
            </dd>
          </div>

          <div className="rounded-xl bg-[#FAF9FC] border border-purple-200/80 p-3.5">
            <dt className="text-xs font-bold text-[#5A4B6C]">특별한 힘</dt>
            <dd className="mt-1 text-base font-bold text-[#21172E]">
              {specialPowerText || '입력하지 않았어요'}
            </dd>
          </div>

          <div className="rounded-xl bg-[#FAF9FC] border border-purple-200/80 p-3.5">
            <dt className="text-xs font-bold text-[#5A4B6C]">캐릭터 색상</dt>
            <dd className="mt-1 text-base font-bold text-[#21172E]">{colorSummary}</dd>
          </div>

          <div className="rounded-xl bg-[#FAF9FC] border border-purple-200/80 p-3.5">
            <dt className="text-xs font-bold text-[#5A4B6C]">캐릭터 특징</dt>
            <dd className="mt-1 text-base font-bold text-[#21172E]">
              {step1.noFeatures
                ? '추가하지 않음'
                : featuresList.length > 0
                  ? featuresList.join(', ')
                  : '선택하지 않음'}
            </dd>
          </div>

          <div className="rounded-xl bg-[#FAF9FC] border border-purple-200/80 p-3.5">
            <dt className="text-xs font-bold text-[#5A4B6C]">캐릭터 느낌</dt>
            <dd className="mt-1 text-base font-bold text-[#21172E]">
              {moodLabel || '선택하지 않음'}
            </dd>
          </div>

          <div className="rounded-xl bg-[#FAF9FC] border border-purple-200/80 p-3.5">
            <dt className="text-xs font-bold text-[#5A4B6C]">그림 스타일</dt>
            <dd className="mt-1 text-base font-bold text-[#21172E]">
              {styleLabel || '선택하지 않음'}
            </dd>
          </div>

          <div className="rounded-xl bg-[#FAF9FC] border border-purple-200/80 p-3.5">
            <dt className="text-xs font-bold text-[#5A4B6C]">만드는 형태</dt>
            <dd className="mt-1 text-base font-bold text-[#21172E]">
              {step1.outputFormat === 'sheet' ? '캐릭터 설정집' : '캐릭터 한 장'}
            </dd>
          </div>
        </dl>
      </section>

      {/* Q1. 왜 이 캐릭터를 만들었나요? */}
      <SectionCard
        title="Q1. 왜 이 캐릭터를 만들었나요?"
        description="떠오르는 이유를 하나 골라 보거나 직접 적어 보세요."
      >
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5">
          {CREATE_REASON_OPTIONS.map((opt) => {
            const isSelected = step4.createReason === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleSelectReason('createReason', opt.id)}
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
                  <Step4OptionImage
                    src={STEP4_Q1_IMAGE_PATHS[opt.id]}
                    alt={opt.label}
                    fallbackEmoji={opt.emoji}
                  />
                </div>

                <span
                  className={`mt-2 pb-0.5 px-1 text-base sm:text-lg font-bold leading-snug break-keep ${
                    isSelected ? 'text-[#4C1D95]' : 'text-[#21172E]'
                  }`}
                >
                  {opt.label}
                </span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => handleSelectReason('createReason', '직접 입력')}
            aria-pressed={step4.createReason === '직접 입력'}
            aria-label="직접 입력"
            className={`group relative flex flex-col items-center text-center rounded-2xl p-1.5 sm:p-2 transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6D28D9]/45 focus-visible:border-[#6D28D9] ${
              step4.createReason === '직접 입력'
                ? 'bg-[#F3E8FF] border-2 border-[#6D28D9] shadow-sm'
                : 'bg-white border border-purple-200 hover:border-[#6D28D9]/70 hover:bg-[#F3E8FF]/40'
            }`}
          >
            <span
              aria-hidden="true"
              className={`absolute top-2.5 right-2.5 z-10 w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                step4.createReason === '직접 입력'
                  ? 'bg-[#6D28D9] text-white shadow-xs'
                  : 'bg-white/95 text-transparent border border-purple-300 group-hover:border-[#6D28D9]'
              }`}
            >
              <Check className="w-3.5 h-3.5 stroke-[3]" />
            </span>

            <div
              aria-hidden="true"
              className="w-full aspect-square rounded-xl overflow-hidden bg-[#FFF1E6]/80 flex items-center justify-center text-5xl sm:text-6xl select-none"
            >
              ✏️
            </div>

            <span
              className={`mt-2 pb-0.5 px-1 text-base sm:text-lg font-bold leading-snug break-keep ${
                step4.createReason === '직접 입력' ? 'text-[#4C1D95]' : 'text-[#21172E]'
              }`}
            >
              직접 입력
            </span>
          </button>
        </div>

        {step4.createReason === '직접 입력' && (
          <div className="mt-4 max-w-lg">
            <label htmlFor="step4-create-reason-custom" className="sr-only">
              캐릭터를 만든 이유 직접 입력
            </label>
            <input
              id="step4-create-reason-custom"
              type="text"
              value={step4.createReasonCustom}
              onChange={(e) => onChange({ ...step4, createReasonCustom: e.target.value })}
              placeholder="예: 우리 집 강아지를 닮은 캐릭터를 만들고 싶어서"
              className="w-full rounded-xl border-2 border-[#6D28D9] bg-white px-4 py-2.5 text-base font-medium text-[#21172E] focus:outline-none focus:ring-4 focus:ring-[#6D28D9]/20"
            />
          </div>
        )}
      </SectionCard>

      {/* Q2. 어떤 굿즈를 만들었나요? */}
      <SectionCard
        title="Q2. 어떤 굿즈를 만들었나요?"
        description="STEP 3에서 고른 굿즈를 자동으로 가져왔어요. 실제로 만든 굿즈에 맞게 빼거나 더 추가할 수 있어요."
        rightSlot={
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleSyncFromStep3}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-purple-200 bg-white hover:bg-[#F3E8FF]/60 text-sm font-semibold text-[#21172E] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6D28D9]/40"
            >
              <RefreshCw className="w-4 h-4" />
              <span>STEP 3 선택 다시 가져오기</span>
            </button>
            <button
              type="button"
              onClick={() => setShowAddGoodsPicker((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F3E8FF] border border-[#6D28D9]/40 hover:bg-purple-200/70 text-sm font-bold text-[#4C1D95] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6D28D9]/40"
            >
              <Plus className="w-4 h-4" />
              <span>{showAddGoodsPicker ? '추가 창 닫기' : '굿즈 더 추가하기'}</span>
            </button>
          </div>
        }
      >
        {step4.madeGoods.length === 0 ? (
          <div className="rounded-xl bg-[#FAF9FC] border border-purple-200 p-5 text-center text-base text-[#4A3B5C]">
            아직 등록된 굿즈가 없어요. STEP 3에서 굿즈를 고르거나 위 &apos;굿즈 더 추가하기&apos; 버튼을 눌러 추가해 보세요!
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
            {step4.madeGoods.map((item) => {
              const goodsImageSrc = !item.isCustom
                ? STEP3_GOODS_IMAGE_PATHS[item.goodsId]
                : undefined;
              return (
                <div
                  key={item.entryId}
                  className="relative flex flex-col items-center rounded-2xl border border-purple-200 bg-white p-1.5 sm:p-2 text-center shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => handleRemoveMadeGoods(item.entryId)}
                    aria-label={`${item.name} 목록에서 빼기`}
                    className="absolute top-2.5 right-2.5 z-10 w-7 h-7 rounded-full bg-white/95 border border-purple-200 shadow-xs hover:bg-rose-50 hover:border-rose-400 hover:text-rose-700 flex items-center justify-center text-[#21172E] transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-rose-500/35"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <div className="w-full aspect-square rounded-xl overflow-hidden bg-white flex items-center justify-center">
                    <Step4OptionImage
                      src={goodsImageSrc}
                      alt={item.name}
                      decorative={false}
                      fallbackGoodsId={item.goodsId}
                      isCustomGoods={item.isCustom}
                    />
                  </div>
                  <span className="mt-2 text-base sm:text-lg font-extrabold text-[#21172E] leading-snug break-keep">
                    {item.name}
                  </span>
                  {item.designLabel && (
                    <span className="mt-0.5 pb-0.5 text-xs sm:text-sm font-medium text-[#5A4B6C] leading-snug break-keep">
                      {item.designLabel}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* STEP 3에서 여러 번 제작한 굿즈나 추가 상품 고르기 */}
        {showAddGoodsPicker && (
          <div className="mt-5 pt-5 border-t border-purple-100 space-y-4">
            <p className="text-sm font-bold text-[#21172E]">
              반복해서 만든 굿즈나 추가로 완성한 굿즈를 눌러 목록에 넣어요:
            </p>
            <div className="flex flex-wrap gap-2">
              {GOODS_DEFINITIONS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => handleAddGoodsToStep4(g.id, g.name, false)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-purple-200 bg-white hover:border-[#6D28D9] hover:bg-[#F3E8FF] text-sm font-bold text-[#21172E] transition-colors"
                >
                  <Plus className="w-4 h-4 text-[#6D28D9]" />
                  <span>{g.name}</span>
                </button>
              ))}
            </div>

            {step3.history.length > 0 && (
              <div className="space-y-2 pt-2">
                <p className="text-sm font-bold text-[#4A3B5C]">STEP 3 제작 요청 기록에서 불러오기:</p>
                <div className="flex flex-wrap gap-2">
                  {step3.history.map((batch) => (
                    <button
                      key={batch.id}
                      type="button"
                      onClick={() => {
                        const additions: Step4GoodsEntry[] = batch.items.map((item) => ({
                          entryId: `hist_${batch.id}_${item.instanceId}_${Math.random().toString(36).slice(2, 5)}`,
                          goodsId: item.goodsId,
                          name: item.name,
                          isCustom: item.isCustom,
                          designLabel: getGoodsDesignShortLabel(
                            item.goodsId,
                            item.isCustom,
                            item.designOptionId,
                            item.customDesignText
                          ),
                        }));
                        onChange({
                          ...step4,
                          madeGoods: [...step4.madeGoods, ...additions],
                          hasManuallyEditedGoods: true,
                        });
                      }}
                      className="px-3.5 py-2 rounded-xl border border-[#6D28D9]/40 bg-[#F3E8FF] hover:bg-purple-200/70 text-xs sm:text-sm font-bold text-[#4C1D95]"
                    >
                      + {batch.items.map((i) => i.name).join(', ')} ({batch.createdAt})
                    </button>
                  ))}
                </div>
              </div>
            )}

            <form onSubmit={handleAddCustomGoods} className="flex flex-col sm:flex-row gap-2 max-w-md pt-1">
              <label htmlFor="step4-custom-goods" className="sr-only">
                직접 만든 굿즈 이름 추가
              </label>
              <input
                id="step4-custom-goods"
                type="text"
                value={customGoodsName}
                onChange={(e) => setCustomGoodsName(e.target.value)}
                placeholder="기타 굿즈 이름 직접 입력"
                className="flex-1 rounded-xl border-2 border-purple-200 bg-white px-3.5 py-2 text-base font-medium text-[#21172E] focus:border-[#6D28D9] focus:outline-none"
              />
              <button
                type="submit"
                disabled={!customGoodsName.trim()}
                className="px-4 py-2 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] disabled:bg-slate-200 text-white font-bold text-sm"
              >
                직접 추가
              </button>
            </form>
          </div>
        )}
      </SectionCard>

      {/* Q3. 가장 마음에 드는 굿즈는 무엇인가요? */}
      <SectionCard
        title="Q3. 가장 마음에 드는 굿즈는 무엇인가요?"
        description="Q2에서 내가 만든 굿즈 중 제일 마음에 드는 하나를 골라 보세요."
      >
        {step4.madeGoods.length === 0 ? (
          <p className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-base text-slate-600">
            Q2에 만든 굿즈가 등록되면 여기에서 가장 마음에 드는 굿즈를 고를 수 있어요.
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
            {step4.madeGoods.map((item) => {
              const isSelected = step4.favoriteGoodsEntryId === item.entryId;
              const goodsImageSrc = !item.isCustom
                ? STEP3_GOODS_IMAGE_PATHS[item.goodsId]
                : undefined;
              return (
                <button
                  key={item.entryId}
                  type="button"
                  onClick={() =>
                    onChange({
                      ...step4,
                      favoriteGoodsEntryId:
                        step4.favoriteGoodsEntryId === item.entryId ? '' : item.entryId,
                    })
                  }
                  aria-pressed={isSelected}
                  aria-label={item.designLabel ? `${item.name} (${item.designLabel})` : item.name}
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
                    <Step4OptionImage
                      src={goodsImageSrc}
                      alt={item.name}
                      fallbackGoodsId={item.goodsId}
                      isCustomGoods={item.isCustom}
                    />
                  </div>

                  <span
                    className={`mt-2 text-base sm:text-lg font-extrabold leading-snug break-keep ${
                      isSelected ? 'text-[#4C1D95]' : 'text-[#21172E]'
                    }`}
                  >
                    {item.name}
                  </span>

                  {item.designLabel && (
                    <span
                      className={`mt-0.5 pb-0.5 text-xs sm:text-sm font-medium leading-snug break-keep ${
                        isSelected ? 'text-[#6D28D9]' : 'text-[#5A4B6C]'
                      }`}
                    >
                      {item.designLabel}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </SectionCard>

      {/* Q4. 왜 그 굿즈가 마음에 드나요? */}
      <SectionCard
        title="Q4. 왜 그 굿즈가 마음에 드나요?"
        description="마음에 드는 이유를 하나 골라 보거나 직접 입력해 보세요."
      >
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5">
          {FAVORITE_REASON_OPTIONS.map((opt) => {
            const isSelected = step4.favoriteReason === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleSelectReason('favoriteReason', opt.id)}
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
                  <Step4OptionImage
                    src={STEP4_Q4_IMAGE_PATHS[opt.id]}
                    alt={opt.label}
                    fallbackEmoji={opt.emoji}
                  />
                </div>

                <span
                  className={`mt-2 pb-0.5 px-1 text-base sm:text-lg font-bold leading-snug break-keep ${
                    isSelected ? 'text-[#4C1D95]' : 'text-[#21172E]'
                  }`}
                >
                  {opt.label}
                </span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => handleSelectReason('favoriteReason', '직접 입력')}
            aria-pressed={step4.favoriteReason === '직접 입력'}
            aria-label="직접 입력"
            className={`group relative flex flex-col items-center text-center rounded-2xl p-1.5 sm:p-2 transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6D28D9]/45 focus-visible:border-[#6D28D9] ${
              step4.favoriteReason === '직접 입력'
                ? 'bg-[#F3E8FF] border-2 border-[#6D28D9] shadow-sm'
                : 'bg-white border border-purple-200 hover:border-[#6D28D9]/70 hover:bg-[#F3E8FF]/40'
            }`}
          >
            <span
              aria-hidden="true"
              className={`absolute top-2.5 right-2.5 z-10 w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                step4.favoriteReason === '직접 입력'
                  ? 'bg-[#6D28D9] text-white shadow-xs'
                  : 'bg-white/95 text-transparent border border-purple-300 group-hover:border-[#6D28D9]'
              }`}
            >
              <Check className="w-3.5 h-3.5 stroke-[3]" />
            </span>

            <div
              aria-hidden="true"
              className="w-full aspect-square rounded-xl overflow-hidden bg-[#FFF1E6]/80 flex items-center justify-center text-5xl sm:text-6xl select-none"
            >
              ✏️
            </div>

            <span
              className={`mt-2 pb-0.5 px-1 text-base sm:text-lg font-bold leading-snug break-keep ${
                step4.favoriteReason === '직접 입력' ? 'text-[#4C1D95]' : 'text-[#21172E]'
              }`}
            >
              직접 입력
            </span>
          </button>
        </div>

        {step4.favoriteReason === '직접 입력' && (
          <div className="mt-4 max-w-lg">
            <label htmlFor="step4-fav-reason-custom" className="sr-only">
              마음에 드는 이유 직접 입력
            </label>
            <input
              id="step4-fav-reason-custom"
              type="text"
              value={step4.favoriteReasonCustom}
              onChange={(e) => onChange({ ...step4, favoriteReasonCustom: e.target.value })}
              placeholder="예: 매일 학교에 들고 다니기 딱 좋아서"
              className="w-full rounded-xl border-2 border-[#6D28D9] bg-white px-4 py-2.5 text-base font-medium text-[#21172E] focus:outline-none focus:ring-4 focus:ring-[#6D28D9]/20"
            />
          </div>
        )}
      </SectionCard>

      {/* Q5. 누구에게 선물하고 싶나요? */}
      <SectionCard
        title="Q5. 누구에게 선물하고 싶나요?"
        description="내가 만든 멋진 굿즈를 누구에게 선물하고 싶은지 골라 보세요."
      >
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5">
          {GIFT_RECIPIENT_OPTIONS.map((opt) => {
            const isSelected = step4.giftRecipient === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleSelectReason('giftRecipient', opt.id)}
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
                  <Step4OptionImage
                    src={STEP4_Q5_IMAGE_PATHS[opt.id]}
                    alt={opt.label}
                    fallbackEmoji={opt.emoji}
                  />
                </div>

                <span
                  className={`mt-2 pb-0.5 px-1 text-base sm:text-lg font-bold leading-snug break-keep ${
                    isSelected ? 'text-[#4C1D95]' : 'text-[#21172E]'
                  }`}
                >
                  {opt.label}
                </span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => handleSelectReason('giftRecipient', '직접 입력')}
            aria-pressed={step4.giftRecipient === '직접 입력'}
            aria-label="직접 입력"
            className={`group relative flex flex-col items-center text-center rounded-2xl p-1.5 sm:p-2 transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6D28D9]/45 focus-visible:border-[#6D28D9] ${
              step4.giftRecipient === '직접 입력'
                ? 'bg-[#F3E8FF] border-2 border-[#6D28D9] shadow-sm'
                : 'bg-white border border-purple-200 hover:border-[#6D28D9]/70 hover:bg-[#F3E8FF]/40'
            }`}
          >
            <span
              aria-hidden="true"
              className={`absolute top-2.5 right-2.5 z-10 w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                step4.giftRecipient === '직접 입력'
                  ? 'bg-[#6D28D9] text-white shadow-xs'
                  : 'bg-white/95 text-transparent border border-purple-300 group-hover:border-[#6D28D9]'
              }`}
            >
              <Check className="w-3.5 h-3.5 stroke-[3]" />
            </span>

            <div
              aria-hidden="true"
              className="w-full aspect-square rounded-xl overflow-hidden bg-[#FFF1E6]/80 flex items-center justify-center text-5xl sm:text-6xl select-none"
            >
              ✏️
            </div>

            <span
              className={`mt-2 pb-0.5 px-1 text-base sm:text-lg font-bold leading-snug break-keep ${
                step4.giftRecipient === '직접 입력' ? 'text-[#4C1D95]' : 'text-[#21172E]'
              }`}
            >
              직접 입력
            </span>
          </button>
        </div>

        {step4.giftRecipient === '직접 입력' && (
          <div className="mt-4 max-w-lg">
            <label htmlFor="step4-gift-custom" className="sr-only">
              선물하고 싶은 사람 직접 입력
            </label>
            <input
              id="step4-gift-custom"
              type="text"
              value={step4.giftRecipientCustom}
              onChange={(e) => onChange({ ...step4, giftRecipientCustom: e.target.value })}
              placeholder="예: 동생, 가장 친한 짝꿍"
              className="w-full rounded-xl border-2 border-[#6D28D9] bg-white px-4 py-2.5 text-base font-medium text-[#21172E] focus:outline-none focus:ring-4 focus:ring-[#6D28D9]/20"
            />
          </div>
        )}
      </SectionCard>

      {/* Q6. 소개서를 어떤 느낌으로 만들까요? */}
      <SectionCard
        title="Q6. 소개서를 어떤 느낌으로 만들까요?"
        description="소개서 한 장(A4 세로형)의 전체 분위기를 골라 주세요."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {INTRO_STYLE_OPTIONS.map((style) => {
            const isSelected = step4.introStyle === style.id;
            return (
              <button
                key={style.id}
                type="button"
                onClick={() => onChange({ ...step4, introStyle: style.id as IntroStyleId })}
                aria-pressed={isSelected}
                aria-label={`${style.label} - ${style.desc}`}
                className={`group relative flex flex-col items-center text-center rounded-2xl p-2 sm:p-2.5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6D28D9]/45 focus-visible:border-[#6D28D9] ${
                  isSelected
                    ? 'bg-[#F3E8FF] border-2 border-[#6D28D9] shadow-sm'
                    : 'bg-white border border-purple-200 hover:border-[#6D28D9]/70 hover:bg-[#F3E8FF]/40'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-3 right-3 z-10 w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                    isSelected
                      ? 'bg-[#6D28D9] text-white shadow-xs'
                      : 'bg-white/95 text-transparent border border-purple-300 group-hover:border-[#6D28D9]'
                  }`}
                >
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </span>

                <div className="w-full aspect-square rounded-xl overflow-hidden bg-white flex items-center justify-center">
                  <Step4OptionImage
                    src={STEP4_Q6_IMAGE_PATHS[style.id]}
                    alt={`${style.label} 소개서 예시`}
                  />
                </div>

                <span
                  className={`mt-2.5 text-lg sm:text-xl font-extrabold leading-snug break-keep ${
                    isSelected ? 'text-[#4C1D95]' : 'text-[#21172E]'
                  }`}
                >
                  {style.label}
                </span>
                <span
                  className={`mt-1 pb-0.5 px-1.5 text-sm sm:text-base leading-relaxed break-keep ${
                    isSelected ? 'text-[#4C1D95]' : 'text-[#4A3B5C]'
                  }`}
                >
                  {style.desc}
                </span>
              </button>
            );
          })}
        </div>
      </SectionCard>

      <PromptActionBar
        promptText={imagePromptText}
        canCopy={true}
        prevStepLabel="이전 단계 (STEP 3)"
        onPrevStep={onPrevStep}
        secondaryPromptText={textOnlyPromptText}
        secondaryPromptButtonLabel="소개서 글 내용만 만드는 프롬프트 복사하기"
      />
    </div>
  );
};
