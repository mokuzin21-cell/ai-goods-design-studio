import {
  ArtStyleId,
  CharacterOutputFormat,
  IntroStyleId,
  MoodId,
  StickerCount,
  StickerFraming,
} from '../types';

export interface ColorOption {
  id: string;
  name: string;
  hex: string;
  needsBorder?: boolean;
}

export const COLOR_OPTIONS: ColorOption[] = [
  { id: '빨간색', name: '빨간색', hex: '#EF4444' },
  { id: '주황색', name: '주황색', hex: '#F97316' },
  { id: '노란색', name: '노란색', hex: '#FACC15', needsBorder: true },
  { id: '초록색', name: '초록색', hex: '#22C55E' },
  { id: '하늘색', name: '하늘색', hex: '#38BDF8' },
  { id: '파란색', name: '파란색', hex: '#2563EB' },
  { id: '보라색', name: '보라색', hex: '#A855F7' },
  { id: '분홍색', name: '분홍색', hex: '#F472B6' },
  { id: '갈색', name: '갈색', hex: '#92400E' },
  { id: '흰색', name: '흰색', hex: '#FFFFFF', needsBorder: true },
  { id: '회색', name: '회색', hex: '#94A3B8' },
  { id: '검은색', name: '검은색', hex: '#1E293B' },
];

export const MATERIAL_EXAMPLES: string[] = [
  '하얀색 스피츠',
  '스프런키',
  '고양이',
  '공룡',
  '로봇',
  '자동차',
  '딸기',
  '우주',
];

export const CHARACTER_NAME_EXAMPLES: string[] = [
  '구름이',
  '별이',
  '초코',
  '뮤직이',
];

export interface FeatureCategory {
  id: string;
  label: string;
  items: { id: string; label: string }[];
}

export const FEATURE_CATEGORIES: FeatureCategory[] = [
  {
    id: 'accessory',
    label: '액세서리',
    items: [
      { id: '헤드폰', label: '헤드폰' },
      { id: '안경', label: '안경' },
      { id: '모자', label: '모자' },
      { id: '리본', label: '리본' },
      { id: '왕관', label: '왕관' },
    ],
  },
  {
    id: 'outfit',
    label: '의상',
    items: [
      { id: '망토', label: '망토' },
      { id: '목도리', label: '목도리' },
      { id: '후드티', label: '후드티' },
      { id: '우주복', label: '우주복' },
    ],
  },
  {
    id: 'appearance',
    label: '외형',
    items: [
      { id: '큰 눈', label: '큰 눈' },
      { id: '긴 귀', label: '긴 귀' },
      { id: '복슬복슬한 털', label: '복슬복슬한 털' },
      { id: '작은 날개', label: '작은 날개' },
      { id: '동글동글한 모양', label: '동글동글한 모양' },
      { id: '반짝이는 몸', label: '반짝이는 몸' },
      { id: '특별한 무늬', label: '특별한 무늬' },
      { id: '투명한 몸', label: '투명한 몸' },
    ],
  },
  {
    id: 'prop',
    label: '소품',
    items: [
      { id: '마이크', label: '마이크' },
      { id: '악기', label: '악기' },
      { id: '게임기', label: '게임기' },
      { id: '마법 지팡이', label: '마법 지팡이' },
    ],
  },
];

export const MOOD_OPTIONS: { id: MoodId; label: string; promptDesc: string }[] = [
  { id: 'cute', label: '귀여운', promptDesc: '사랑스럽고 귀여운' },
  { id: 'cool', label: '멋진', promptDesc: '세련되고 멋진' },
  { id: 'funny', label: '재미있는', promptDesc: '유쾌하고 재미있는' },
  { id: 'brave', label: '용감한', promptDesc: '씩씩하고 용감한' },
  { id: 'mysterious', label: '신비로운', promptDesc: '몽환적이고 신비로운' },
  { id: 'spooky', label: '으스스한', promptDesc: '오싹하지만 매력적인 으스스한' },
];

