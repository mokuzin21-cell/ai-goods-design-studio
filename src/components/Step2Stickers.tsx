import React, { useState } from 'react';
import { Check, RefreshCw, RotateCcw } from 'lucide-react';
import {
  STICKER_COUNT_OPTIONS,
  STICKER_FRAMING_OPTIONS,
  STICKER_POSE_OPTIONS,
} from '../data/studioData';
import { Step2State, StickerBackgroundMode, StickerCount, StickerFraming } from '../types';
import { generateStep2Prompt } from '../utils/promptGenerators';
import { PromptActionBar, SectionCard, StepHeaderBanner } from './CommonUI';
import { StickerBackgroundIllustration } from './illustrations/SpitzIllustrations';

const BASE_URL = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

const STICKER_COUNT_IMAGE_PATHS: Record<StickerCount, string> = {
  4: `${BASE_URL}assets/aistudio/step2_q1_sticker_4_4f9bffd5.png`,
  6: `${BASE_URL}assets/aistudio/step2_q1_sticker_6_962c3e05.png`,
  8: `${BASE_URL}assets/aistudio/step2_q1_sticker_8_03e495e4.png`,
};

const STICKER_POSE_IMAGE_PATHS: Record<string, string> = {
  // 감정과 표정 (12종)
  emotion_happy: `${BASE_URL}assets/aistudio/step2_q2_emotion_happy_6327b46f.png`,
  emotion_joyful: `${BASE_URL}assets/aistudio/step2_q2_emotion_joyful_deec72b7.png`,
  emotion_sad: `${BASE_URL}assets/aistudio/step2_q2_emotion_sad_3332febe.png`,
  emotion_angry: `${BASE_URL}assets/aistudio/step2_q2_emotion_angry_f7d6a57b.png`,
  emotion_surprised: `${BASE_URL}assets/aistudio/step2_q2_emotion_surprised_5dd65530.png`,
  emotion_shy: `${BASE_URL}assets/aistudio/step2_q2_emotion_shy_2aa999b1.png`,
  emotion_sleepy: `${BASE_URL}assets/aistudio/step2_q2_emotion_sleepy_cce2efbb.png`,
  emotion_curious: `${BASE_URL}assets/aistudio/step2_q2_emotion_curious_f1edd3b0.png`,
  emotion_cool: `${BASE_URL}assets/aistudio/step2_q2_emotion_cool_ebb70e3e.png`,
  emotion_upset: `${BASE_URL}assets/aistudio/step2_q2_emotion_upset_947c5c47.png`,
  emotion_yummy: `${BASE_URL}assets/aistudio/step2_q2_emotion_delicious_f26459f5.png`,
  emotion_scared: `${BASE_URL}assets/aistudio/step2_q2_emotion_scared_5013c919.png`,

  // 행동과 포즈 (12종)
  action_hello: `${BASE_URL}assets/aistudio/step2_q2_pose_hello_0c78c610.png`,
  action_love: `${BASE_URL}assets/aistudio/step2_q2_pose_love_2ec92f45.png`,
  action_best: `${BASE_URL}assets/aistudio/step2_q2_pose_thumbs_up_1387508e.png`,
  action_cheer: `${BASE_URL}assets/aistudio/step2_q2_pose_cheer_up_42ce6c22.png`,
  action_v: `${BASE_URL}assets/aistudio/step2_q2_pose_victory_29c9fba9.png`,
  action_clap: `${BASE_URL}assets/aistudio/step2_q2_pose_clap_cb2b12b9.png`,
  action_thanks: `${BASE_URL}assets/aistudio/step2_q2_pose_thanks_e2207385.png`,
  action_sorry: `${BASE_URL}assets/aistudio/step2_q2_pose_sorry_7300b7db.png`,
  action_congrats: `${BASE_URL}assets/aistudio/step2_q2_pose_congrats_445a1a2a.png`,
  action_dance: `${BASE_URL}assets/aistudio/step2_q2_pose_dance_0199c023.png`,
  action_run: `${BASE_URL}assets/aistudio/step2_q2_pose_run_dd95f679.png`,
  action_goodnight: `${BASE_URL}assets/aistudio/step2_q2_pose_good_night_bd52010f.png`,
};

