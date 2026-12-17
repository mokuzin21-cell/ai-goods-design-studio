import React, { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { ConfirmModal } from './components/CommonUI';
import { Step1Character } from './components/Step1Character';
import { Step2Stickers } from './components/Step2Stickers';
import { Step3Goods } from './components/Step3Goods';
import { Step4Intro } from './components/Step4Intro';
import { StepTabIllustration } from './components/illustrations/SpitzIllustrations';
import {
  Step1State,
  Step2State,
  Step3State,
  Step4CharacterInfo,
  Step4GoodsEntry,
  Step4State,
  StepId,
  StudioAppState,
} from './types';
import {
  deriveStep4CharacterInfoFromStep1,
  getGoodsDesignShortLabel,
  sanitizeStep4CharacterField,
} from './utils/promptGenerators';

const STORAGE_KEY = 'ai_design_goods_studio_v1';

const createDefaultStep1 = (): Step1State => ({
  material1: '',
  material2: '',
  characterName: '',
  colorMode: 'ai',
  colors: [],
  features: [],
  customFeatureEnabled: false,
  customFeatureText: '',
  noFeatures: false,
  mood: '',
  artStyle: '',
  personality: '',
  trait: '',
  specialPower: '',
  outputFormat: 'single',
});

const createDefaultStep2 = (): Step2State => ({
  stickerCount: 4,
  selectedPoses: [],
  stickerFraming: 'face_and_hands',
  textMode: 'image_only',
  poseTexts: {},
  backgroundMode: 'white',
  customBackgroundText: '',
});

const createDefaultStep3 = (): Step3State => ({
  selectedGoods: [],
  colorMode: 'ai',
  customColors: [],
  history: [],
  editedPrompt: '',
  isPromptEdited: false,
});

const createDefaultStep4 = (step1: Step1State = createDefaultStep1()): Step4State => ({
  characterInfo: deriveStep4CharacterInfoFromStep1(step1),
  editedCharacterFields: {},
  createReason: '',
  createReasonCustom: '',
  madeGoods: [],
  hasManuallyEditedGoods: false,
  favoriteGoodsEntryId: '',
  favoriteReason: '',
  favoriteReasonCustom: '',
  giftRecipient: '',
  giftRecipientCustom: '',
  introStyle: 'ai',
});

function syncStep4CharacterInfo(step1: Step1State, currentStep4: Step4State): Step4State {
  const derived = deriveStep4CharacterInfoFromStep1(step1);
  const edited = currentStep4.editedCharacterFields || {};
  const currentInfo = currentStep4.characterInfo || derived;

  const nextInfo: Step4CharacterInfo = {
    characterName: edited.characterName ? currentInfo.characterName : derived.characterName,
    material: edited.material ? currentInfo.material : derived.material,
    personality: edited.personality ? currentInfo.personality : derived.personality,
    trait: edited.trait ? currentInfo.trait : derived.trait,
    specialPower: edited.specialPower ? currentInfo.specialPower : derived.specialPower,
    colors: edited.colors ? currentInfo.colors : derived.colors,
    features: edited.features ? currentInfo.features : derived.features,
    mood: edited.mood ? currentInfo.mood : derived.mood,
    artStyle: edited.artStyle ? currentInfo.artStyle : derived.artStyle,
  };

  return {
    ...currentStep4,
    characterInfo: nextInfo,
    editedCharacterFields: edited,
  };
}

const createDefaultState = (): StudioAppState => ({
  activeStep: 1,
  step1: createDefaultStep1(),
  step2: createDefaultStep2(),
  step3: createDefaultStep3(),
  step4: createDefaultStep4(),
});

function loadInitialState(): StudioAppState {
  const defaults = createDefaultState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<StudioAppState>;

    const activeStep: StepId =
      parsed.activeStep === 1 ||
      parsed.activeStep === 2 ||
      parsed.activeStep === 3 ||
      parsed.activeStep === 4
        ? parsed.activeStep
        : 1;

    const mergedStep1: Step1State = {
      ...defaults.step1,
      ...(parsed.step1 || {}),
    };
    if (typeof mergedStep1.personality !== 'string') mergedStep1.personality = '';
    if (typeof mergedStep1.trait !== 'string') mergedStep1.trait = '';
    if (typeof mergedStep1.specialPower !== 'string') mergedStep1.specialPower = '';
    if (mergedStep1.outputFormat !== 'single' && mergedStep1.outputFormat !== 'sheet') {
      mergedStep1.outputFormat = 'single';
    }

    const mergedStep2: Step2State = {
      ...defaults.step2,
      ...(parsed.step2 || {}),
    };
    if (
      mergedStep2.stickerFraming !== 'face_only' &&
      mergedStep2.stickerFraming !== 'face_and_hands' &&
      mergedStep2.stickerFraming !== 'full_body'
    ) {
      mergedStep2.stickerFraming = 'face_and_hands';
    }

    const defaultStep4 = createDefaultStep4(mergedStep1);
    const parsedStep4: Partial<Step4State> = parsed.step4 || {};
    const parsedCharInfo = parsedStep4.characterInfo;
    const mergedCharInfo: Step4CharacterInfo = parsedCharInfo
      ? {
          characterName: sanitizeStep4CharacterField(parsedCharInfo.characterName),
          material: sanitizeStep4CharacterField(parsedCharInfo.material),
          personality: sanitizeStep4CharacterField(parsedCharInfo.personality),
          trait: sanitizeStep4CharacterField(parsedCharInfo.trait),
          specialPower: sanitizeStep4CharacterField(parsedCharInfo.specialPower),
          colors: sanitizeStep4CharacterField(parsedCharInfo.colors),
          features: sanitizeStep4CharacterField(parsedCharInfo.features),
          mood: sanitizeStep4CharacterField(parsedCharInfo.mood),
          artStyle: sanitizeStep4CharacterField(parsedCharInfo.artStyle),
        }
      : defaultStep4.characterInfo;

    const mergedStep4 = syncStep4CharacterInfo(mergedStep1, {
      ...defaultStep4,
      ...parsedStep4,
      characterInfo: mergedCharInfo,
      editedCharacterFields: parsedStep4.editedCharacterFields || {},
    });

    const mergedStep3: Step3State = {
      ...defaults.step3,
      ...(parsed.step3 || {}),
    };
    if (typeof mergedStep3.editedPrompt !== 'string') mergedStep3.editedPrompt = '';
    if (typeof mergedStep3.isPromptEdited !== 'boolean') mergedStep3.isPromptEdited = false;

    return {
      activeStep,
      step1: mergedStep1,
      step2: mergedStep2,
      step3: mergedStep3,
      step4: mergedStep4,
    };
  } catch {
    return defaults;
  }
}