export const ART_STYLE_OPTIONS: {
  id: ArtStyleId;
  label: string;
  promptDesc: string;
}[] = [
  {
    id: '3d',
    label: '3D 애니메이션',
    promptDesc: '입체감과 부드러운 조명이 살아있는 3D 애니메이션 스타일',
  },
  {
    id: 'webtoon',
    label: '웹툰',
    promptDesc: '깔끔한 외곽선과 선명한 명암이 돋보이는 한국 웹툰 일러스트 스타일',
  },
  {
    id: 'chibi',
    label: '치비',
    promptDesc: '큰 머리와 아담한 몸 비율의 사랑스러운 SD 치비 캐릭터 스타일',
  },
  {
    id: 'game2d',
    label: '2D 게임',
    promptDesc: '또렷한 실루엣과 생동감 있는 채색의 2D 게임 캐릭터 아트 스타일',
  },
  {
    id: 'pixel',
    label: '픽셀아트',
    promptDesc: '아기자기한 도트 그래픽이 매력적인 깔끔한 픽셀아트 스타일',
  },
  {
    id: 'watercolor',
    label: '수채화',
    promptDesc: '맑고 따뜻한 물감 번짐이 느껴지는 손그림 수채화 일러스트 스타일',
  },
];

export const CHARACTER_OUTPUT_FORMAT_OPTIONS: {
  id: CharacterOutputFormat;
  label: string;
  description: string;
}[] = [
  {
    id: 'single',
    label: '캐릭터 한 장',
    description: '캐릭터 한 명을 머리부터 발끝까지 보여줘요.',
  },
  {
    id: 'sheet',
    label: '캐릭터 설정집',
    description: '캐릭터의 앞·옆·뒤 모습과 특징을 한 장에 보여줘요.',
  },
];

export const STICKER_COUNT_OPTIONS: {
  count: StickerCount;
  label: string;
  layoutLabel: string;
}[] = [
  { count: 4, label: '4개', layoutLabel: '2열 × 2행' },
  { count: 6, label: '6개', layoutLabel: '3열 × 2행' },
  { count: 8, label: '8개', layoutLabel: '4열 × 2행' },
];

export const STICKER_FRAMING_OPTIONS: {
  id: StickerFraming;
  label: string;
  description: string;
  promptDesc: string;
}[] = [
  {
    id: 'face_only',
    label: '얼굴만',
    description: '얼굴을 크게 보여주고 표정이 잘 보이게 해요.',
    promptDesc: '모든 스티커는 캐릭터의 얼굴(어깨 위 또는 머리 중심)을 크게 클로즈업해서 표정이 또렷하게 잘 보이도록 그려 줘.',
  },
  {
    id: 'face_and_hands',
    label: '얼굴과 손',
    description: '얼굴과 상반신을 보여주고 손동작을 살려요.',
    promptDesc: '모든 스티커는 캐릭터의 얼굴과 상반신이 함께 보이게 그리고, 엄지 척이나 손 흔들기 같은 손동작이 살아나도록 표현해 줘. 동작에 필요한 손과 팔이 프레임 밖으로 잘리지 않게 꼭 다 담아 줘.',
  },
  {
    id: 'full_body',
    label: '머리부터 발끝까지',
    description: '캐릭터의 옷, 신발, 움직임이 보이도록 전신을 담아요.',
    promptDesc: '모든 스티커는 캐릭터의 옷, 신발, 포즈의 움직임까지 모두 보이도록 머리부터 발끝까지 전신 구도로 그려 줘.',
  },
];

export interface StickerPoseOption {
  id: string;
  group: 'emotion' | 'action';
  emoji: string;
  label: string;
  phrases: string[];
}