const STICKER_FRAMING_IMAGE_PATHS: Record<StickerFraming, string> = {
  face_only: `${BASE_URL}assets/aistudio/step2_scope_face_2f9d3f98.png`,
  face_and_hands: `${BASE_URL}assets/aistudio/step2_scope_face_hands_2cfef7b9.png`,
  full_body: `${BASE_URL}assets/aistudio/step2_scope_full_body_35f6092f.png`,
};

const STICKER_TEXT_MODE_IMAGE_PATHS: Record<'image_only' | 'image_and_text', string> = {
  image_only: `${BASE_URL}assets/aistudio/step2_q3_image_only_8e89721d.png`,
  image_and_text: `${BASE_URL}assets/aistudio/step2_q3_image_text_8d50d546.png`,
};

const STICKER_BG_IMAGE_PATHS: Partial<Record<StickerBackgroundMode, string>> = {
  transparent: `${BASE_URL}assets/aistudio/step2_q4_bg_transparent_1bfcfa1b.png`,
  white: `${BASE_URL}assets/aistudio/step2_q4_bg_white_fb8547c5.png`,
  pastel: `${BASE_URL}assets/aistudio/step2_q4_bg_pastel_96060a0e.png`,
};

interface Step2StickersProps {
  state: Step2State;
  onChange: (next: Step2State) => void;
  onResetStep: () => void;
  onPrevStep: () => void;
  onNextStep: () => void;
}