const STEP_TABS: { id: StepId; code: string; label: string }[] = [
  { id: 1, code: 'STEP 1', label: '캐릭터 디자인' },
  { id: 2, code: 'STEP 2', label: '캐릭터 스티커' },
  { id: 3, code: 'STEP 3', label: '디자인 굿즈' },
  { id: 4, code: 'STEP 4', label: '굿즈 소개서' },
];

export default function App() {
  const [state, setState] = useState<StudioAppState>(() => loadInitialState());
  const [confirmGlobalResetOpen, setConfirmGlobalResetOpen] = useState(false);
  const [confirmStepReset, setConfirmStepReset] = useState<StepId | null>(null);

  // 브라우저 localStorage 자동 저장
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage quota or private browsing ignore
    }
  }, [state]);

  const mapStep3ToStep4Goods = (step3: Step3State): Step4GoodsEntry[] =>
    step3.selectedGoods.map((item) => ({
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

  const goToStep = (step: StepId) => {
    setState((prev) => ({ ...prev, activeStep: step }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStep3Change = (nextStep3: Step3State) => {
    setState((prev) => {
      let nextStep4 = prev.step4;
      if (!prev.step4.hasManuallyEditedGoods) {
        const syncedGoods = mapStep3ToStep4Goods(nextStep3);
        const stillHasFav = syncedGoods.some(
          (g) => g.entryId === prev.step4.favoriteGoodsEntryId
        );
        nextStep4 = {
          ...prev.step4,
          madeGoods: syncedGoods,
          favoriteGoodsEntryId: stillHasFav ? prev.step4.favoriteGoodsEntryId : '',
        };
      }
      return {
        ...prev,
        step3: nextStep3,
        step4: nextStep4,
      };
    });
  };

  const handleGlobalResetConfirm = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setState(createDefaultState());
    setConfirmGlobalResetOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStepResetConfirm = () => {
    if (!confirmStepReset) return;
    setState((prev) => {
      if (confirmStepReset === 1) {
        const resetStep1 = createDefaultStep1();
        return {
          ...prev,
          step1: resetStep1,
          step4: syncStep4CharacterInfo(resetStep1, prev.step4),
        };
      }
      if (confirmStepReset === 2) {
        return { ...prev, step2: createDefaultStep2() };
      }
      if (confirmStepReset === 3) {
        const emptyStep3 = createDefaultStep3();
        return {
          ...prev,
          step3: emptyStep3,
          step4: prev.step4.hasManuallyEditedGoods
            ? prev.step4
            : { ...prev.step4, madeGoods: [], favoriteGoodsEntryId: '' },
        };
      }
      return {
        ...prev,
        step4: {
          ...createDefaultStep4(prev.step1),
          madeGoods: mapStep3ToStep4Goods(prev.step3),
        },
      };
    });
    setConfirmStepReset(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9FC] text-[#21172E]">
      {/* 상단 서비스 헤더 */}
      <header className="bg-white border-b border-purple-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 sm:py-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#21172E] tracking-tight">
              AI 디자인 굿즈 스튜디오
            </h1>
            <p className="text-sm sm:text-base font-semibold text-[#6D28D9] mt-0.5">
              AI와 함께 나만의 특별한 굿즈를 만들어요!
            </p>
          </div>

          <button
            type="button"
            onClick={() => setConfirmGlobalResetOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-800 font-bold text-sm sm:text-base transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-rose-500/30"
          >
            <RotateCcw className="w-4 h-4" />
            <span>전체 초기화</span>
          </button>
        </div>

        {/* 4단계 STEP 탭 바 */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-4">
          <nav
            aria-label="제작 단계 선택"
            role="tablist"
            className="grid grid-cols-2 lg:grid-cols-4 gap-2.5"
          >
            {STEP_TABS.map((tab) => {
              const isActive = state.activeStep === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => goToStep(tab.id)}
                  className={`flex items-center gap-3 rounded-2xl p-3 text-left transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6D28D9]/45 ${
                    isActive
                      ? 'bg-[#F3E8FF] border-2 border-[#6D28D9] shadow-xs'
                      : 'bg-white border border-purple-200 hover:border-[#6D28D9]/70 hover:bg-[#F3E8FF]/40'
                  }`}
                >
                  <StepTabIllustration step={tab.id} />
                  <div className="min-w-0">
                    <div
                      className={`text-xs font-extrabold ${
                        isActive ? 'text-[#6D28D9]' : 'text-[#5A4B6C]'
                      }`}
                    >
                      {tab.code}
                    </div>
                    <div
                      className={`text-sm sm:text-base font-bold truncate ${
                        isActive ? 'text-[#4C1D95]' : 'text-[#21172E]'
                      }`}
                    >
                      {tab.label}
                    </div>
                  </div>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* 단계별 메인 본문 */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {state.activeStep === 1 && (
          <Step1Character
            state={state.step1}
            onChange={(step1) =>
              setState((prev) => ({
                ...prev,
                step1,
                step4: syncStep4CharacterInfo(step1, prev.step4),
              }))
            }
            onResetStep={() => setConfirmStepReset(1)}
            onNextStep={() => goToStep(2)}
          />
        )}

        {state.activeStep === 2 && (
          <Step2Stickers
            state={state.step2}
            onChange={(step2) => setState((prev) => ({ ...prev, step2 }))}
            onResetStep={() => setConfirmStepReset(2)}
            onPrevStep={() => goToStep(1)}
            onNextStep={() => goToStep(3)}
          />
        )}

        {state.activeStep === 3 && (
          <Step3Goods
            state={state.step3}
            onChange={handleStep3Change}
            onResetStep={() => setConfirmStepReset(3)}
            onPrevStep={() => goToStep(2)}
            onNextStep={() => goToStep(4)}
          />
        )}

        {state.activeStep === 4 && (
          <Step4Intro
            appState={state}
            onChange={(step4) => setState((prev) => ({ ...prev, step4 }))}
            onResetStep={() => setConfirmStepReset(4)}
            onPrevStep={() => goToStep(3)}
          />
        )}
      </main>

      <footer className="border-t border-purple-200/80 bg-white/80 py-5 px-4 text-center text-xs sm:text-sm text-[#5A4B6C]">
        AI 디자인 굿즈 스튜디오 V1.0 · 모든 입력 내용은 이 컴퓨터의 브라우저에만 안전하게 저장돼요.
      </footer>

      {/* 전체 초기화 확인 모달 */}
      <ConfirmModal
        open={confirmGlobalResetOpen}
        title="처음부터 다시 만들까요?"
        message="전체 초기화를 누르면 STEP 1부터 STEP 4까지 입력한 모든 내용이 지워지고 처음 상태로 돌아가요."
        confirmLabel="모두 지우고 초기화"
        onConfirm={handleGlobalResetConfirm}
        onCancel={() => setConfirmGlobalResetOpen(false)}
      />

      {/* 단계별 초기화 확인 모달 */}
      <ConfirmModal
        open={confirmStepReset !== null}
        title={`STEP ${confirmStepReset ?? ''} 선택을 지울까요?`}
        message="현재 보고 있는 단계에서 고른 내용만 지워지고 다른 단계 내용은 그대로 남아요."
        confirmLabel="이 단계 초기화"
        onConfirm={handleStepResetConfirm}
        onCancel={() => setConfirmStepReset(null)}
      />
    </div>
  );
}