export const STICKER_POSE_OPTIONS: StickerPoseOption[] = [
  // 감정과 표정 (12개)
  {
    id: 'emotion_happy',
    group: 'emotion',
    emoji: '😊',
    label: '기뻐요',
    phrases: ['기뻐요!', '신난다!', '행복해!', '웃어요!', '기분 최고!', '좋아요!'],
  },
  {
    id: 'emotion_joyful',
    group: 'emotion',
    emoji: '😆',
    label: '즐거워요',
    phrases: ['즐거워요!', '하하하!', '너무 재밌어!', '신나 신나!', '꿀잼!', '꺄르르!'],
  },
  {
    id: 'emotion_sad',
    group: 'emotion',
    emoji: '😢',
    label: '슬퍼요',
    phrases: ['슬퍼요...', '훌쩍...', '눈물 나...', '속상해...', '위로해 줘!', '흑흑...'],
  },
  {
    id: 'emotion_angry',
    group: 'emotion',
    emoji: '😠',
    label: '화났어요',
    phrases: ['화났어!', '흥!', '삐졌어!', '참을 수 없어!', '으르렁!', '메롱!'],
  },
  {
    id: 'emotion_surprised',
    group: 'emotion',
    emoji: '😮',
    label: '놀랐어요',
    phrases: ['깜짝이야!', '헐!', '세상에!', '어머나!', '대박!', '우와!'],
  },
  {
    id: 'emotion_shy',
    group: 'emotion',
    emoji: '😳',
    label: '부끄러워요',
    phrases: ['부끄러워...', '수줍어...', '아이참!', '얼굴 빨개져!', '몰라 몰라!', '헤헤...'],
  },
  {
    id: 'emotion_sleepy',
    group: 'emotion',
    emoji: '😴',
    label: '졸려요',
    phrases: ['졸려요...', '하암...', '꾸벅꾸벅...', '피곤해...', '자고 싶어...', '잠이 와...'],
  },
  {
    id: 'emotion_curious',
    group: 'emotion',
    emoji: '🤔',
    label: '궁금해요',
    phrases: ['궁금해!', '왜 그럴까?', '음... 글쎄?', '알려 줘!', '신기하다!', '뭐지?'],
  },
  {
    id: 'emotion_cool',
    group: 'emotion',
    emoji: '😎',
    label: '멋져요',
    phrases: ['멋지지?', '나 좀 봐!', '쿨하다!', '역시 나야!', '멋짐 폭발!', '근사해!'],
  },
  {
    id: 'emotion_upset',
    group: 'emotion',
    emoji: '🥺',
    label: '속상해요',
    phrases: ['속상해...', '힝...', '안아 줘...', '마음이 아파...', '괜찮아질 거야!', '토닥토닥...'],
  },
  {
    id: 'emotion_yummy',
    group: 'emotion',
    emoji: '😋',
    label: '맛있어요',
    phrases: ['맛있어!', '냠냠!', '꿀맛이야!', '최고의 맛!', '더 먹고 싶어!', '행복한 맛!'],
  },
  {
    id: 'emotion_scared',
    group: 'emotion',
    emoji: '😱',
    label: '무서워요',
    phrases: ['으악!', '무서워!', '살려 줘!', '깜짝이야!', '덜덜덜...', '어떡해!'],
  },

  // 행동과 포즈 (12개)
  {
    id: 'action_hello',
    group: 'action',
    emoji: '👋',
    label: '안녕하세요',
    phrases: ['안녕!', '반가워!', '안녕하세요!', '좋은 하루!', '하이!', '또 만나!'],
  },
  {
    id: 'action_love',
    group: 'action',
    emoji: '🫶',
    label: '사랑해요',
    phrases: ['사랑해요!', '좋아해!', '사랑해!', '내 마음이야!', '하트 뿅!', '너무 좋아!'],
  },
  {
    id: 'action_best',
    group: 'action',
    emoji: '👍',
    label: '최고예요',
    phrases: ['짱이야!', '최고야!', '멋져!', '대단해!', '잘했어!', '완벽해!'],
  },
  {
    id: 'action_cheer',
    group: 'action',
    emoji: '💪',
    label: '힘내세요',
    phrases: ['힘내세요!', '파이팅!', '할 수 있어!', '응원할게!', '아자아자!', '넌 최고야!'],
  },
  {
    id: 'action_v',
    group: 'action',
    emoji: '✌️',
    label: '브이',
    phrases: ['브이!', '김치!', '찰칵!', '예쁘게 찍어!', '기분 좋아!', '스마일!'],
  },
  {
    id: 'action_clap',
    group: 'action',
    emoji: '👏',
    label: '박수 쳐요',
    phrases: ['짝짝짝!', '잘했어!', '멋지다!', '박수!', '대단해요!', '브라보!'],
  },
  {
    id: 'action_thanks',
    group: 'action',
    emoji: '🙇',
    label: '감사해요',
    phrases: ['고마워요!', '감사합니다!', '정말 고마워!', '감동이야!', '덕분이야!', '땡큐!'],
  },
  {
    id: 'action_sorry',
    group: 'action',
    emoji: '🙏',
    label: '미안해요',
    phrases: ['미안해!', '죄송해요!', '용서해 줘!', '내가 잘못했어!', '화 풀어!', '미안해요...'],
  },
  {
    id: 'action_congrats',
    group: 'action',
    emoji: '🎉',
    label: '축하해요',
    phrases: ['축하해요!', '축하해!', '완전 축하!', '좋은 날이야!', '기쁜 소식!', '팡파르!'],
  },
  {
    id: 'action_dance',
    group: 'action',
    emoji: '💃',
    label: '춤춰요',
    phrases: ['둠칫둠칫!', '신나게 춤춰!', '같이 추자!', '리듬 타!', '댄스 타임!', '랄랄라!'],
  },
  {
    id: 'action_run',
    group: 'action',
    emoji: '🏃',
    label: '달려요',
    phrases: ['출발!', '달려가자!', '지금 갈게!', '빨리빨리!', '고고!', '기다려!'],
  },
  {
    id: 'action_goodnight',
    group: 'action',
    emoji: '😴',
    label: '잘 자요',
    phrases: ['잘 자요!', '굿나잇!', '좋은 꿈 꿔!', '푹 자요!', '내일 만나!', '꿈나라로!'],
  },
];

