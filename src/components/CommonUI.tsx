import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  FileText,
  RotateCcw,
  AlertCircle,
} from 'lucide-react';

interface SectionCardProps {
  title: string;
  description?: string;
  rightSlot?: React.ReactNode;
  children: React.ReactNode;
  id?: string;
}

export const SectionCard: React.FC<SectionCardProps> = ({
  title,
  description,
  rightSlot,
  children,
  id,
}) => {
  return (
    <section
      id={id}
      className="bg-white rounded-2xl border border-purple-200/80 shadow-xs p-5 sm:p-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#21172E] tracking-tight text-balance">
            {title}
          </h2>
          {description && (
            <p className="mt-1.5 text-sm sm:text-base text-[#4A3B5C] leading-relaxed">
              {description}
            </p>
          )}
        </div>
        {rightSlot && <div className="shrink-0">{rightSlot}</div>}
      </div>
      <div>{children}</div>
    </section>
  );
};

interface VisualSelectCardProps {
  selected: boolean;
  onClick: () => void;
  disabled?: boolean;
  label: string;
  sublabel?: string;
  visual?: React.ReactNode;
  largeVisual?: boolean;
  ariaLabel?: string;
  className?: string;
}

export const VisualSelectCard: React.FC<VisualSelectCardProps> = ({
  selected,
  onClick,
  disabled = false,
  label,
  sublabel,
  visual,
  largeVisual = false,
  ariaLabel,
  className = '',
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={selected}
      aria-label={ariaLabel || label}
      className={`group relative flex flex-col items-center text-center rounded-2xl transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6D28D9]/45 focus-visible:border-[#6D28D9] ${
        largeVisual ? 'p-2 sm:p-2.5' : 'p-2.5 sm:p-3'
      } ${
        selected
          ? 'bg-[#F3E8FF] border-2 border-[#6D28D9] shadow-sm'
          : disabled
            ? 'bg-slate-50 border border-slate-200 opacity-50 cursor-not-allowed'
            : 'bg-white border border-purple-200 hover:border-[#6D28D9]/70 hover:bg-[#F3E8FF]/40'
      } ${className}`}
    >
      {/* Selection Checkmark Indicator */}
      <span
        aria-hidden="true"
        className={`absolute top-2.5 right-2.5 z-10 w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
          selected
            ? 'bg-[#6D28D9] text-white shadow-xs'
            : 'bg-white/90 text-transparent border border-purple-300 group-hover:border-[#6D28D9]'
        }`}
      >
        <Check className="w-3.5 h-3.5 stroke-[3]" />
      </span>

      {visual && (
        <div
          className={`w-full rounded-xl overflow-hidden flex items-center justify-center bg-[#FFF1E6] ${
            largeVisual
              ? 'aspect-[6/5] mb-2'
              : 'aspect-square max-w-[132px] mb-2'
          }`}
        >
          {visual}
        </div>
      )}

      <span
        className={`text-sm sm:text-base font-bold leading-snug break-keep ${
          selected ? 'text-[#4C1D95]' : 'text-[#21172E]'
        }`}
      >
        {label}
      </span>

      {sublabel && (
        <span
          className={`mt-0.5 text-xs leading-snug break-keep ${
            selected ? 'text-[#6D28D9]' : 'text-[#5A4B6C]'
          }`}
        >
          {sublabel}
        </span>
      )}
    </button>
  );
};

interface PromptActionBarProps {
  promptText: string;
  canCopy: boolean;
  disabledReason?: string;
  onCopySuccess?: () => void;
  prevStepLabel?: string;
  nextStepLabel?: string;
  onPrevStep?: () => void;
  onNextStep?: () => void;
  secondaryPromptText?: string;
  secondaryPromptButtonLabel?: string;
  secondaryDescription?: string;
  secondaryViewButtonLabel?: string;
  secondaryCopySuccessMessage?: string;
  mainModeTabLabel?: string;
  secondaryModeTabLabel?: string;
  secondaryViewerLabel?: string;
  copySuccessMessage?: string;
  editablePrompt?: boolean;
  onPromptChange?: (nextText: string) => void;
  isPromptEdited?: boolean;
  onResetPromptToDefault?: () => void;
}

