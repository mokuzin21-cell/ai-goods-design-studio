export type StepId = 1 | 2 | 3 | 4;

export type ArtStyleId =
  | '3d'
  | 'webtoon'
  | 'chibi'
  | 'game2d'
  | 'pixel'
  | 'watercolor';

export type MoodId =
  | 'cute'
  | 'cool'
  | 'funny'
  | 'brave'
  | 'mysterious'
  | 'spooky';

export type CharacterOutputFormat = 'single' | 'sheet';

export interface Step1State {
  material1: string;
  material2: string;
  characterName: string;
  colorMode: 'ai' | 'custom';
  colors: string[];
  features: string[];
  customFeatureEnabled: boolean;
  customFeatureText: string;
  noFeatures: boolean;
  mood: MoodId | '';
  artStyle: ArtStyleId | '';
  personality: string;
  trait: string;
  specialPower: string;
  outputFormat: CharacterOutputFormat;
}

export type StickerCount = 4 | 6 | 8;
export type StickerFraming = 'face_only' | 'face_and_hands' | 'full_body';
export type StickerTextMode = 'image_only' | 'image_and_text';
export type StickerBackgroundMode = 'transparent' | 'white' | 'pastel' | 'custom';

export interface Step2State {
  stickerCount: StickerCount;
  selectedPoses: string[];
  stickerFraming: StickerFraming;
  textMode: StickerTextMode;
  poseTexts: Record<string, string>;
  backgroundMode: StickerBackgroundMode;
  customBackgroundText: string;
}

export type GoodsColorMode = 'ai' | 'pastel' | 'colorful' | 'custom';

export interface SelectedGoodsItem {
  instanceId: string;
  goodsId: string; // predefined goods id or 'custom'
  name: string;
  isCustom: boolean;
  designOptionId: string;
  customDesignText?: string;
}

export interface GoodsBatchRecord {
  id: string;
  createdAt: string;
  items: SelectedGoodsItem[];
  colorMode: GoodsColorMode;
  customColors: string[];
}

export interface Step3State {
  selectedGoods: SelectedGoodsItem[];
  colorMode: GoodsColorMode;
  customColors: string[];
  history: GoodsBatchRecord[];
  editedPrompt: string;
  isPromptEdited: boolean;
}

export type IntroStyleId =
  | 'ai'
  | 'cute'
  | 'dynamic'
  | 'colorful'
  | 'clean';

export interface Step4GoodsEntry {
  entryId: string;
  goodsId: string;
  name: string;
  isCustom: boolean;
  designLabel?: string;
}

export interface Step4CharacterInfo {
  characterName: string;
  material: string;
  personality: string;
  trait: string;
  specialPower: string;
  colors: string;
  features: string;
  mood: string;
  artStyle: string;
}

export interface Step4State {
  characterInfo: Step4CharacterInfo;
  editedCharacterFields: Partial<Record<keyof Step4CharacterInfo, boolean>>;
  createReason: string;
  createReasonCustom: string;
  madeGoods: Step4GoodsEntry[];
  hasManuallyEditedGoods: boolean;
  favoriteGoodsEntryId: string;
  favoriteReason: string;
  favoriteReasonCustom: string;
  giftRecipient: string;
  giftRecipientCustom: string;
  introStyle: IntroStyleId;
}

export interface StudioAppState {
  activeStep: StepId;
  step1: Step1State;
  step2: Step2State;
  step3: Step3State;
  step4: Step4State;
}