export type PlacementVisualType =
  | 'ai'
  | 'shape'
  | 'circle'
  | 'square'
  | 'large'
  | 'small'
  | 'repeat'
  | 'chest_large'
  | 'chest_small'
  | 'hat_center'
  | 'hat_side'
  | 'clock_center'
  | 'clock_rim'
  | 'plush'
  | 'figure_base'
  | 'custom';

export interface GoodsDesignOption {
  id: string;
  label: string;
  visualType: PlacementVisualType;
  promptPhrase: string;
}

export interface GoodsDefinition {
  id: string;
  name: string;
  isCharacterShapedDefault?: boolean;
  designOptions: GoodsDesignOption[];
}

export const GOODS_DEFINITIONS: GoodsDefinition[] = [
  {
    id: 'keyring',
    name: '키링',
    designOptions: [
      { id: 'ai', label: 'AI에게 맡기기', visualType: 'ai', promptPhrase: '가장 잘 어울리는 형태로 디자인하기' },
      { id: 'shape', label: '캐릭터 모양 그대로', visualType: 'shape', promptPhrase: '캐릭터 모양 그대로 아크릴 키링 만들기' },
      { id: 'circle', label: '원형 키링', visualType: 'circle', promptPhrase: '동그란 원형 판 안에 캐릭터 넣어 키링 만들기' },
      { id: 'square', label: '사각형 키링', visualType: 'square', promptPhrase: '네모난 사각형 판 안에 캐릭터 넣어 키링 만들기' },
    ],
  },
  {
    id: 'mug',
    name: '머그컵',
    designOptions: [
      { id: 'ai', label: 'AI에게 맡기기', visualType: 'ai', promptPhrase: '가장 잘 어울리게 캐릭터 넣기' },
      { id: 'large', label: '크게 넣기', visualType: 'large', promptPhrase: '머그컵 앞면에 캐릭터를 크게 넣기' },
      { id: 'small', label: '작게 넣기', visualType: 'small', promptPhrase: '머그컵 한쪽에 캐릭터를 작고 깔끔하게 넣기' },
      { id: 'repeat', label: '반복해서 넣기', visualType: 'repeat', promptPhrase: '머그컵 전체에 작은 캐릭터 패턴을 반복해서 넣기' },
    ],
  },
  {
    id: 'ecobag',
    name: '에코백',
    designOptions: [
      { id: 'ai', label: 'AI에게 맡기기', visualType: 'ai', promptPhrase: '가장 잘 어울리게 캐릭터 넣기' },
      { id: 'large', label: '크게 넣기', visualType: 'large', promptPhrase: '에코백 중앙에 캐릭터를 크게 넣기' },
      { id: 'small', label: '작게 넣기', visualType: 'small', promptPhrase: '에코백 한쪽에 캐릭터를 작게 넣기' },
      { id: 'repeat', label: '반복해서 넣기', visualType: 'repeat', promptPhrase: '에코백 전체에 캐릭터를 반복 패턴으로 넣기' },
    ],
  },
  {
    id: 'tshirt',
    name: '티셔츠',
    designOptions: [
      { id: 'ai', label: 'AI에게 맡기기', visualType: 'ai', promptPhrase: '가장 잘 어울리게 캐릭터 넣기' },
      { id: 'chest_large', label: '가슴 중앙에 크게', visualType: 'chest_large', promptPhrase: '가슴 중앙에 캐릭터를 크게 넣기' },
      { id: 'chest_small', label: '가슴 한쪽에 작게', visualType: 'chest_small', promptPhrase: '가슴 한쪽에 캐릭터를 작게 넣기' },
      { id: 'repeat', label: '반복해서 넣기', visualType: 'repeat', promptPhrase: '티셔츠 전체에 캐릭터 패턴을 반복해서 넣기' },
    ],
  },
  {
    id: 'tumbler',
    name: '텀블러',
    designOptions: [
      { id: 'ai', label: 'AI에게 맡기기', visualType: 'ai', promptPhrase: '가장 잘 어울리게 캐릭터 넣기' },
      { id: 'large', label: '크게 넣기', visualType: 'large', promptPhrase: '텀블러 앞면에 캐릭터를 크게 넣기' },
      { id: 'small', label: '작게 넣기', visualType: 'small', promptPhrase: '텀블러 한쪽에 캐릭터를 작고 깔끔하게 넣기' },
      { id: 'repeat', label: '반복해서 넣기', visualType: 'repeat', promptPhrase: '텀블러 몸통에 캐릭터를 반복해서 넣기' },
    ],
  },
  {
    id: 'badge',
    name: '배지',
    designOptions: [
      { id: 'ai', label: 'AI에게 맡기기', visualType: 'ai', promptPhrase: '가장 잘 어울리는 형태로 배지 만들기' },
      { id: 'shape', label: '캐릭터 모양', visualType: 'shape', promptPhrase: '캐릭터 모양 그대로 핀 배지 만들기' },
      { id: 'circle', label: '원형 배지', visualType: 'circle', promptPhrase: '동그란 원형 배지 안에 캐릭터 넣기' },
      { id: 'square', label: '사각형 배지', visualType: 'square', promptPhrase: '네모난 사각형 배지 안에 캐릭터 넣기' },
    ],
  },
  {
    id: 'cushion',
    name: '쿠션',
    designOptions: [
      { id: 'ai', label: 'AI에게 맡기기', visualType: 'ai', promptPhrase: '가장 잘 어울리게 쿠션 디자인하기' },
      { id: 'shape', label: '캐릭터 모양 그대로', visualType: 'shape', promptPhrase: '캐릭터 얼굴이나 전신 모양 그대로 쿠션 만들기' },
      { id: 'large', label: '크게 넣기', visualType: 'large', promptPhrase: '네모난 쿠션 중앙에 캐릭터를 크게 넣기' },
      { id: 'repeat', label: '반복해서 넣기', visualType: 'repeat', promptPhrase: '쿠션 전체에 캐릭터를 반복 패턴으로 넣기' },
    ],
  },
  {
    id: 'phonecase',
    name: '휴대폰 케이스',
    designOptions: [
      { id: 'ai', label: 'AI에게 맡기기', visualType: 'ai', promptPhrase: '가장 잘 어울리게 케이스 디자인하기' },
      { id: 'large', label: '크게 넣기', visualType: 'large', promptPhrase: '휴대폰 케이스 뒷면 중앙에 캐릭터를 크게 넣기' },
      { id: 'small', label: '작게 넣기', visualType: 'small', promptPhrase: '휴대폰 케이스 아래쪽에 캐릭터를 작게 넣기' },
      { id: 'repeat', label: '반복해서 넣기', visualType: 'repeat', promptPhrase: '휴대폰 케이스 전체에 캐릭터를 반복해서 넣기' },
    ],
  },
  {
    id: 'notebook',
    name: '노트',
    designOptions: [
      { id: 'ai', label: 'AI에게 맡기기', visualType: 'ai', promptPhrase: '가장 잘 어울리게 노트 표지 디자인하기' },
      { id: 'large', label: '크게 넣기', visualType: 'large', promptPhrase: '노트 표지 중앙에 캐릭터를 크게 넣기' },
      { id: 'small', label: '작게 넣기', visualType: 'small', promptPhrase: '노트 표지 한쪽에 캐릭터를 작게 넣기' },
      { id: 'repeat', label: '반복해서 넣기', visualType: 'repeat', promptPhrase: '노트 표지 전체에 캐릭터를 반복 패턴으로 넣기' },
    ],
  },
  {
    id: 'pencilcase',
    name: '필통',
    designOptions: [
      { id: 'ai', label: 'AI에게 맡기기', visualType: 'ai', promptPhrase: '가장 잘 어울리게 필통 디자인하기' },
      { id: 'large', label: '크게 넣기', visualType: 'large', promptPhrase: '필통 중앙에 캐릭터를 크게 넣기' },
      { id: 'small', label: '작게 넣기', visualType: 'small', promptPhrase: '필통 한쪽에 캐릭터를 작게 넣기' },
      { id: 'repeat', label: '반복해서 넣기', visualType: 'repeat', promptPhrase: '필통 전체에 캐릭터를 반복해서 넣기' },
    ],
  },
  {
    id: 'hat',
    name: '모자',
    designOptions: [
      { id: 'ai', label: 'AI에게 맡기기', visualType: 'ai', promptPhrase: '가장 잘 어울리게 모자 자수 디자인하기' },
      { id: 'hat_center', label: '중앙에 크게', visualType: 'hat_center', promptPhrase: '모자 앞면 중앙에 캐릭터를 크게 넣기' },
      { id: 'hat_side', label: '한쪽에 작게', visualType: 'hat_side', promptPhrase: '모자 한쪽에 캐릭터를 작고 귀엽게 넣기' },
    ],
  },
  {
    id: 'clock',
    name: '시계',
    designOptions: [
      { id: 'ai', label: 'AI에게 맡기기', visualType: 'ai', promptPhrase: '가장 잘 어울리게 벽시계 디자인하기' },
      { id: 'clock_center', label: '중앙에 크게', visualType: 'clock_center', promptPhrase: '시계 문자판 중앙에 캐릭터를 크게 넣기' },
      { id: 'clock_rim', label: '테두리에 반복해서 넣기', visualType: 'clock_rim', promptPhrase: '시계 테두리를 따라 캐릭터를 반복해서 넣기' },
    ],
  },
  {
    id: 'plush',
    name: '인형',
    isCharacterShapedDefault: true,
    designOptions: [
      { id: 'ai', label: 'AI에게 맡기기', visualType: 'ai', promptPhrase: '캐릭터의 기존 색상과 모습을 살려 인형으로 만들기' },
      { id: 'shape', label: '캐릭터 모양 그대로', visualType: 'shape', promptPhrase: '캐릭터 모양과 색상을 그대로 살린 인형 만들기' },
      { id: 'plush', label: '폭신한 봉제 인형', visualType: 'plush', promptPhrase: '부드럽고 폭신한 천 재질이 돋보이는 봉제 인형 만들기' },
    ],
  },
  {
    id: 'figure',
    name: '피규어',
    isCharacterShapedDefault: true,
    designOptions: [
      { id: 'ai', label: 'AI에게 맡기기', visualType: 'ai', promptPhrase: '캐릭터의 기존 색상과 모습을 살려 피규어로 만들기' },
      { id: 'shape', label: '캐릭터 모양 그대로', visualType: 'shape', promptPhrase: '캐릭터 모양과 색상을 그대로 살린 입체 피규어 만들기' },
      { id: 'figure_base', label: '받침대가 있는 피규어', visualType: 'figure_base', promptPhrase: '둥근 전시 받침대 위에 서 있는 입체 피규어 만들기' },
    ],
  },
  {
    id: 'mousepad',
    name: '마우스패드',
    designOptions: [
      { id: 'ai', label: 'AI에게 맡기기', visualType: 'ai', promptPhrase: '가장 잘 어울리게 마우스패드 디자인하기' },
      { id: 'shape', label: '캐릭터 모양 그대로', visualType: 'shape', promptPhrase: '캐릭터 실루엣 모양 그대로 다이컷 마우스패드 만들기' },
      { id: 'large', label: '크게 넣기', visualType: 'large', promptPhrase: '사각 마우스패드 중앙에 캐릭터를 크게 넣기' },
      { id: 'repeat', label: '반복해서 넣기', visualType: 'repeat', promptPhrase: '마우스패드 전체에 캐릭터를 반복 패턴으로 넣기' },
    ],
  },
  {
    id: 'postcard',
    name: '엽서',
    designOptions: [
      { id: 'ai', label: 'AI에게 맡기기', visualType: 'ai', promptPhrase: '가장 잘 어울리게 엽서 일러스트 디자인하기' },
      { id: 'large', label: '크게 넣기', visualType: 'large', promptPhrase: '엽서 중앙에 캐릭터를 크게 넣기' },
      { id: 'small', label: '작게 넣기', visualType: 'small', promptPhrase: '엽서 한쪽에 캐릭터를 작고 여백 있게 넣기' },
      { id: 'repeat', label: '반복해서 넣기', visualType: 'repeat', promptPhrase: '엽서 전체에 캐릭터를 반복 패턴으로 넣기' },
    ],
  },
];