export const PromptActionBar: React.FC<PromptActionBarProps> = ({
  promptText,
  canCopy,
  disabledReason,
  onCopySuccess,
  prevStepLabel,
  nextStepLabel,
  onPrevStep,
  onNextStep,
  secondaryPromptText,
  secondaryPromptButtonLabel,
  secondaryDescription = '이미지 생성 횟수를 다 썼다면 소개서 글 내용만 먼저 만들 수 있어요.',
  secondaryViewButtonLabel = '글 내용 프롬프트 보기',
  secondaryCopySuccessMessage = '복사했어요! ChatGPT에 붙여넣어 소개서 글 내용을 만들어 보세요.',
  mainModeTabLabel = '이미지 소개서용',
  secondaryModeTabLabel = '글 내용용',
  secondaryViewerLabel = '소개서 글 내용 프롬프트',
  copySuccessMessage = '프롬프트를 복사했어요! ChatGPT에 붙여넣고 이미지를 만들어 보세요.',
  editablePrompt = false,
  onPromptChange,
  isPromptEdited = false,
  onResetPromptToDefault,
}) => {
  const [isPromptOpen, setIsPromptOpen] = useState(false);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed' | 'copied_secondary'>('idle');
  const [activePreviewMode, setActivePreviewMode] = useState<'main' | 'secondary'>('main');
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    setCopyStatus('idle');
  }, [promptText, secondaryPromptText]);

  useEffect(() => {
    if (!secondaryPromptText && activePreviewMode === 'secondary') {
      setActivePreviewMode('main');
    }
  }, [secondaryPromptText, activePreviewMode]);

  const performCopy = async (textToCopy: string, mode: 'main' | 'secondary') => {
    if (!textToCopy.trim()) return;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(textToCopy);
        setCopyStatus(mode === 'main' ? 'copied' : 'copied_secondary');
        if (mode === 'main' && onCopySuccess) onCopySuccess();
        return;
      }
      throw new Error('Clipboard API unavailable');
    } catch {
      try {
        const temp = document.createElement('textarea');
        temp.value = textToCopy;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(temp);
        if (ok) {
          setCopyStatus(mode === 'main' ? 'copied' : 'copied_secondary');
          if (mode === 'main' && onCopySuccess) onCopySuccess();
          return;
        }
      } catch {
        // Fallback failed -> show manual box
      }
      setActivePreviewMode(mode);
      setIsPromptOpen(true);
      setCopyStatus('failed');
      setTimeout(() => {
        textareaRef.current?.focus();
        textareaRef.current?.select();
      }, 50);
    }
  };

  const displayedPrompt =
    activePreviewMode === 'secondary' && secondaryPromptText ? secondaryPromptText : promptText;

  return (
    <div className="bg-white rounded-2xl border border-purple-200 shadow-sm p-5 sm:p-6 space-y-5">
      {!canCopy && disabledReason && (
        <div
          role="status"
          className="flex items-center gap-2.5 rounded-xl bg-[#FFF1E6] border border-amber-300 px-4 py-3 text-[#21172E] text-sm sm:text-base font-medium"
        >
          <AlertCircle className="w-5 h-5 shrink-0 text-amber-700" />
          <span>{disabledReason}</span>
        </div>
      )}

      {(copyStatus === 'copied' || copyStatus === 'copied_secondary') && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-xl bg-[#F3E8FF] border-2 border-[#6D28D9] px-4 py-3.5 text-[#21172E]"
        >
          <p className="font-bold text-base flex items-center gap-2 text-[#4C1D95]">
            <Check className="w-5 h-5 text-[#6D28D9] shrink-0 stroke-[3]" />
            <span>
              {copyStatus === 'copied' ? copySuccessMessage : secondaryCopySuccessMessage}
            </span>
          </p>
        </div>
      )}

      {copyStatus === 'failed' && (
        <div
          role="alert"
          className="rounded-xl bg-rose-50 border border-rose-300 px-4 py-3 text-rose-900 text-sm sm:text-base"
        >
          <p className="font-bold">자동 복사에 실패했어요.</p>
          <p className="mt-0.5">아래 상자의 글자를 모두 선택한 뒤 Ctrl+C를 눌러 직접 복사해 주세요.</p>
        </div>
      )}

      {/* Primary Action Buttons Row: '프롬프트 복사하기'를 가장 눈에 띄게 배치 */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <button
          type="button"
          disabled={!canCopy}
          onClick={() => performCopy(promptText, 'main')}
          className={`flex-[1.5] inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl font-extrabold text-lg transition-all focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6D28D9]/45 ${
            canCopy
              ? 'bg-[#6D28D9] hover:bg-[#5B21B6] active:scale-[0.99] text-white shadow-md'
              : 'bg-slate-200 text-slate-500 cursor-not-allowed'
          }`}
        >
          <Copy className="w-5 h-5 shrink-0" />
          <span>프롬프트 복사하기</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActivePreviewMode('main');
            setIsPromptOpen((prev) => !prev);
          }}
          aria-expanded={isPromptOpen}
          className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-xl border border-purple-200 bg-[#FAF9FC] hover:bg-[#F3E8FF]/60 text-[#21172E] font-bold text-base transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6D28D9]/40"
        >
          <span>생성된 프롬프트 확인하기</span>
          {isPromptOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>
      </div>

      {/* Secondary Prompt Option (STEP 1 front full-body prompt / STEP 4 text-only prompt) */}
      {secondaryPromptButtonLabel && (
        <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-purple-100">
          <p className="text-sm text-[#4A3B5C] leading-relaxed">{secondaryDescription}</p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={!canCopy || !secondaryPromptText}
              onClick={() => {
                setActivePreviewMode('secondary');
                setIsPromptOpen(true);
              }}
              className="px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#21172E] bg-[#FAF9FC] border border-purple-200 hover:bg-[#F3E8FF] disabled:opacity-50 disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6D28D9]/40"
            >
              {secondaryViewButtonLabel}
            </button>
            <button
              type="button"
              disabled={!canCopy || !secondaryPromptText}
              onClick={() => performCopy(secondaryPromptText || '', 'secondary')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-[#4C1D95] bg-[#F3E8FF] border-2 border-[#6D28D9]/50 hover:bg-purple-200/70 disabled:bg-slate-100 disabled:border-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6D28D9]/45"
            >
              <FileText className="w-4 h-4 shrink-0" />
              <span>{secondaryPromptButtonLabel}</span>
            </button>
          </div>
        </div>
      )}

      {/* Collapsible Prompt Textarea */}
      {isPromptOpen && (() => {
        const isMainEditable = editablePrompt && activePreviewMode === 'main';
        return (
          <div className="pt-2 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="generated-prompt-viewer"
                className="text-sm font-bold text-[#21172E]"
              >
                {activePreviewMode === 'secondary'
                  ? secondaryViewerLabel
                  : isMainEditable
                    ? 'ChatGPT에 붙여넣을 프롬프트 (직접 수정 가능)'
                    : 'ChatGPT에 붙여넣을 프롬프트'}
              </label>

              <div className="flex items-center gap-2">
                {isMainEditable && isPromptEdited && onResetPromptToDefault && (
                  <button
                    type="button"
                    onClick={onResetPromptToDefault}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-purple-200 bg-white hover:bg-[#F3E8FF]/60 text-xs font-bold text-[#4C1D95] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>기본 프롬프트로 되돌리기</span>
                  </button>
                )}
                {secondaryPromptText && (
                  <div className="flex items-center gap-1.5 text-xs">
                    <button
                      type="button"
                      onClick={() => setActivePreviewMode('main')}
                      className={`px-2.5 py-1 rounded-md font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] ${
                        activePreviewMode === 'main'
                          ? 'bg-[#6D28D9] text-white'
                          : 'bg-slate-100 text-[#4A3B5C]'
                      }`}
                    >
                      {mainModeTabLabel}
                    </button>
                    <button
                      type="button"
                      onClick={() => setActivePreviewMode('secondary')}
                      className={`px-2.5 py-1 rounded-md font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] ${
                        activePreviewMode === 'secondary'
                          ? 'bg-[#6D28D9] text-white'
                          : 'bg-slate-100 text-[#4A3B5C]'
                      }`}
                    >
                      {secondaryModeTabLabel}
                    </button>
                  </div>
                )}
              </div>
            </div>

            <textarea
              id="generated-prompt-viewer"
              ref={textareaRef}
              readOnly={!isMainEditable}
              value={
                isMainEditable
                  ? displayedPrompt
                  : displayedPrompt || '필수 항목을 먼저 선택하거나 입력하면 프롬프트가 완성돼요.'
              }
              onChange={
                isMainEditable
                  ? (e) => onPromptChange?.(e.target.value)
                  : undefined
              }
              onClick={
                isMainEditable
                  ? undefined
                  : (e) => e.currentTarget.select()
              }
              placeholder={
                isMainEditable
                  ? '프롬프트 내용을 자유롭게 수정하거나 원하는 문장을 입력해 주세요.'
                  : undefined
              }
              rows={isMainEditable ? 11 : 7}
              className={`w-full rounded-xl p-4 text-sm sm:text-base text-[#21172E] leading-relaxed focus:outline-none focus:ring-4 focus:ring-[#6D28D9]/30 ${
                isMainEditable
                  ? 'border-2 border-purple-200 bg-white focus:border-[#6D28D9] min-h-[260px] resize-y'
                  : 'border border-purple-200 bg-[#FAF9FC]'
              }`}
            />

            {isMainEditable && (
              <p className="text-xs sm:text-sm text-[#5A4B6C]">
                원하는 문장을 추가하거나 수정하면 &apos;프롬프트 복사하기&apos;를 눌렀을 때 수정한 내용이 그대로 복사돼요.
              </p>
            )}
          </div>
        );
      })()}

      {/* Step Navigation Row */}
      <div className="pt-3 border-t border-purple-100 flex items-center justify-between gap-3">
        {onPrevStep && prevStepLabel ? (
          <button
            type="button"
            onClick={onPrevStep}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-purple-200 bg-white hover:bg-[#F3E8FF]/60 text-[#21172E] font-bold text-base transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6D28D9]/40"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>{prevStepLabel}</span>
          </button>
        ) : (
          <div />
        )}

        {onNextStep && nextStepLabel ? (
          <button
            type="button"
            onClick={onNextStep}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#6D28D9] hover:bg-[#5B21B6] text-white font-bold text-base transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6D28D9]/45"
          >
            <span>{nextStepLabel}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        ) : (
          <div />
        )}
      </div>
    </div>
  );
};

interface StepHeaderBannerProps {
  stepNumber: number;
  title: string;
  subtitle?: string;
  description: string;
  onResetStep: () => void;
  showExampleNote?: boolean;
  heroShowcase?: React.ReactNode;
}

export const StepHeaderBanner: React.FC<StepHeaderBannerProps> = ({
  stepNumber,
  title,
  subtitle,
  description,
  onResetStep,
  showExampleNote = true,
  heroShowcase,
}) => {
  return (
    <div className="bg-white rounded-2xl border border-purple-200 p-5 sm:p-7">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        {/* 왼쪽: 제목, 짧은 안내, 실습 안내, 이 단계 초기화 */}
        <div className="flex-1 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm font-extrabold text-[#6D28D9] flex items-center gap-2">
              <span>STEP {stepNumber}</span>
              {subtitle && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{subtitle}</span>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={onResetStep}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-purple-200 bg-white hover:bg-[#F3E8FF]/60 text-[#21172E] text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6D28D9]/40"
            >
              <RotateCcw className="w-4 h-4" />
              <span>이 단계 초기화</span>
            </button>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#21172E] tracking-tight text-balance">
            {title}
          </h1>
          <p className="text-base sm:text-lg text-[#4A3B5C] font-medium">
            {description}
          </p>

          {showExampleNote && (
            <div className="rounded-xl bg-[#FFF1E6] border border-orange-200/80 px-4 py-3 text-xs sm:text-sm text-[#21172E] leading-relaxed">
              실습 안내: 아래 그림은 선택을 돕기 위한 참고용 예시예요. 내가 고른 내용을 복사해서 ChatGPT에 붙여넣으면 나만의 캐릭터가 완성돼요!
            </div>
          )}
        </div>

        {/* 오른쪽 (모바일에서는 제목·안내 아래): 큰 완성 예시 */}
        {heroShowcase && <div className="shrink-0 flex justify-center">{heroShowcase}</div>}
      </div>
    </div>
  );
};

interface ConfirmModalProps {
  open: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
  open,
  title,
  message,
  confirmLabel,
  onConfirm,
  onCancel,
}) => {
  const cancelBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (open) {
      cancelBtnRef.current?.focus();
    }
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#21172E]/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
    >
      <div className="bg-white rounded-2xl border border-purple-200 shadow-xl max-w-md w-full p-6 space-y-4">
        <h2 id="confirm-modal-title" className="text-xl font-bold text-[#21172E]">
          {title}
        </h2>
        <p className="text-base text-[#4A3B5C] leading-relaxed">{message}</p>
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            ref={cancelBtnRef}
            type="button"
            onClick={onCancel}
            className="px-5 py-2.5 rounded-xl border border-purple-200 bg-white hover:bg-[#F3E8FF]/50 text-[#21172E] font-bold text-base focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#6D28D9]/40"
          >
            취소
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-base focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-rose-500/40"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
};
