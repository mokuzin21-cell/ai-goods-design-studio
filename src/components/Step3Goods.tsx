import React, { useState } from 'react';
import { Check, Plus, RotateCcw, X } from 'lucide-react';
import {
  COLOR_OPTIONS,
  CUSTOM_GOODS_DESIGN_OPTIONS,
  GOODS_COLOR_MODES,
  GOODS_DEFINITIONS,
  GoodsDesignOption,
} from '../data/studioData';
import { GoodsColorMode, SelectedGoodsItem, Step3State } from '../types';
import { generateStep3Prompt } from '../utils/promptGenerators';
import { PromptActionBar, SectionCard, StepHeaderBanner } from './CommonUI';
import { GoodsDesignIllustration } from './illustrations/SpitzIllustrations';

const BASE_URL = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

const GOODS_Q1_IMAGE_PATHS: Record<string, string> = {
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

const GOODS_Q2_IMAGE_PATHS: Record<string, Record<string, string>> = {
  keyring: {
    ai: `${BASE_URL}assets/aistudio/step3_q2_keyring_ai_82af18aa.png`,
    shape: `${BASE_URL}assets/aistudio/step3_q2_keyring_shape_2afd4190.png`,
    circle: `${BASE_URL}assets/aistudio/step3_q2_keyring_round_f1dbb9d3.png`,
    square: `${BASE_URL}assets/aistudio/step3_q2_keyring_square_9068b166.png`,
  },
  mug: {
    ai: `${BASE_URL}assets/aistudio/step3_q2_mug_ai_1b071c32.png`,
    large: `${BASE_URL}assets/aistudio/step3_q2_mug_large_a92a053c.png`,
    small: `${BASE_URL}assets/aistudio/step3_q2_mug_small_ec547322.png`,
    repeat: `${BASE_URL}assets/aistudio/step3_q2_mug_repeat_4e916f59.png`,
  },
  ecobag: {
    ai: `${BASE_URL}assets/aistudio/step3_q2_ecobag_ai_778a382e.png`,
    large: `${BASE_URL}assets/aistudio/step3_q2_ecobag_large_47f94891.png`,
    small: `${BASE_URL}assets/aistudio/step3_q2_ecobag_small_5c53a183.png`,
    repeat: `${BASE_URL}assets/aistudio/step3_q2_ecobag_repeat_035ab762.png`,
  },
  tshirt: {
    ai: `${BASE_URL}assets/aistudio/step3_q2_tshirt_ai_804a1fd1.png`,
    chest_large: `${BASE_URL}assets/aistudio/step3_q2_tshirt_center_large_ecd7f626.png`,
    chest_small: `${BASE_URL}assets/aistudio/step3_q2_tshirt_side_small_b6f22347.png`,
    repeat: `${BASE_URL}assets/aistudio/step3_q2_tshirt_repeat_b04f8ca1.png`,
  },
  tumbler: {
    ai: `${BASE_URL}assets/aistudio/step3_q2_tumbler_ai_af2807e2.png`,
    large: `${BASE_URL}assets/aistudio/step3_q2_tumbler_large_67a37ca5.png`,
    small: `${BASE_URL}assets/aistudio/step3_q2_tumbler_small_5f1bff31.png`,
    repeat: `${BASE_URL}assets/aistudio/step3_q2_tumbler_repeat_f546ad87.png`,
  },
  badge: {
    ai: `${BASE_URL}assets/aistudio/step3_q2_badge_ai_5d03614a.png`,
    shape: `${BASE_URL}assets/aistudio/step3_q2_badge_shape_9e747431.png`,
    circle: `${BASE_URL}assets/aistudio/step3_q2_badge_round_b1efdd72.png`,
    square: `${BASE_URL}assets/aistudio/step3_q2_badge_square_b9401fc1.png`,
  },
  cushion: {
    ai: `${BASE_URL}assets/aistudio/step3_q2_cushion_ai_0c173848.png`,
    shape: `${BASE_URL}assets/aistudio/step3_q2_cushion_shape_6fddffe4.png`,
    large: `${BASE_URL}assets/aistudio/step3_q2_cushion_large_9c23666c.png`,
    repeat: `${BASE_URL}assets/aistudio/step3_q2_cushion_repeat_4e9db041.png`,
  },
  phonecase: {
    ai: `${BASE_URL}assets/aistudio/step3_q2_phonecase_ai_f1664d8a.png`,
    large: `${BASE_URL}assets/aistudio/step3_q2_phonecase_large_58fd37a5.png`,
    small: `${BASE_URL}assets/aistudio/step3_q2_phonecase_small_349aacbc.png`,
    repeat: `${BASE_URL}assets/aistudio/step3_q2_phonecase_repeat_7c5b1947.png`,
  },
  notebook: {
    ai: `${BASE_URL}assets/aistudio/step3_q2_notebook_ai_5414bcbe.png`,
    large: `${BASE_URL}assets/aistudio/step3_q2_notebook_large_20233053.png`,
    small: `${BASE_URL}assets/aistudio/step3_q2_notebook_small_4ce268cf.png`,
    repeat: `${BASE_URL}assets/aistudio/step3_q2_notebook_repeat_98d3a15c.png`,
  },
  pencilcase: {
    ai: `${BASE_URL}assets/aistudio/step3_q2_pencilcase_ai_2963fbca.png`,
    large: `${BASE_URL}assets/aistudio/step3_q2_pencilcase_large_38e7c489.png`,
    small: `${BASE_URL}assets/aistudio/step3_q2_pencilcase_small_1e813ff0.png`,
    repeat: `${BASE_URL}assets/aistudio/step3_q2_pencilcase_repeat_e3c13742.png`,
  },
  hat: {
    ai: `${BASE_URL}assets/aistudio/step3_q2_cap_ai_91c47f5a.png`,
    hat_center: `${BASE_URL}assets/aistudio/step3_q2_cap_center_large_74edfe2b.png`,
    hat_side: `${BASE_URL}assets/aistudio/step3_q2_cap_side_small_31c854bd.png`,
  },
  clock: {
    ai: `${BASE_URL}assets/aistudio/step3_q2_clock_ai_0bb1f4a5.png`,
    clock_center: `${BASE_URL}assets/aistudio/step3_q2_clock_center_large_895689a7.png`,
    clock_rim: `${BASE_URL}assets/aistudio/step3_q2_clock_rim_repeat_b214566d.png`,
  },
  plush: {
    ai: `${BASE_URL}assets/aistudio/step3_q2_plush_ai_5dabd678.png`,
    shape: `${BASE_URL}assets/aistudio/step3_q2_plush_shape_7e977879.png`,
    plush: `${BASE_URL}assets/aistudio/step3_q2_plush_soft_b7bcda4c.png`,
  },
  figure: {
    ai: `${BASE_URL}assets/aistudio/step3_q2_figure_ai_4c8300bb.png`,
    shape: `${BASE_URL}assets/aistudio/step3_q2_figure_shape_d09fbe81.png`,
    figure_base: `${BASE_URL}assets/aistudio/step3_q2_figure_stand_b7c66ca3.png`,
  },
  mousepad: {
    ai: `${BASE_URL}assets/aistudio/step3_q2_mousepad_ai_1b728bcf.png`,
    shape: `${BASE_URL}assets/aistudio/step3_q2_mousepad_shape_1e04be63.png`,
    large: `${BASE_URL}assets/aistudio/step3_q2_mousepad_large_fffa7708.png`,
    repeat: `${BASE_URL}assets/aistudio/step3_q2_mousepad_repeat_899d7d83.png`,
  },
  postcard: {
    ai: `${BASE_URL}assets/aistudio/step3_q2_postcard_ai_689b2e6a.png`,
    large: `${BASE_URL}assets/aistudio/step3_q2_postcard_large_eea4a750.png`,
    small: `${BASE_URL}assets/aistudio/step3_q2_postcard_small_0b45ddf7.png`,
    repeat: `${BASE_URL}assets/aistudio/step3_q2_postcard_repeat_ab074ff2.png`,
  },
};

const GOODS_Q3_IMAGE_PATHS: Record<GoodsColorMode, string> = {
  ai: `${BASE_URL}assets/aistudio/step3_q3_ai_99268d76.png`,
  pastel: `${BASE_URL}assets/aistudio/step3_q3_pastel_4fbb79b0.png`,
  colorful: `${BASE_URL}assets/aistudio/step3_q3_colorful_101622e3.png`,
  custom: `${BASE_URL}assets/aistudio/step3_q3_custom_f87676e3.png`,
};

interface GoodsOptionImageProps {
  src?: string;
  alt: string;
  fallbackGoodsId?: string;
  fallbackVisualType?: GoodsDesignOption['visualType'];
  dimmed?: boolean;
}

const GoodsOptionImage: React.FC<GoodsOptionImageProps> = ({
  src,
  alt,
  fallbackGoodsId,
  fallbackVisualType = 'large',
  dimmed = false,
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    if (fallbackGoodsId) {
      return (
        <div className="w-full h-full bg-[#FFF1E6] flex items-center justify-center p-2">
          <GoodsDesignIllustration goodsId={fallbackGoodsId} visualType={fallbackVisualType} />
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
      alt={alt}
      onError={() => setHasError(true)}
      className={`w-full h-full object-contain block ${dimmed ? 'opacity-75' : ''}`}
    />
  );
};

interface Step3GoodsProps {
  state: Step3State;
  onChange: (next: Step3State) => void;
  onResetStep: () => void;
  onPrevStep: () => void;
  onNextStep: () => void;
}

export const Step3Goods: React.FC<Step3GoodsProps> = ({
  state,
  onChange,
  onResetStep,
  onPrevStep,
  onNextStep,
}) => {
  const [customGoodsInput, setCustomGoodsInput] = useState('');
  const [limitNotice, setLimitNotice] = useState('');
  const [colorLimitMessage, setColorLimitMessage] = useState('');

  const selectedCount = state.selectedGoods.length;
  const maxGoods = 4;

  const handleTogglePredefinedGoods = (goodsId: string, name: string) => {
    setLimitNotice('');
    const existing = state.selectedGoods.find(
      (item) => !item.isCustom && item.goodsId === goodsId
    );

    if (existing) {
      onChange({
        ...state,
        selectedGoods: state.selectedGoods.filter(
          (item) => item.instanceId !== existing.instanceId
        ),
      });
      return;
    }

    if (selectedCount >= maxGoods) {
      setLimitNotice(
        '굿즈는 한 번에 최대 4개까지 고를 수 있어요! 다른 굿즈를 해제한 뒤 골라 보세요.'
      );
      return;
    }

    const newItem: SelectedGoodsItem = {
      instanceId: `${goodsId}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      goodsId,
      name,
      isCustom: false,
      designOptionId: 'ai',
    };

    onChange({
      ...state,
      selectedGoods: [...state.selectedGoods, newItem],
    });
  };

  const handleAddCustomGoods = (e: React.FormEvent) => {
    e.preventDefault();
    setLimitNotice('');
    const trimmed = customGoodsInput.trim();
    if (!trimmed) return;

    if (selectedCount >= maxGoods) {
      setLimitNotice(
        '굿즈는 한 번에 최대 4개까지 고를 수 있어요! 기존 상품을 해제한 뒤 추가해 주세요.'
      );
      return;
    }

    const newItem: SelectedGoodsItem = {
      instanceId: `custom_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      goodsId: 'custom',
      name: trimmed,
      isCustom: true,
      designOptionId: 'ai',
      customDesignText: '',
    };

    onChange({
      ...state,
      selectedGoods: [...state.selectedGoods, newItem],
    });
    setCustomGoodsInput('');
  };

  const handleRemoveInstance = (instanceId: string) => {
    setLimitNotice('');
    onChange({
      ...state,
      selectedGoods: state.selectedGoods.filter((item) => item.instanceId !== instanceId),
    });
  };

  const handleResetQ1 = () => {
    setLimitNotice('');
    onChange({
      ...state,
      selectedGoods: [],
    });
  };

  const handleSelectDesignOption = (instanceId: string, optionId: string) => {
    onChange({
      ...state,
      selectedGoods: state.selectedGoods.map((item) =>
        item.instanceId === instanceId ? { ...item, designOptionId: optionId } : item
      ),
    });
  };

  const handleCustomDesignTextChange = (instanceId: string, text: string) => {
    onChange({
      ...state,
      selectedGoods: state.selectedGoods.map((item) =>
        item.instanceId === instanceId ? { ...item, customDesignText: text } : item
      ),
    });
  };

  const handleColorModeChange = (mode: GoodsColorMode) => {
    setColorLimitMessage('');
    onChange({
      ...state,
      colorMode: mode,
    });
  };

  const handleToggleCustomColor = (colorName: string) => {
    setColorLimitMessage('');
    const exists = state.customColors.includes(colorName);
    if (exists) {
      onChange({
        ...state,
        customColors: state.customColors.filter((c) => c !== colorName),
      });
    } else {
      if (state.customColors.length >= 3) {
        setColorLimitMessage(
          '색상은 최대 3가지까지만 고를 수 있어요! 다른 색을 한 번 더 눌러 해제한 뒤 골라 보세요.'
        );
        return;
      }
      onChange({
        ...state,
        customColors: [...state.customColors, colorName],
      });
    }
  };

  const handleSaveBatchOnCopy = () => {
    if (state.selectedGoods.length === 0) return;
    const signature = JSON.stringify(
      state.selectedGoods.map((g) => [g.name, g.designOptionId])
    );
    const latest = state.history[0];
    const latestSignature = latest
      ? JSON.stringify(latest.items.map((g) => [g.name, g.designOptionId]))
      : '';

    if (signature === latestSignature) return;

    const record = {
      id: `batch_${Date.now()}`,
      createdAt: new Date().toLocaleTimeString('ko-KR', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      items: state.selectedGoods,
      colorMode: state.colorMode,
      customColors: state.customColors,
    };

    onChange({
      ...state,
      history: [record, ...state.history].slice(0, 8),
    });
  };

  const generatedPromptText = generateStep3Prompt(state);
  const finalPromptText = state.isPromptEdited ? state.editedPrompt : generatedPromptText;

  const isCustomColorValid =
    state.colorMode !== 'custom' || state.customColors.length > 0;
  const canCopy =
    selectedCount >= 1 && isCustomColorValid && Boolean(finalPromptText.trim());

  let disabledReason = '';
  if (selectedCount === 0) {
    disabledReason = 'Q1에서 만들고 싶은 굿즈를 1개 이상 선택해 주세요.';
  } else if (!isCustomColorValid) {
    disabledReason = 'Q3에서 원하는 굿즈 색상을 1가지 이상 선택해 주세요.';
  } else if (!finalPromptText.trim()) {
    disabledReason = '프롬프트 내용이 비어 있어요. 내용을 입력하거나 기본 프롬프트로 되돌려 주세요.';
  }

  const handlePromptChange = (nextPrompt: string) => {
    onChange({
      ...state,
      editedPrompt: nextPrompt,
      isPromptEdited: true,
    });
  };

  const handleResetPromptToDefault = () => {
    onChange({
      ...state,
      editedPrompt: '',
      isPromptEdited: false,
    });
  };

  const customAddedItems = state.selectedGoods.filter((item) => item.isCustom);

  return (
    <div className="space-y-6">
      <StepHeaderBanner
        stepNumber={3}
        subtitle="디자인 굿즈 목업"
        title="내 캐릭터로 다양한 굿즈 만들기"
        description="내가 만든 캐릭터를 다양한 상품으로 디자인해요!"
        onResetStep={onResetStep}
      />

      {/* Q1. 어떤 굿즈를 만들고 싶나요? */}
      <SectionCard
        title="Q1. 어떤 굿즈를 만들고 싶나요?"
        description="만들고 싶은 상품을 1개부터 최대 4개까지 골라 보세요. 다른 굿즈를 또 만들고 싶으면 프롬프트를 복사한 뒤 다시 골라서 만들 수 있어요."
        rightSlot={
          <div className="flex items-center gap-3">
            <span className="text-sm sm:text-base font-bold text-[#6D28D9] tabular-nums">
              선택한 굿즈: {selectedCount} / {maxGoods}개
            </span>
            <button
              type="button"
              onClick={handleResetQ1}
              disabled={selectedCount === 0}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-purple-200 bg-white hover:bg-[#F3E8FF]/60 disabled:opacity-40 text-sm font-semibold text-[#21172E] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6D28D9]/40"
            >
              <RotateCcw className="w-4 h-4" />
              <span>선택 초기화</span>
            </button>
          </div>
        }
      >
        {limitNotice && (
          <div
            role="status"
            className="mb-4 rounded-xl bg-[#FFF1E6] border border-amber-300 px-4 py-3 text-sm sm:text-base font-semibold text-[#21172E]"
          >
            {limitNotice}
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
          {GOODS_DEFINITIONS.map((goods) => {
            const isSelected = state.selectedGoods.some(
              (item) => !item.isCustom && item.goodsId === goods.id
            );
            const isDisabled = !isSelected && selectedCount >= maxGoods;
            return (
              <button
                key={goods.id}
                type="button"
                onClick={() => handleTogglePredefinedGoods(goods.id, goods.name)}
                disabled={isDisabled}
                aria-pressed={isSelected}
                aria-label={goods.name}
                className={`group relative flex flex-col items-center text-center rounded-2xl p-1.5 sm:p-2 transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6D28D9]/45 focus-visible:border-[#6D28D9] ${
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
                  <GoodsOptionImage
                    src={GOODS_Q1_IMAGE_PATHS[goods.id]}
                    alt={goods.name}
                    fallbackGoodsId={goods.id}
                    fallbackVisualType="large"
                    dimmed={isDisabled}
                  />
                </div>

                <span
                  className={`mt-2 pb-0.5 text-base sm:text-lg font-extrabold leading-snug break-keep ${
                    isSelected
                      ? 'text-[#4C1D95]'
                      : isDisabled
                        ? 'text-[#5A4B6C]'
                        : 'text-[#21172E]'
                  }`}
                >
                  {goods.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* 직접 입력 기타 상품 추가 */}
        <div className="mt-6 pt-5 border-t border-purple-100">
          <h3 className="text-base font-bold text-[#21172E] mb-2">
            원하는 상품이 없나요? 직접 입력해서 추가해요!
          </h3>
          <form onSubmit={handleAddCustomGoods} className="flex flex-col sm:flex-row gap-2.5 max-w-lg">
            <label htmlFor="step3-custom-goods-input" className="sr-only">
              직접 입력할 굿즈 이름
            </label>
            <input
              id="step3-custom-goods-input"
              type="text"
              value={customGoodsInput}
              onChange={(e) => setCustomGoodsInput(e.target.value)}
              placeholder="예: 우산, 텀블러 백, 파우치"
              className="flex-1 rounded-xl border-2 border-purple-200 bg-white px-4 py-2.5 text-base font-medium text-[#21172E] placeholder:text-slate-400 focus:border-[#6D28D9] focus:outline-none focus:ring-4 focus:ring-[#6D28D9]/20"
            />
            <button
              type="submit"
              disabled={!customGoodsInput.trim() || selectedCount >= maxGoods}
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] disabled:bg-slate-200 disabled:text-slate-500 text-white font-bold text-base transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6D28D9]/45"
            >
              <Plus className="w-5 h-5" />
              <span>추가하기</span>
            </button>
          </form>

          {customAddedItems.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {customAddedItems.map((item) => (
                <div
                  key={item.instanceId}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#F3E8FF] border-2 border-[#6D28D9] px-3.5 py-2 text-sm sm:text-base font-bold text-[#4C1D95]"
                >
                  <span>직접 입력: {item.name}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveInstance(item.instanceId)}
                    aria-label={`${item.name} 제거하기`}
                    className="p-0.5 rounded-md hover:bg-purple-200 text-[#6D28D9]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </SectionCard>

      {/* Q2. 캐릭터를 어떻게 넣을까요? */}
      <SectionCard
        title="Q2. 캐릭터를 어떻게 넣을까요?"
        description="Q1에서 고른 상품마다 캐릭터를 넣는 방법을 그림을 보고 골라 보세요."
      >
        {state.selectedGoods.length === 0 ? (
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-6 text-center text-base text-slate-600">
            위 Q1에서 만들고 싶은 굿즈를 선택하면 상품별 디자인 카드가 여기에 자동으로 나타나요!
          </div>
        ) : (
          <div className="space-y-6">
            {state.selectedGoods.map((item, idx) => {
              const def = !item.isCustom
                ? GOODS_DEFINITIONS.find((g) => g.id === item.goodsId)
                : undefined;
              const options = item.isCustom
                ? CUSTOM_GOODS_DESIGN_OPTIONS
                : def?.designOptions || CUSTOM_GOODS_DESIGN_OPTIONS;
              const isThreeOptionGoods = !item.isCustom && options.length === 3;
              const gridClass = isThreeOptionGoods
                ? 'grid grid-cols-1 sm:grid-cols-3 gap-4'
                : 'grid grid-cols-2 md:grid-cols-4 gap-3.5';

              return (
                <div
                  key={item.instanceId}
                  className="rounded-2xl border border-purple-200 bg-[#FAF9FC] p-4 sm:p-5 space-y-3.5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-lg sm:text-xl font-bold text-[#21172E]">
                      {idx + 1}. {item.name}
                    </h3>
                    <button
                      type="button"
                      onClick={() => handleRemoveInstance(item.instanceId)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-purple-200 bg-white hover:bg-rose-50 hover:border-rose-300 hover:text-rose-700 text-xs sm:text-sm font-semibold text-[#21172E] transition-colors"
                    >
                      <X className="w-4 h-4" />
                      <span>상품 빼기</span>
                    </button>
                  </div>

                  <div className={gridClass}>
                    {options.map((opt) => {
                      const isSelected = item.designOptionId === opt.id;
                      const optionImageSrc = !item.isCustom
                        ? GOODS_Q2_IMAGE_PATHS[item.goodsId]?.[opt.id]
                        : undefined;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSelectDesignOption(item.instanceId, opt.id)}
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
                            <GoodsOptionImage
                              src={optionImageSrc}
                              alt={opt.label}
                              fallbackGoodsId={item.isCustom ? 'custom' : item.goodsId}
                              fallbackVisualType={opt.visualType}
                            />
                          </div>

                          <span
                            className={`mt-2 pb-0.5 text-base sm:text-lg font-bold leading-snug break-keep ${
                              isSelected ? 'text-[#4C1D95]' : 'text-[#21172E]'
                            }`}
                          >
                            {opt.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {item.isCustom && item.designOptionId === 'custom' && (
                    <div className="max-w-md pt-1">
                      <label
                        htmlFor={`custom-design-${item.instanceId}`}
                        className="block text-sm font-bold text-[#21172E] mb-1"
                      >
                        원하는 디자인 방법을 적어 주세요
                      </label>
                      <input
                        id={`custom-design-${item.instanceId}`}
                        type="text"
                        value={item.customDesignText ?? ''}
                        onChange={(e) =>
                          handleCustomDesignTextChange(item.instanceId, e.target.value)
                        }
                        placeholder="예: 손잡이 쪽에 캐릭터 얼굴만 작게 넣기"
                        className="w-full rounded-xl border-2 border-[#6D28D9] bg-white px-4 py-2.5 text-base font-medium text-[#21172E] focus:outline-none focus:ring-4 focus:ring-[#6D28D9]/20"
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </SectionCard>

      {/* Q3. 굿즈는 어떤 색상으로 만들까요? */}
      <SectionCard
        title="Q3. 굿즈는 어떤 색상으로 만들까요?"
        description="캐릭터 색상이 아니라 굿즈 상품의 바탕 색상을 고르는 거예요. 인형이나 피규어는 원래 캐릭터 색상을 유지해요."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {GOODS_COLOR_MODES.map((mode) => {
            const isSelected = state.colorMode === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => handleColorModeChange(mode.id)}
                aria-pressed={isSelected}
                aria-label={`${mode.title} - ${mode.subtitle}`}
                className={`group relative flex flex-col items-center text-center rounded-2xl p-2.5 sm:p-3 transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6D28D9]/45 focus-visible:border-[#6D28D9] ${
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

                <div className="w-full max-w-[280px] aspect-square rounded-xl overflow-hidden bg-white flex items-center justify-center">
                  <GoodsOptionImage
                    src={GOODS_Q3_IMAGE_PATHS[mode.id]}
                    alt={mode.title}
                  />
                </div>

                <span
                  className={`mt-2.5 text-lg sm:text-xl font-extrabold leading-snug break-keep ${
                    isSelected ? 'text-[#4C1D95]' : 'text-[#21172E]'
                  }`}
                >
                  {mode.title}
                </span>
                <span
                  className={`mt-1 pb-0.5 text-sm sm:text-base leading-relaxed break-keep ${
                    isSelected ? 'text-[#4C1D95]' : 'text-[#4A3B5C]'
                  }`}
                >
                  {mode.subtitle}
                </span>
              </button>
            );
          })}
        </div>

        {state.colorMode === 'custom' && (
          <div className="mt-5 pt-4 border-t border-purple-100 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-sm sm:text-base font-bold text-[#21172E]">
                좋아하는 색상을 최대 3가지 골라 주세요
              </p>
              <span className="text-sm font-bold text-[#6D28D9] tabular-nums">
                선택한 색상: {state.customColors.length} / 3개
              </span>
            </div>

            {colorLimitMessage && (
              <p
                role="status"
                className="rounded-xl bg-[#FFF1E6] border border-amber-300 px-4 py-2.5 text-sm font-semibold text-[#21172E]"
              >
                {colorLimitMessage}
              </p>
            )}

            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
              {COLOR_OPTIONS.map((color) => {
                const isSelected = state.customColors.includes(color.id);
                return (
                  <button
                    key={color.id}
                    type="button"
                    onClick={() => handleToggleCustomColor(color.id)}
                    aria-pressed={isSelected}
                    className={`relative flex flex-col items-center gap-2 rounded-2xl p-3 transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6D28D9]/45 ${
                      isSelected
                        ? 'bg-[#F3E8FF] border-2 border-[#6D28D9] shadow-xs'
                        : 'bg-white border border-purple-200 hover:border-[#6D28D9]/70'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        color.needsBorder ? 'border-2 border-slate-300' : 'border border-black/10'
                      }`}
                      style={{ backgroundColor: color.hex }}
                    >
                      {isSelected && (
                        <Check
                          className={`w-5 h-5 stroke-[3] ${
                            color.id === '흰색' || color.id === '노란색'
                              ? 'text-[#21172E]'
                              : 'text-white'
                          }`}
                        />
                      )}
                    </span>
                    <span className="text-sm sm:text-base font-bold text-[#21172E]">{color.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </SectionCard>

      <PromptActionBar
        promptText={finalPromptText}
        canCopy={canCopy}
        disabledReason={disabledReason}
        onCopySuccess={handleSaveBatchOnCopy}
        editablePrompt={true}
        onPromptChange={handlePromptChange}
        isPromptEdited={Boolean(state.isPromptEdited)}
        onResetPromptToDefault={handleResetPromptToDefault}
        prevStepLabel="이전 단계 (STEP 2)"
        onPrevStep={onPrevStep}
        nextStepLabel="다음 단계 (STEP 4)"
        onNextStep={onNextStep}
      />
    </div>
  );
};