export const Step2Stickers: React.FC<Step2StickersProps> = ({
  state,
  onChange,
  onResetStep,
  onPrevStep,
  onNextStep,
}) => {
  const [trimNotice, setTrimNotice] = useState<string>('');

  const handleCountChange = (newCount: StickerCount) => {
    setTrimNotice('');
    if (state.selectedPoses.length > newCount) {
      const removedCount = state.selectedPoses.length - newCount;
      const trimmedPoses = state.selectedPoses.slice(0, newCount);
      setTrimNotice(
        `스티커 개수를 ${newCount}개로 줄여서, 초과된 표정·포즈 ${removedCount}개를 자동으로 해제했어요.`
      );
      onChange({
        ...state,
        stickerCount: newCount,
        selectedPoses: trimmedPoses,
      });
    } else {
      onChange({
        ...state,
        stickerCount: newCount,
      });
    }
  };

  const handleTogglePose = (poseId: string) => {
    setTrimNotice('');
    const exists = state.selectedPoses.includes(poseId);
    if (exists) {
      onChange({
        ...state,
        selectedPoses: state.selectedPoses.filter((id) => id !== poseId),
      });
      return;
    }

    if (state.selectedPoses.length >= state.stickerCount) {
      return;
    }

    const poseDef = STICKER_POSE_OPTIONS.find((p) => p.id === poseId);
    const nextPoseTexts = { ...state.poseTexts };
    if (!nextPoseTexts[poseId] && poseDef && poseDef.phrases.length > 0) {
      nextPoseTexts[poseId] = poseDef.phrases[0];
    }

    onChange({
      ...state,
      selectedPoses: [...state.selectedPoses, poseId],
      poseTexts: nextPoseTexts,
    });
  };

  const handleResetPoses = () => {
    setTrimNotice('');
    onChange({
      ...state,
      selectedPoses: [],
    });
  };

  const handleRecommendPhrase = (poseId: string) => {
    const poseDef = STICKER_POSE_OPTIONS.find((p) => p.id === poseId);
    if (!poseDef || poseDef.phrases.length === 0) return;

    const current = (state.poseTexts[poseId] ?? '').trim();
    const currentIndex = poseDef.phrases.indexOf(current);
    const nextIndex =
      currentIndex >= 0
        ? (currentIndex + 1) % poseDef.phrases.length
        : 0;
    const nextPhrase = poseDef.phrases[nextIndex];

    onChange({
      ...state,
      poseTexts: {
        ...state.poseTexts,
        [poseId]: nextPhrase,
      },
    });
  };

  const emotionPoses = STICKER_POSE_OPTIONS.filter((p) => p.group === 'emotion');
  const actionPoses = STICKER_POSE_OPTIONS.filter((p) => p.group === 'action');

  const selectedCount = state.selectedPoses.length;
  const targetCount = state.stickerCount;
  const isPoseComplete = selectedCount === targetCount;
  const isCustomBgValid =
    state.backgroundMode !== 'custom' || Boolean(state.customBackgroundText.trim());
  const canCopy = isPoseComplete && isCustomBgValid;

  let disabledReason = '';
  if (!isPoseComplete) {
    const remaining = targetCount - selectedCount;
    disabledReason = `Q2에서 표정과 포즈를 ${remaining}개 더 선택해 주세요. (${selectedCount} / ${targetCount}개 선택됨)`;
  } else if (!isCustomBgValid) {
    disabledReason = 'Q4에서 원하는 스티커 배경을 직접 입력해 주세요.';
  }

  const promptText = generateStep2Prompt(state);

  const selectedPoseObjects = state.selectedPoses
    .map((id) => STICKER_POSE_OPTIONS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="space-y-6">
      <StepHeaderBanner
        stepNumber={2}
        subtitle="캐릭터 스티커"
        title="다양한 표정과 포즈로 확장하기"
        description="내가 만든 캐릭터로 다양한 표정과 포즈를 표현해요!"
        onResetStep={onResetStep}
      />

      {/* Q1. 스티커를 몇 개 만들까요? */}
      <SectionCard
        title="Q1. 스티커를 몇 개 만들까요?"
        description="만들고 싶은 스티커 개수와 배열을 하나 골라 주세요."
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {STICKER_COUNT_OPTIONS.map((opt) => {
            const isSelected = state.stickerCount === opt.count;
            return (
              <button
                key={opt.count}
                type="button"
                onClick={() => handleCountChange(opt.count)}
                aria-pressed={isSelected}
                aria-label={`${opt.label} (${opt.layoutLabel})`}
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
                    src={STICKER_COUNT_IMAGE_PATHS[opt.count]}
                    alt={opt.label}
                    className="w-full h-full object-contain block"
                  />
                </div>

                <span
                  className={`mt-2 text-base sm:text-lg font-extrabold leading-snug break-keep ${
                    isSelected ? 'text-[#4C1D95]' : 'text-[#21172E]'
                  }`}
                >
                  {opt.label}
                </span>
                <span
                  className={`mt-0.5 pb-0.5 text-xs sm:text-sm font-medium leading-snug break-keep ${
                    isSelected ? 'text-[#6D28D9]' : 'text-[#5A4B6C]'
                  }`}
                >
                  {opt.layoutLabel}
                </span>
              </button>
            );
          })}
        </div>
      </SectionCard>

      {/* Q2. 어떤 표정과 포즈를 만들까요? */}
      <SectionCard
        title="Q2. 어떤 표정과 포즈를 만들까요?"
        description={`감정과 행동을 자유롭게 섞어서 ${targetCount}개를 골라 보세요.`}
        rightSlot={
          <button
            type="button"
            onClick={handleResetPoses}
            disabled={selectedCount === 0}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-purple-200 bg-white hover:bg-[#F3E8FF]/60 disabled:opacity-40 text-sm font-semibold text-[#21172E] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6D28D9]/40"
          >
            <RotateCcw className="w-4 h-4" />
            <span>선택 초기화</span>
          </button>
        }
      >
        {/* Selection Progress Bar */}
        <div className="mb-5 rounded-xl bg-[#FAF9FC] border border-purple-200 p-4 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm sm:text-base font-bold">
            <span className={isPoseComplete ? 'text-[#6D28D9]' : 'text-[#21172E]'}>
              {isPoseComplete
                ? `${targetCount}개를 모두 골랐어요!`
                : `${targetCount}개 중 ${selectedCount}개를 골랐어요 (${targetCount - selectedCount}개 남음)`}
            </span>
            <span className="tabular-nums text-[#6D28D9]">
              {selectedCount} / {targetCount}개
            </span>
          </div>
          <div className="w-full h-3 bg-purple-100 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-200 ${
                isPoseComplete ? 'bg-[#6D28D9]' : 'bg-purple-400'
              }`}
              style={{ width: `${Math.min(100, (selectedCount / targetCount) * 100)}%` }}
            />
          </div>
        </div>

        {trimNotice && (
          <div
            role="status"
            className="mb-4 rounded-xl bg-[#FFF1E6] border border-amber-300 px-4 py-3 text-sm sm:text-base font-semibold text-[#21172E]"
          >
            {trimNotice}
          </div>
        )}

        <div className="space-y-8">
          {/* 감정과 표정 */}
          <div>
            <h3 className="text-base sm:text-lg font-extrabold text-[#21172E] mb-3">
              감정과 표정
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
              {emotionPoses.map((pose) => {
                const isSelected = state.selectedPoses.includes(pose.id);
                const isDisabled = !isSelected && selectedCount >= targetCount;
                return (
                  <button
                    key={pose.id}
                    type="button"
                    disabled={isDisabled}
                    onClick={() => handleTogglePose(pose.id)}
                    aria-pressed={isSelected}
                    aria-label={pose.label}
                    className={`group relative flex flex-col items-center text-center rounded-2xl p-1.5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6D28D9]/45 focus-visible:border-[#6D28D9] ${
                      isSelected
                        ? 'bg-[#F3E8FF] border-2 border-[#6D28D9] shadow-sm'
                        : isDisabled
                          ? 'bg-slate-50 border border-slate-200 cursor-not-allowed'
                          : 'bg-white border border-purple-200 hover:border-[#6D28D9]/70 hover:bg-[#F3E8FF]/40'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute top-2.5 right-2.5 z-10 w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                        isSelected
                          ? 'bg-[#6D28D9] text-white shadow-xs'
                          : isDisabled
                            ? 'bg-white/80 text-transparent border border-slate-300'
                            : 'bg-white/95 text-transparent border border-purple-300 group-hover:border-[#6D28D9]'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </span>

                    <div className="w-full aspect-square rounded-xl overflow-hidden bg-white flex items-center justify-center">
                      <img
                        src={STICKER_POSE_IMAGE_PATHS[pose.id]}
                        alt={pose.label}
                        className={`w-full h-full object-contain block ${
                          isDisabled ? 'opacity-75' : ''
                        }`}
                      />
                    </div>

                    <span
                      className={`mt-1.5 pb-0.5 text-sm sm:text-base font-bold leading-snug break-keep ${
                        isSelected
                          ? 'text-[#4C1D95]'
                          : isDisabled
                            ? 'text-[#5A4B6C]'
                            : 'text-[#21172E]'
                      }`}
                    >
                      {pose.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 행동과 포즈 */}
          <div className="pt-6 border-t border-purple-100">
            <h3 className="text-base sm:text-lg font-extrabold text-[#21172E] mb-3">
              행동과 포즈
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
              {actionPoses.map((pose) => {
                const isSelected = state.selectedPoses.includes(pose.id);
                const isDisabled = !isSelected && selectedCount >= targetCount;
                return (
                  <button
                    key={pose.id}
                    type="button"
                    disabled={isDisabled}
                    onClick={() => handleTogglePose(pose.id)}
                    aria-pressed={isSelected}
                    aria-label={pose.label}
                    className={`group relative flex flex-col items-center text-center rounded-2xl p-1.5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6D28D9]/45 focus-visible:border-[#6D28D9] ${
                      isSelected
                        ? 'bg-[#F3E8FF] border-2 border-[#6D28D9] shadow-sm'
                        : isDisabled
                          ? 'bg-slate-50 border border-slate-200 cursor-not-allowed'
                          : 'bg-white border border-purple-200 hover:border-[#6D28D9]/70 hover:bg-[#F3E8FF]/40'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute top-2.5 right-2.5 z-10 w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                        isSelected
                          ? 'bg-[#6D28D9] text-white shadow-xs'
                          : isDisabled
                            ? 'bg-white/80 text-transparent border border-slate-300'
                            : 'bg-white/95 text-transparent border border-purple-300 group-hover:border-[#6D28D9]'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </span>

                    <div className="w-full aspect-square rounded-xl overflow-hidden bg-white flex items-center justify-center">
                      <img
                        src={STICKER_POSE_IMAGE_PATHS[pose.id]}
                        alt={pose.label}
                        className={`w-full h-full object-contain block ${
                          isDisabled ? 'opacity-75' : ''
                        }`}
                      />
                    </div>

                    <span
                      className={`mt-1.5 pb-0.5 text-sm sm:text-base font-bold leading-snug break-keep ${
                        isSelected
                          ? 'text-[#4C1D95]'
                          : isDisabled
                            ? 'text-[#5A4B6C]'
                            : 'text-[#21172E]'
                      }`}
                    >
                      {pose.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </SectionCard>

      {/* 캐릭터를 어디까지 보여줄까요? */}
      <SectionCard
        title="캐릭터를 어디까지 보여줄까요?"
        description="고른 구도는 이번 스티커 전체에 똑같이 적용돼요."
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {STICKER_FRAMING_OPTIONS.map((opt) => {
            const isSelected = (state.stickerFraming || 'face_and_hands') === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() =>
                  onChange({
                    ...state,
                    stickerFraming: opt.id as StickerFraming,
                  })
                }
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
                    src={STICKER_FRAMING_IMAGE_PATHS[opt.id]}
                    alt={opt.label}
                    className="w-full h-full object-contain block"
                  />
                </div>

                <span
                  className={`mt-2 text-base sm:text-lg font-extrabold leading-snug break-keep ${
                    isSelected ? 'text-[#4C1D95]' : 'text-[#21172E]'
                  }`}
                >
                  {opt.label}
                </span>
                <span
                  className={`mt-1 pb-1 px-1.5 text-xs sm:text-sm leading-relaxed break-keep ${
                    isSelected ? 'text-[#4C1D95]' : 'text-[#4A3B5C]'
                  }`}
                >
                  {opt.description}
                </span>
              </button>
            );
          })}
        </div>
      </SectionCard>

      {/* Q3. 스티커에 글자를 넣을까요? */}
      <SectionCard
        title="Q3. 스티커에 글자를 넣을까요?"
        description="그림만 깔끔하게 넣거나, 어울리는 짧은 말을 함께 넣을 수 있어요."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {(
            [
              {
                id: 'image_only',
                label: '그림만 넣기',
                sublabel: '표정과 포즈만으로 표현해요',
              },
              {
                id: 'image_and_text',
                label: '그림과 글자 함께 넣기',
                sublabel: '짧은 인사와 말을 함께 넣어요',
              },
            ] as const
          ).map((opt) => {
            const isSelected = state.textMode === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChange({ ...state, textMode: opt.id })}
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
                    src={STICKER_TEXT_MODE_IMAGE_PATHS[opt.id]}
                    alt={opt.label}
                    className="w-full h-full object-contain block"
                  />
                </div>

                <span
                  className={`mt-2 text-lg sm:text-xl font-extrabold leading-snug break-keep ${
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
                  {opt.sublabel}
                </span>
              </button>
            );
          })}
        </div>
      </SectionCard>

      {/* 조건부 추가 질문: 스티커에 들어갈 말을 정해요! */}
      {state.textMode === 'image_and_text' && (
        <SectionCard
          title="스티커에 들어갈 말을 정해요!"
          description="추천 버튼을 누르면 다른 문구로 바뀌고, 내가 직접 고칠 수도 있어요."
        >
          {selectedPoseObjects.length === 0 ? (
            <p className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-base text-slate-600">
              먼저 Q2에서 스티커로 만들 표정과 포즈를 선택해 주세요.
            </p>
          ) : (
            <div className="space-y-3">
              {selectedPoseObjects.map((pose) => {
                const value = state.poseTexts[pose.id] ?? pose.phrases[0] ?? '';
                return (
                  <div
                    key={pose.id}
                    className="flex flex-col sm:flex-row sm:items-center gap-3 rounded-xl border border-purple-200 bg-[#FAF9FC] p-3.5"
                  >
                    <div className="flex items-center gap-2.5 sm:w-44 shrink-0">
                      <span className="text-3xl select-none" aria-hidden="true">
                        {pose.emoji}
                      </span>
                      <span className="text-base font-bold text-[#21172E]">{pose.label}</span>
                    </div>

                    <div className="flex-1 flex items-center gap-2">
                      <label htmlFor={`pose-text-${pose.id}`} className="sr-only">
                        {pose.label} 스티커 문구 입력
                      </label>
                      <input
                        id={`pose-text-${pose.id}`}
                        type="text"
                        value={value}
                        onChange={(e) =>
                          onChange({
                            ...state,
                            poseTexts: {
                              ...state.poseTexts,
                              [pose.id]: e.target.value,
                            },
                          })
                        }
                        placeholder="스티커에 넣을 짧은 말"
                        className="w-full rounded-xl border-2 border-purple-200 bg-white px-3.5 py-2.5 text-base font-semibold text-[#21172E] focus:border-[#6D28D9] focus:outline-none focus:ring-4 focus:ring-[#6D28D9]/20"
                      />

                      <button
                        type="button"
                        onClick={() => handleRecommendPhrase(pose.id)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F3E8FF] border border-[#6D28D9]/40 hover:bg-purple-200/70 text-[#4C1D95] font-bold text-sm sm:text-base shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6D28D9]/40"
                      >
                        <RefreshCw className="w-4 h-4" />
                        <span>추천</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </SectionCard>
      )}

      {/* Q4. 스티커 배경은 어떻게 할까요? */}
      <SectionCard
        title="Q4. 스티커 배경은 어떻게 할까요?"
        description="선택한 배경은 모든 스티커에 똑같이 적용돼요."
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
          {(
            [
              { id: 'transparent', label: '투명 배경' },
              { id: 'white', label: '흰색 배경' },
              { id: 'pastel', label: '파스텔 배경' },
              { id: 'custom', label: '직접 입력' },
            ] as { id: StickerBackgroundMode; label: string }[]
          ).map((bg) => {
            const isSelected = state.backgroundMode === bg.id;
            const imgPath = STICKER_BG_IMAGE_PATHS[bg.id];
            return (
              <button
                key={bg.id}
                type="button"
                onClick={() => onChange({ ...state, backgroundMode: bg.id })}
                aria-pressed={isSelected}
                aria-label={bg.label}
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

                <div
                  className={`w-full aspect-square rounded-xl overflow-hidden flex items-center justify-center ${
                    imgPath
                      ? 'bg-white ring-1 ring-inset ring-slate-200/70'
                      : 'bg-[#FFF1E6]'
                  }`}
                >
                  {imgPath ? (
                    <img
                      src={imgPath}
                      alt={bg.label}
                      className="w-full h-full object-contain block"
                    />
                  ) : (
                    <StickerBackgroundIllustration mode="custom" />
                  )}
                </div>

                <span
                  className={`mt-1.5 pb-0.5 text-sm sm:text-base font-bold leading-snug break-keep ${
                    isSelected ? 'text-[#4C1D95]' : 'text-[#21172E]'
                  }`}
                >
                  {bg.label}
                </span>
              </button>
            );
          })}
        </div>

        {state.backgroundMode === 'transparent' && (
          <p className="mt-3 text-sm text-[#4C1D95] bg-[#F3E8FF] border border-[#6D28D9]/30 rounded-xl px-4 py-2.5">
            투명 배경을 고르면 체크무늬 그림 없이 투명 PNG 배경으로 만들도록 요청해요.
          </p>
        )}

        {state.backgroundMode === 'custom' && (
          <div className="mt-4 max-w-md">
            <label
              htmlFor="step2-custom-bg"
              className="block text-sm font-bold text-[#21172E] mb-1.5"
            >
              원하는 배경을 적어 주세요
            </label>
            <input
              id="step2-custom-bg"
              type="text"
              value={state.customBackgroundText}
              onChange={(e) =>
                onChange({ ...state, customBackgroundText: e.target.value })
              }
              placeholder="예: 연한 라벤더색, 반짝이는 밤하늘"
              className="w-full rounded-xl border-2 border-[#6D28D9] bg-white px-4 py-2.5 text-base font-medium text-[#21172E] focus:outline-none focus:ring-4 focus:ring-[#6D28D9]/20"
            />
          </div>
        )}
      </SectionCard>

      <PromptActionBar
        promptText={promptText}
        canCopy={canCopy}
        disabledReason={disabledReason}
        prevStepLabel="이전 단계 (STEP 1)"
        onPrevStep={onPrevStep}
        nextStepLabel="다음 단계 (STEP 3)"
        onNextStep={onNextStep}
      />
    </div>
  );
};