export const CUSTOM_GOODS_DESIGN_OPTIONS: GoodsDesignOption[] = [
  { id: 'ai', label: 'AI에게 맡기기', visualType: 'ai', promptPhrase: '가장 잘 어울리게 디자인하기' },
  { id: 'large', label: '크게 넣기', visualType: 'large', promptPhrase: '상품 중앙에 캐릭터를 크게 넣기' },
  { id: 'small', label: '작게 넣기', visualType: 'small', promptPhrase: '상품 한쪽에 캐릭터를 작게 넣기' },
  { id: 'repeat', label: '반복해서 넣기', visualType: 'repeat', promptPhrase: '상품 전체에 캐릭터를 반복해서 넣기' },
  { id: 'custom', label: '원하는 디자인 직접 입력', visualType: 'custom', promptPhrase: '' },
];

export const GOODS_COLOR_MODES = [
  {
    id: 'ai' as const,
    title: 'AI에게 맡기기',
    subtitle: '캐릭터에 어울리는 색상',
  },
  {
    id: 'pastel' as const,
    title: '파스텔 색상',
    subtitle: '부드럽고 따뜻한 색상',
  },
  {
    id: 'colorful' as const,
    title: '알록달록',
    subtitle: '밝고 다양한 색상',
  },
  {
    id: 'custom' as const,
    title: '직접 선택',
    subtitle: '내가 좋아하는 색상',
  },
];

export const CREATE_REASON_OPTIONS: { id: string; label: string; emoji: string }[] = [
  { id: '내가 좋아해서', label: '내가 좋아해서', emoji: '💖' },
  { id: '귀여워서', label: '귀여워서', emoji: '🥰' },
  { id: '멋있어서', label: '멋있어서', emoji: '😎' },
  { id: '특별한 캐릭터를 만들고 싶어서', label: '특별한 캐릭터를 만들고 싶어서', emoji: '✨' },
  { id: '재미있을 것 같아서', label: '재미있을 것 같아서', emoji: '🎈' },
  { id: '상상 속 캐릭터를 만들고 싶어서', label: '상상 속 캐릭터를 만들고 싶어서', emoji: '🌈' },
];

export const FAVORITE_REASON_OPTIONS: { id: string; label: string; emoji: string }[] = [
  { id: '귀여워서', label: '귀여워서', emoji: '🥰' },
  { id: '멋있어서', label: '멋있어서', emoji: '😎' },
  { id: '색상이 예뻐서', label: '색상이 예뻐서', emoji: '🎨' },
  { id: '캐릭터가 잘 어울려서', label: '캐릭터가 잘 어울려서', emoji: '🌟' },
  { id: '사용하고 싶어서', label: '사용하고 싶어서', emoji: '🎒' },
  { id: '선물하고 싶어서', label: '선물하고 싶어서', emoji: '🎁' },
];

export const GIFT_RECIPIENT_OPTIONS: { id: string; label: string; emoji: string }[] = [
  { id: '나 자신', label: '나 자신', emoji: '🙋' },
  { id: '엄마', label: '엄마', emoji: '👩' },
  { id: '아빠', label: '아빠', emoji: '👨' },
  { id: '가족', label: '가족', emoji: '👨‍👩‍👧‍👦' },
  { id: '친구', label: '친구', emoji: '🤝' },
  { id: '선생님', label: '선생님', emoji: '🧑‍🏫' },
];

export const INTRO_STYLE_OPTIONS: {
  id: IntroStyleId;
  label: string;
  desc: string;
  promptDesc: string;
}[] = [
  {
    id: 'ai',
    label: 'AI에게 맡기기',
    desc: '캐릭터 분위기에 꼭 맞게 꾸며요',
    promptDesc: '캐릭터의 색상, 그림 스타일, 분위기에 가장 잘 어울리는 개성 있는 디자인',
  },
  {
    id: 'cute',
    label: '귀엽고 사랑스럽게',
    desc: '포근하고 아기자기한 느낌',
    promptDesc: '부드러운 파스텔 톤과 둥글고 아기자기한 장식이 돋보이는 귀엽고 사랑스러운 디자인',
  },
  {
    id: 'dynamic',
    label: '멋지고 역동적으로',
    desc: '시원하고 힘찬 포스터 느낌',
    promptDesc: '또렷한 대비와 생동감 있는 구도가 살아있는 멋지고 역동적인 포스터 스타일',
  },
  {
    id: 'colorful',
    label: '밝고 알록달록하게',
    desc: '경쾌하고 화사한 색감',
    promptDesc: '여러 가지 밝은 색상과 경쾌한 패턴이 어우러진 화사하고 알록달록한 디자인',
  },
  {
    id: 'clean',
    label: '깔끔하고 세련되게',
    desc: '정돈된 잡지 같은 느낌',
    promptDesc: '넉넉한 여백과 정돈된 구획이 돋보이는 깔끔하고 세련된 매거진 스타일',
  },
];
