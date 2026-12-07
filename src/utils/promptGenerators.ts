import {
  ART_STYLE_OPTIONS,
  CUSTOM_GOODS_DESIGN_OPTIONS,
  GOODS_DEFINITIONS,
  MOOD_OPTIONS,
  STICKER_COUNT_OPTIONS,
  STICKER_FRAMING_OPTIONS,
  STICKER_POSE_OPTIONS,
} from '../data/studioData';
import {
  IntroStyleId,
  SelectedGoodsItem,
  Step1State,
  Step4CharacterInfo,
  Step4GoodsEntry,
  StudioAppState,
} from '../types';

/**
 * 한국어 받침 여부에 따라 자연스러운 조사를 붙여줍니다.
 */
function hasBatchim(word: string): boolean {
  const trimmed = word.trim();
  if (!trimmed) return false;
  const lastChar = trimmed.charCodeAt(trimmed.length - 1);
  if (lastChar < 0xac00 || lastChar > 0xd7a3) {
    return false;
  }
  return (lastChar - 0xac00) % 28 !== 0;
}

function josa(word: string, withBatchim: string, withoutBatchim: string): string {
  return `${word}${hasBatchim(word) ? withBatchim : withoutBatchim}`;
}

export function getStep1FeaturesList(state: StudioAppState['step1']): string[] {
  if (state.noFeatures) return [];
  const items = [...state.features];
  const custom = state.customFeatureText.trim();
  if (state.customFeatureEnabled && custom) {
    items.push(custom);
  }
  return items;
}

const STEP4_PLACEHOLDER_HINT_VALUES = new Set([
  'AI에게 맡기기',
  '입력하지 않았어요',
  '아직 입력하지 않았어요',
  '아직 정하지 않았어요',
  '선택하지 않음',
  '정하지 않음',
  '추가하지 않음',
]);

export function sanitizeStep4CharacterField(value?: string): string {
  const trimmed = (value ?? '').trim();
  if (!trimmed || STEP4_PLACEHOLDER_HINT_VALUES.has(trimmed)) {
    return '';
  }
  return trimmed;
}

export function deriveStep4CharacterInfoFromStep1(step1: Step1State): Step4CharacterInfo {
  const material = [step1.material1.trim(), step1.material2.trim()]
    .filter(Boolean)
    .join(', ');
  const colors =
    step1.colorMode === 'custom' && step1.colors.length > 0
      ? step1.colors.join(', ')
      : '';
  const features = getStep1FeaturesList(step1).join(', ');
  const mood = step1.mood
    ? (MOOD_OPTIONS.find((m) => m.id === step1.mood)?.label ?? '')
    : '';
  const artStyle = step1.artStyle
    ? (ART_STYLE_OPTIONS.find((s) => s.id === step1.artStyle)?.label ?? '')
    : '';

  return {
    characterName: sanitizeStep4CharacterField(step1.characterName),
    material: sanitizeStep4CharacterField(material),
    personality: sanitizeStep4CharacterField(step1.personality),
    trait: sanitizeStep4CharacterField(step1.trait),
    specialPower: sanitizeStep4CharacterField(step1.specialPower),
    colors: sanitizeStep4CharacterField(colors),
    features: sanitizeStep4CharacterField(features),
    mood: sanitizeStep4CharacterField(mood),
    artStyle: sanitizeStep4CharacterField(artStyle),
  };
}

function isNoSpecialPowerAnswer(value: string): boolean {
  const normalized = value
    .trim()
    .replace(/[.!?~]+$/g, '')
    .replace(/\s+/g, ' ');
  return (
    normalized === '특별한 힘은 없어요' ||
    normalized === '특별한 힘 없어요' ||
    normalized === '특별한 힘은 없음' ||
    normalized === '특별한 힘 없음' ||
    normalized === '없어요' ||
    normalized === '없음'
  );
}

export function generateStep1Prompt(state: StudioAppState['step1']): string {
  const m1 = state.material1.trim();
  const m2 = state.material2.trim();

  if (!m1) return '';

  const format = state.outputFormat || 'single';
  const name = state.characterName.trim();
  const features = getStep1FeaturesList(state);
  const moodObj = state.mood ? MOOD_OPTIONS.find((m) => m.id === state.mood) : undefined;
  const styleObj = state.artStyle
    ? ART_STYLE_OPTIONS.find((s) => s.id === state.artStyle)
    : undefined;
  const personality = (state.personality ?? '').trim();
  const trait = (state.trait ?? '').trim();
  const specialPower = (state.specialPower ?? '').trim();
  const hasNoPowerAnswer = specialPower ? isNoSpecialPowerAnswer(specialPower) : false;
  const hasActualPower = Boolean(specialPower) && !hasNoPowerAnswer;

  const lines: string[] = [];

  // 1. 공통 캐릭터 설정: 소재 본연의 형태 유지, 이름 및 독창성 안내
  const baseSentences: string[] = [];
  if (m2) {
    baseSentences.push(
      `${josa(m1, '과', '와')} ${josa(m2, '을', '를')} 창의적으로 결합한 나만의 독창적인 캐릭터를 설정하고 디자인해 줘.`
    );
  } else {
    baseSentences.push(
      `${josa(m1, '을', '를')} 바탕으로 나만의 독창적인 캐릭터를 설정하고 디자인해 줘.`
    );
  }

  baseSentences.push(
    '소재의 고유한 생김새와 기본 형태를 최대한 살리고, 특별한 요청이 없다면 과도하게 의인화하지 말아 줘. 소재 본연의 형태를 유지하면서 표정, 특징, 의상, 액세서리, 소품 등을 창의적으로 표현하고, 사용자가 직접 사람 형태나 의인화된 캐릭터를 요청한 경우에는 그 요청을 반영해 줘.'
  );

  if (name) {
    if (format === 'sheet') {
      baseSentences.push(`이 캐릭터의 이름은 '${name}'이야.`);
    } else {
      baseSentences.push(
        `이 캐릭터의 이름은 '${name}'이지만, 그림 안에 이름 글자나 제목은 적지 말아 줘.`
      );
    }
  }

  baseSentences.push(
    '기존 게임이나 유명 캐릭터에서 영감을 얻은 경우, 선택한 특징을 새로운 외형과 설정으로 재해석해 독창적인 캐릭터를 만들어 줘.'
  );
  lines.push(baseSentences.join(' '));

  // 2. 공통 캐릭터 설정: 색상, 느낌, 그림 스타일을 자연스러운 문장으로 연결
  const visualSentences: string[] = [];
  if (state.colorMode === 'ai' || state.colors.length === 0) {
    visualSentences.push(
      '색상은 캐릭터 소재와 분위기에 가장 잘 어울리는 색 조합으로 AI가 자연스럽게 정해 줘.'
    );
  } else if (state.colors.length === 1) {
    visualSentences.push(
      `색상은 ${josa(state.colors[0], '을', '를')} 대표색으로 사용하여 캐릭터 전체에 조화롭게 담아 줘.`
    );
  } else {
    visualSentences.push(
      `색상은 선택한 ${state.colors.join(', ')} 중에서 가장 어울리는 색을 대표색으로, 나머지 색을 보조색으로 정해 균형 있게 사용해 줘.`
    );
  }

  if (moodObj && styleObj) {
    visualSentences.push(
      `전체적으로는 ${moodObj.promptDesc} 인상이 살아나도록 하고, 그림 스타일은 ${styleObj.promptDesc}로 완성해 줘.`
    );
  } else if (moodObj) {
    visualSentences.push(`전체적으로는 ${moodObj.promptDesc} 인상이 잘 드러나도록 표현해 줘.`);
  } else if (styleObj) {
    visualSentences.push(`그림 스타일은 ${styleObj.promptDesc}로 완성해 줘.`);
  }
  lines.push(visualSentences.join(' '));

  // 3. 공통 캐릭터 설정: 생김새·꾸미기(Q8), 성격(Q3), 잘하거나 좋아하는 것(Q4), 특별한 힘(Q5)을 자연스러운 문장으로 연결 (빈 답은 생략)
  const personaSentences: string[] = [];
  if (features.length > 0) {
    personaSentences.push(
      `${features.join(', ')} 등의 특징과 소품을 소재 본연의 형태에 어울리도록 자연스럽게 반영해 줘. 선택한 의상과 소품을 표현하기 위해 캐릭터의 신체 구조를 사람 형태로 변경하지 않도록 해 줘.`
    );
  }
  if (personality) {
    personaSentences.push(
      `이 캐릭터는 '${personality}' 성격을 지닌 모습으로 느껴지도록 생동감 있게 표현해 줘.`
    );
  }
  if (trait) {
    personaSentences.push(
      `또한 '${trait}' 설정이 캐릭터의 개성 있는 특징과 행동으로 잘 드러나게 만들어 줘.`
    );
  }
  if (hasActualPower) {
    personaSentences.push(
      `특별한 힘으로는 '${specialPower}' 능력을 가진 캐릭터로 설정해 줘.`
    );
  } else if (hasNoPowerAnswer) {
    personaSentences.push(
      '이 캐릭터는 특별한 힘이 없는 설정이므로 초능력이나 마법 효과를 넣지 마.'
    );
  }

  if (personaSentences.length > 0) {
    lines.push(personaSentences.join(' '));
  }

  // 4. 출력 옵션에 따른 형식 지시 (선택한 형식 하나만 포함)
  if (format === 'sheet') {
    const sheetLines: string[] = [
      "출력 형식: 교육용 캐릭터 설정집(Character Design Sheet)을 깨끗한 흰색 바탕의 한 장으로 만들어 줘. 상단 리본 배너에는 '나의 캐릭터 설정집'이라고 적어 줘.",
      '왼쪽에는 소재, 이름과 학생이 입력한 설정을 짧게 정리해 줘. 오른쪽에는 정면 전신을 크게 배치하고, 옆면과 뒷면 전신을 작게 배치해 줘. 각 방향에서 캐릭터의 외형, 기본 형태, 색상, 특징과 소품이 일관되게 보여야 해.',
      '하단에는 대표색 견본, 해당하는 주요 소품, 작은 이야기 장면을 배치해 줘. 이야기 배경과 사건은 학생이 정한 설정을 바탕으로 만들어 한 컷의 그림으로 표현해 줘.',
    ];
    if (hasNoPowerAnswer) {
      sheetLines.push(
        '설정 정리와 작은 이야기 장면에서도 초능력이나 마법 효과는 넣지 마.'
      );
    }
    lines.push(sheetLines.join(' '));
  } else {
    const singleLines: string[] = [
      '출력 형식: 창작 캐릭터 1개의 전신 일러스트를 깨끗한 단색 흰색 배경 위에 1:1 정사각형 비율로 한 장 그려 줘. 캐릭터의 전체 모습이 잘리지 않도록 화면 중앙에 크게 배치하고, 성격은 표정과 자세로, 특징은 외형이나 행동으로 표현해 줘.',
    ];
    if (hasActualPower) {
      singleLines.push(
        '적어 준 특별한 힘은 캐릭터 주변의 작은 효과로 자연스럽게 표현해 줄 수 있어.'
      );
    } else if (hasNoPowerAnswer) {
      singleLines.push('특별한 힘이 없으므로 초능력이나 마법 효과는 넣지 마.');
    }
    singleLines.push(
      '정면·옆면·뒷면을 나열하거나, 제목 배너·설명 표·색상 견본·별도 이야기 장면을 넣지 마.'
    );
    lines.push(singleLines.join(' '));
  }

  return lines.join('\n\n');
}

/**
 * STEP 1에서 '캐릭터 설정집'을 선택했을 때, STEP 2·3에 활용할 정면 전신 이미지 1장을 별도로 생성하는 프롬프트
 */
export function generateStep1FrontViewPrompt(state: StudioAppState['step1']): string {
  const m1 = state.material1.trim();
  if (!m1) return '';

  const styleObj = ART_STYLE_OPTIONS.find((s) => s.id === state.artStyle);
  const features = getStep1FeaturesList(state);

  const lines: string[] = [];
  lines.push(
    '방금 만든 캐릭터 설정집 이미지를 참고 이미지로 함께 첨부할게. 설정집 안에 있는 캐릭터의 정면 전신 모습 한 장을 따로 만들어 줘.'
  );

  const consistencyDetails: string[] = [
    '캐릭터의 외형, 기본 형태, 색상, 특징과 소품 등 모든 설정을 설정집과 똑같이 일관되게 유지해 줘',
  ];
  if (features.length > 0) {
    consistencyDetails.push(`설정집 속 특징(${features.join(', ')})도 빠짐없이 그대로 그려 줘`);
  }
  if (styleObj) {
    consistencyDetails.push(`그림 스타일도 설정집과 같은 ${styleObj.promptDesc}로 유지해 줘`);
  }
  lines.push(`캐릭터 유지 조건: ${consistencyDetails.join('. ')}.`);

  lines.push(
    '구도와 형식 조건: 캐릭터 1개의 정면 전신만 화면 중앙에 크게 배치하고, 전체 모습이 잘리지 않게 모두 보여줘. 설정집의 옆면·뒷면이나 색상 견본, 소품 모음은 넣지 말고 캐릭터 1개만 깔끔하게 그려 줘. 배경은 단순하고 깨끗한 단색 흰색 배경, 1:1 정사각형 비율로 만들고, 이미지 안에 글자나 로고는 넣지 마.'
  );

  return lines.join('\n\n');
}

export function generateStep2Prompt(state: StudioAppState['step2']): string {
  const countOption = STICKER_COUNT_OPTIONS.find((o) => o.count === state.stickerCount);
  const layoutText = countOption ? countOption.layoutLabel : `${state.stickerCount}개 배열`;

  const framingId = state.stickerFraming || 'face_and_hands';
  const framingOption =
    STICKER_FRAMING_OPTIONS.find((f) => f.id === framingId) || STICKER_FRAMING_OPTIONS[1];

  const selectedPoseObjects = state.selectedPoses
    .map((id) => STICKER_POSE_OPTIONS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const lines: string[] = [];

  lines.push('이 채팅에서 처음 만든 기본 캐릭터를 활용하여 캐릭터 스티커를 만들어줘.');

  lines.push(
    '기본 캐릭터 유지 조건: STEP 1에서 만든 캐릭터의 얼굴, 외형, 색상, 의상, 액세서리, 소품, 그림 스타일을 그대로 유지해 줘. 새로운 의상이나 액세서리를 임의로 추가하지 말고, 표정과 포즈만 다양하게 바꿔 줘.'
  );

  lines.push(
    `스티커 구성: 총 ${state.stickerCount}개의 스티커를 ${layoutText} 배열로 가지런히 배치해서 모든 스티커를 한 장의 이미지로 생성해 줘.`
  );

  lines.push(`구도 설정 (${framingOption.label}): ${framingOption.promptDesc}`);

  if (selectedPoseObjects.length > 0) {
    const poseLines = selectedPoseObjects.map((pose, index) => {
      if (state.textMode === 'image_and_text') {
        const rawText = (state.poseTexts[pose.id] ?? '').trim();
        const phrase = rawText || pose.phrases[0] || pose.label;
        return `${index + 1}. ${pose.label} (표정·포즈와 함께 "${phrase}" 문구를 읽기 쉽게 넣어 줘)`;
      }
      return `${index + 1}. ${pose.label}`;
    });

    lines.push(`표정과 포즈 목록:\n${poseLines.join('\n')}`);
  }

  if (state.textMode === 'image_only') {
    lines.push(
      '글자 설정: 스티커 안에 글자나 말풍선은 넣지 말고 그림(캐릭터 표정과 포즈)만으로 표현해 줘.'
    );
  } else {
    lines.push(
      '글자 설정: 각 스티커에 어울리는 귀여운 손글씨 스타일의 한국어 문구를 캐릭터와 겹치지 않고 읽기 쉽게 함께 넣어 줘. 오타 없이 정확한 한글로 적어 줘.'
    );
  }

  if (state.backgroundMode === 'transparent') {
    lines.push(
      '배경 설정: 모든 스티커의 배경은 실제 투명 PNG 배경으로 만들어 줘. 회색과 흰색 체크무늬 패턴을 이미지 안에 직접 그리지 말고, 캐릭터의 흰색 부분과 각 스티커의 흰색 외곽선이 사라지지 않도록 선명하게 유지해 줘.'
    );
  } else if (state.backgroundMode === 'white') {
    lines.push(
      '배경 설정: 모든 스티커의 배경은 깨끗한 단색 흰색 배경으로 통일해 줘. 흰색 스티커 외곽선이 배경과 구분되도록 아주 은은한 외곽 그림자로 스티커 모양이 보이게 해 줘.'
    );
  } else if (state.backgroundMode === 'pastel') {
    lines.push('배경 설정: 모든 스티커의 배경은 부드럽고 따뜻한 단색 파스텔 배경으로 통일해 줘.');
  } else if (state.backgroundMode === 'custom') {
    const customBg = state.customBackgroundText.trim();
    if (customBg) {
      lines.push(`배경 설정: 모든 스티커의 배경은 '${customBg}' 느낌으로 통일해 줘.`);
    }
  }

  if (state.textMode === 'image_and_text') {
    lines.push(
      '마무리 조건: 문구가 있는 스티커는 캐릭터와 문구가 따로 떨어지지 않고 하나의 깔끔한 흰색 스티커 외곽선(다이컷 테두리) 안에 함께 들어가도록 둘러 줘. 캐릭터나 글자가 잘리지 않고 스티커끼리 서로 겹치지 않도록 스티커 사이에 충분한 여백을 확보해 줘.'
    );
  } else {
    lines.push(
      '마무리 조건: 각 스티커마다 캐릭터 주위에 깔끔한 흰색 스티커 외곽선(다이컷 테두리)을 둘러 줘. 캐릭터가 잘리거나 스티커끼리 서로 겹치지 않도록 스티커 사이에 충분한 여백을 확보해 줘.'
    );
  }

  return lines.join('\n\n');
}

export function getGoodsDesignDescription(
  goodsId: string,
  isCustom: boolean,
  designOptionId: string,
  customDesignText?: string
): string {
  if (isCustom) {
    if (designOptionId === 'custom') {
      const txt = (customDesignText ?? '').trim();
      return txt || '원하는 모습으로 어울리게 디자인하기';
    }
    const found = CUSTOM_GOODS_DESIGN_OPTIONS.find((o) => o.id === designOptionId);
    return found?.promptPhrase || '가장 잘 어울리게 디자인하기';
  }
  const def = GOODS_DEFINITIONS.find((g) => g.id === goodsId);
  const opt = def?.designOptions.find((o) => o.id === designOptionId);
  return opt?.promptPhrase || '가장 잘 어울리게 디자인하기';
}

export function getGoodsDesignShortLabel(
  goodsId: string,
  isCustom: boolean,
  designOptionId: string,
  customDesignText?: string
): string {
  if (isCustom) {
    if (designOptionId === 'custom') {
      return (customDesignText ?? '').trim() || '직접 입력';
    }
    return CUSTOM_GOODS_DESIGN_OPTIONS.find((o) => o.id === designOptionId)?.label || 'AI에게 맡기기';
  }
  const def = GOODS_DEFINITIONS.find((g) => g.id === goodsId);
  return def?.designOptions.find((o) => o.id === designOptionId)?.label || 'AI에게 맡기기';
}

export function generateStep3Prompt(state: StudioAppState['step3']): string {
  if (state.selectedGoods.length === 0) return '';

  const lines: string[] = [];

  lines.push('이 채팅에서 처음 만든 기본 캐릭터를 활용하여 나만의 디자인 굿즈 목업을 만들어줘.');

  lines.push(
    '기본 캐릭터 유지 조건: STEP 1의 정면 전신 이미지 속 기본 캐릭터(외형, 색상, 의상, 소품, 그림 스타일)를 그대로 유지해서 각 상품에 적용해 줘. 완성된 캐릭터 스티커 이미지를 함께 활용하는 경우에는 그 스티커 이미지를 그대로 사용해 줘.'
  );

  const goodsLines = state.selectedGoods.map((item, idx) => {
    const desc = getGoodsDesignDescription(
      item.goodsId,
      item.isCustom,
      item.designOptionId,
      item.customDesignText
    );
    return `${idx + 1}. ${item.name}: ${desc}`;
  });

  lines.push(`제작할 굿즈와 디자인 조건:\n${goodsLines.join('\n')}`);

  if (state.colorMode === 'ai') {
    lines.push(
      '굿즈 색상 방향: 상품의 바탕 색상과 전체 디자인 색감은 캐릭터에 가장 잘 어울리는 색상으로 조화롭게 맞춰 줘.'
    );
  } else if (state.colorMode === 'pastel') {
    lines.push(
      '굿즈 색상 방향: 상품의 바탕 색상과 전체 디자인 색감은 부드럽고 따뜻한 파스텔 색상으로 통일해 줘.'
    );
  } else if (state.colorMode === 'colorful') {
    lines.push(
      '굿즈 색상 방향: 상품의 바탕 색상과 전체 디자인 색감은 밝고 다양한 알록달록한 색상으로 꾸며 줘.'
    );
  } else if (state.colorMode === 'custom' && state.customColors.length > 0) {
    lines.push(
      `굿즈 색상 방향: 상품의 바탕 색상과 전체 디자인 포인트에 ${state.customColors.join(', ')} 색상을 조화롭게 사용해 줘.`
    );
  }

  lines.push(
    '참고: 인형이나 피규어처럼 캐릭터 자체의 형태를 상품으로 만드는 경우에는 기존 캐릭터의 고유 색상과 형태를 그대로 유지해 줘.'
  );

  const count = state.selectedGoods.length;
  let layoutSentence = '선택한 1개의 상품을 화면 중앙에 크게 단독 배치해 줘.';
  if (count === 2) {
    layoutSentence = '선택한 2개의 상품을 2열 × 1행으로 나란히 배치해 줘.';
  } else if (count === 3) {
    layoutSentence = '선택한 3개의 상품을 3열 × 1행으로 보기 좋게 배치해 줘.';
  } else if (count >= 4) {
    layoutSentence = '선택한 4개의 상품을 2열 × 2행 배열로 균형 있게 배치해 줘.';
  }

  lines.push(
    `표현 및 배치 조건: ${layoutSentence} 실제 상품처럼 재질감과 입체 형태를 사실적으로 표현하고, 상품별 특징이 잘 드러나는 깔끔한 제품 목업 이미지로 만들어 줘. 배경은 밝고 깔끔한 제품 촬영 배경으로 하고, 상품이 서로 겹치거나 잘리지 않도록 충분한 간격을 두어 모든 상품을 한 장의 이미지로 생성해 줘. 불필요한 글자나 브랜드 로고는 넣지 마.`
  );

  return lines.join('\n\n');
}

function resolveOptionOrCustom(choice: string, customValue: string): string {
  if (choice === '직접 입력') {
    return customValue.trim();
  }
  return choice.trim();
}

const INTRO_STYLE_PROMPT_GUIDES: Record<IntroStyleId, string> = {
  ai: [
    '디자인 스타일 (전문적인 캐릭터 브랜드 소개서형): 학생이 만든 캐릭터의 고유한 개성과 굿즈 종류에 가장 잘 어울리는 브랜드 아이덴티티를 판단해 구성해 줘.',
    '- 캐릭터의 대표 색상을 활용한 조화로운 브랜드 컬러와 어울리는 타이포그래피를 적용해 줘.',
    '- 특정 고정 틀이나 색상을 강제하지 말고, 선택한 굿즈의 종류와 개수에 맞게 캐릭터 프로필과 상품 소개가 자연스럽게 이어지는 유연한 편집 레이아웃을 설계해 줘.',
    '- 대표 굿즈가 자연스럽게 돋보이도록 배치하고, 실제 캐릭터 브랜드 포트폴리오 수준의 완성도와 충분한 여백을 유지해 줘.',
  ].join('\n'),
  cute: [
    '디자인 스타일 (감성적인 캐릭터 룩북형): 감성적인 캐릭터 브랜드의 상품 룩북이나 라이프스타일 매거진처럼 구성해 줘.',
    '- 부드럽고 조화로운 파스텔 색상과 따뜻하고 감성적인 분위기, 부드러운 인상의 읽기 쉬운 타이포그래피를 사용해 줘.',
    '- 레이아웃 구성: 상단에는 감성적인 제목과 캐릭터 대표 이미지를 배치하고, 중간에는 캐릭터 소개와 크기가 서로 다른 상품 사진 프레임들을 감각적으로 연결해 줘. 하단에는 대표 굿즈를 감성적인 주요 상품 사진으로 강조하고, 선물 대상과 제작 이유를 짧은 감성 문장으로 정리해 줘.',
    '- 주의: 지나치게 많은 하트, 별, 리본 장식이나 둥근 정보 박스를 남발하지 말고, 유아용 활동지나 어린이용 스크랩북처럼 보이지 않도록 세련되게 완성해 줘.',
  ].join('\n'),
  dynamic: [
    '디자인 스타일 (게임 캐릭터 아트북형): 전문적인 게임 캐릭터 아트북, 콘셉트 디자인 포트폴리오, 히어로 캐릭터 소개 페이지처럼 구성해 줘.',
    '- 캐릭터와 어울리는 강렬한 대표 색상과 대비가 명확한 색 조합, 굵고 세련된 타이포그래피, 역동적인 사선·기하학적 그래픽 요소를 활용해 줘.',
    '- 레이아웃 구성: 비대칭 레이아웃을 적용해 캐릭터 대표 이미지를 한쪽에 크게 배치하고, 반대쪽에는 캐릭터 이름·성격·특별한 힘 등 프로필 정보를 힘 있게 구성해 줘. 굿즈는 크기와 위치에 변화를 주어 입체적으로 배치하고, 대표 굿즈와 선택 이유를 가장 돋보이는 강조 영역에 표현해 줘.',
    '- 주의: 게임 아트북의 시각적 연출은 살리되, 입력하지 않은 게임 UI 버튼이나 능력치 수치(HP, 공격력 등)는 임의로 추가하지 마.',
  ].join('\n'),
  colorful: [
    '디자인 스타일 (현대적인 팝아트 매거진형): 현대적인 팝아트 그래픽 디자인과 감각적인 컬러 매거진을 결합한 소개서로 구성해 줘.',
    '- 밝고 선명한 색상 조합과 캐릭터와 조화를 이루는 컬러 블록, 기하학적 그래픽, 명확하고 개성 있는 타이포그래피를 사용해 줘.',
    '- 레이아웃 구성: 페이지를 서로 다른 크기의 컬러 영역과 감각적인 콜라주 프레임으로 나누어 캐릭터, 캐릭터 소개, 상품별로 색감이 살아나는 굿즈 이미지, 대표 굿즈 강조 블록, 학생의 생각을 배치해 줘. 모든 정보를 똑같은 크기의 네모 박스로 나누지 말고 시각적인 리듬과 변화가 느껴지게 구성해 줘.',
    '- 주의: 지나치게 복잡하거나 산만한 배색은 피하고, 모든 한국어 글자가 한눈에 잘 읽히도록 대비와 가독성을 유지해 줘.',
  ].join('\n'),
  clean: [
    '디자인 스타일 (프리미엄 상품 카탈로그형): 전문적인 라이프스타일 브랜드의 상품 카탈로그 또는 제품 디자인 스튜디오 포트폴리오처럼 구성해 줘.',
    '- 흰색·아이보리 등 절제된 기본 색상과 캐릭터와 어울리는 제한적인 강조 색상, 넓고 정돈된 여백, 정교한 그리드 레이아웃, 간결하고 세련된 타이포그래피를 사용해 줘.',
    '- 레이아웃 구성: 상단에는 간결한 제목과 정돈된 캐릭터 프로필을 배치하고, 페이지의 주요 영역에는 대표 굿즈의 고품질 스튜디오 제품 목업을 크게 강조해 줘. 나머지 굿즈는 정돈된 카탈로그 그리드로 배열하고, 하단에는 캐릭터를 만든 이유, 대표 굿즈 선택 이유, 선물하고 싶은 대상을 깔끔하게 정리해 줘.',
    '- 주의: 불필요한 장식 요소를 최소화하고 고품질 제품 사진과 정갈한 편집 디자인 중심으로 완성해 줘.',
  ].join('\n'),
};

function findMatchingStep3Item(
  entry: Step4GoodsEntry,
  step3: StudioAppState['step3']
): { item: SelectedGoodsItem; colorMode: StudioAppState['step3']['colorMode']; customColors: string[] } | null {
  const direct = step3.selectedGoods.find((item) => item.instanceId === entry.entryId);
  if (direct) {
    return {
      item: direct,
      colorMode: step3.colorMode,
      customColors: step3.customColors,
    };
  }

  for (const batch of step3.history) {
    const histMatch = batch.items.find((item) =>
      entry.entryId.startsWith(`hist_${batch.id}_${item.instanceId}_`)
    );
    if (histMatch) {
      return {
        item: histMatch,
        colorMode: batch.colorMode,
        customColors: batch.customColors,
      };
    }
  }

  return null;
}

function getConfirmedStep4Goods(appState: StudioAppState): Step4GoodsEntry[] {
  const { step3, step4 } = appState;
  if (step4.madeGoods.length > 0 || step4.hasManuallyEditedGoods) {
    return step4.madeGoods;
  }
  return step3.selectedGoods.map((item) => ({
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
}

function formatStep3ColorSummary(
  colorMode: StudioAppState['step3']['colorMode'],
  customColors: string[]
): string {
  if (colorMode === 'pastel') return '부드럽고 따뜻한 파스텔 톤 굿즈 바탕색';
  if (colorMode === 'colorful') return '밝고 다양한 알록달록한 굿즈 바탕색';
  if (colorMode === 'custom' && customColors.length > 0) {
    return `${customColors.join(', ')} 중심의 굿즈 바탕색`;
  }
  return '캐릭터에 가장 잘 어울리는 조화로운 굿즈 바탕색';
}

function getResolvedStep4CharacterInfo(appState: StudioAppState): Step4CharacterInfo {
  const fallback = deriveStep4CharacterInfoFromStep1(appState.step1);
  const rawInfo = appState.step4.characterInfo;
  if (!rawInfo) return fallback;

  return {
    characterName: sanitizeStep4CharacterField(rawInfo.characterName),
    material: sanitizeStep4CharacterField(rawInfo.material),
    personality: sanitizeStep4CharacterField(rawInfo.personality),
    trait: sanitizeStep4CharacterField(rawInfo.trait),
    specialPower: sanitizeStep4CharacterField(rawInfo.specialPower),
    colors: sanitizeStep4CharacterField(rawInfo.colors),
    features: sanitizeStep4CharacterField(rawInfo.features),
    mood: sanitizeStep4CharacterField(rawInfo.mood),
    artStyle: sanitizeStep4CharacterField(rawInfo.artStyle),
  };
}

export function generateStep4ImagePrompt(appState: StudioAppState): string {
  const { step2, step3, step4 } = appState;
  const lines: string[] = [];

  const info = getResolvedStep4CharacterInfo(appState);
  const charName = info.characterName;
  const materialText = info.material;
  const personality = info.personality;
  const trait = info.trait;
  const rawPower = info.specialPower;
  const hasNoPowerAnswer = rawPower ? isNoSpecialPowerAnswer(rawPower) : false;
  const specialPower = rawPower && !hasNoPowerAnswer ? rawPower : '';
  const colorsText = info.colors;
  const featuresText = info.features;
  const moodText = info.mood;
  const artStyleText = info.artStyle;
  const matchedStyleObj = artStyleText
    ? ART_STYLE_OPTIONS.find((s) => s.label === artStyleText)
    : undefined;

  const createReason = resolveOptionOrCustom(step4.createReason, step4.createReasonCustom);
  const confirmedGoods = getConfirmedStep4Goods(appState);
  const favGoods = confirmedGoods.find((g) => g.entryId === step4.favoriteGoodsEntryId);
  const favReason = resolveOptionOrCustom(step4.favoriteReason, step4.favoriteReasonCustom);
  const giftRecipient = resolveOptionOrCustom(step4.giftRecipient, step4.giftRecipientCustom);

  // 1. 소개서 제작 목적 및 첨부 이미지 활용 안내
  const titleInstruction = charName
    ? `기본 제목은 '나만의 디자인 굿즈'로 하고, 캐릭터 이름 '${charName}'을 부제목이나 주요 타이포그래피 포인트로 함께 돋보이게 배치해 줘.`
    : `기본 제목은 '나만의 디자인 굿즈'로 명확하게 배치하고, 첨부한 설정집이나 캐릭터에 어울리는 캐릭터 이름을 부제목이나 프로필에 자연스럽게 함께 적어 줘.`;

  const attachmentGuide =
    '이 대화에 내가 생성해 첨부한 캐릭터 이미지 또는 캐릭터 설정집 이미지(정면 모습 포함), 캐릭터 스티커 이미지, 디자인 굿즈 목업 이미지가 있다면 그 실제 작품 이미지를 최우선으로 활용해 줘.';

  lines.push(
    [
      '제작 목적: 학생이 직접 상상하고 디자인한 캐릭터와 디자인 굿즈를 소개하는 전문적인 창작 작품 포트폴리오 겸 굿즈 소개서 한 장을 디자인해 줘. 단순한 상품 광고 전단지나 유아용 활동지가 아니라, 캐릭터의 개성, 창작 의도, 제작한 굿즈, 학생의 생각이 조화롭게 담긴 완성도 높은 소개서로 만들어 줘.',
      titleInstruction,
      `${attachmentGuide} 선택 화면의 안내용 예시 이미지를 학생의 실제 굿즈로 혼동하거나 예시 속 다른 캐릭터 정보를 섞지 마.`,
    ].join(' ')
  );

  // 2. STEP 4 캐릭터 정보 (입력 항목 우선 반영 + 미입력 항목 AI 자동 작성)
  const enteredProfileLines: string[] = [];
  const missingFieldNames: string[] = [];

  if (charName) {
    enteredProfileLines.push(`- 캐릭터 이름: ${charName}`);
  } else {
    missingFieldNames.push('캐릭터 이름');
  }

  if (materialText) {
    enteredProfileLines.push(`- 캐릭터 소재: ${materialText}`);
  } else {
    missingFieldNames.push('캐릭터 소재');
  }

  if (personality) {
    enteredProfileLines.push(`- 캐릭터 성격: ${personality}`);
  } else {
    missingFieldNames.push('캐릭터 성격');
  }

  if (trait) {
    enteredProfileLines.push(`- 좋아하거나 잘하는 것: ${trait}`);
  } else {
    missingFieldNames.push('좋아하거나 잘하는 것');
  }

  if (specialPower) {
    enteredProfileLines.push(`- 특별한 힘: ${specialPower}`);
  } else if (hasNoPowerAnswer) {
    enteredProfileLines.push('- 특별한 힘: 특별한 힘은 없음');
  } else {
    missingFieldNames.push('특별한 힘');
  }

  if (colorsText) {
    enteredProfileLines.push(`- 캐릭터 색상: ${colorsText}`);
  } else {
    missingFieldNames.push('캐릭터 색상');
  }

  if (featuresText) {
    enteredProfileLines.push(`- 캐릭터 특징: ${featuresText}`);
  } else {
    missingFieldNames.push('캐릭터 특징');
  }

  if (moodText) {
    enteredProfileLines.push(`- 캐릭터 느낌: ${moodText}`);
  } else {
    missingFieldNames.push('캐릭터 느낌');
  }

  if (artStyleText) {
    enteredProfileLines.push(
      matchedStyleObj
        ? `- 그림 스타일: ${artStyleText} (${matchedStyleObj.promptDesc})`
        : `- 그림 스타일: ${artStyleText}`
    );
  } else {
    missingFieldNames.push('그림 스타일');
  }

  const charSectionParts: string[] = [];
  if (enteredProfileLines.length > 0) {
    charSectionParts.push(
      `입력된 캐릭터 정보 (학생이 직접 정한 내용이므로 최우선으로 정확히 반영해 줘):\n${enteredProfileLines.join('\n')}`
    );
  }
  if (missingFieldNames.length > 0) {
    charSectionParts.push(
      `미입력 항목 (AI 자동 작성 대상): ${missingFieldNames.join(', ')}`
    );
  }

  charSectionParts.push(
    [
      '[캐릭터 정보 반영 및 자동 작성 조건]',
      '- 사용자가 입력한 캐릭터 정보는 우선적으로 반영하고 임의로 변경하지 마.',
      '- 입력되지 않은 정보는 첨부한 캐릭터 이미지의 외형, 색상, 특징, 소품 및 분위기를 참고하여 자연스럽게 작성해 줘.',
      '- 캐릭터 설정집이 첨부된 경우에는 설정집에 표시된 기존 정보를 우선적으로 활용해 줘.',
      '- 캐릭터 이름이 없는 경우 설정집의 이름을 사용하고, 이름을 확인할 수 없다면 캐릭터에 어울리는 이름을 만들어 줘.',
      '- 성격, 좋아하거나 잘하는 것, 특별한 힘 등 이미지에서 확인할 수 없는 설정은 캐릭터에 어울리는 긍정적이고 창의적인 내용으로 만들어 줘.',
      '- 소개서에 들어가는 정보는 쉽고 짧으며 이해하기 좋은 한국어로 작성해 줘.',
      "- 'AI에게 맡기기', '입력하지 않았어요', '선택하지 않음' 등의 안내 문구는 소개서 이미지에 표시하지 마.",
      '- 새로운 설정을 추가하더라도 원본 캐릭터의 외형, 기본 형태, 의상, 색상, 액세서리, 소품 및 그림 스타일은 변경하지 마.',
      '- 첨부한 굿즈 이미지의 디자인도 그대로 유지해 줘.',
    ].join('\n')
  );

  if (step2.selectedPoses.length > 0) {
    const poseLabels = step2.selectedPoses
      .map((id) => STICKER_POSE_OPTIONS.find((p) => p.id === id)?.label)
      .filter(Boolean)
      .join(', ');
    if (poseLabels) {
      charSectionParts.push(
        `참고용 캐릭터 스티커 표정·포즈(${step2.stickerCount}종): ${poseLabels} (스티커 이미지가 대화에 있다면 조화롭게 함께 활용 가능).`
      );
    }
  }

  lines.push(charSectionParts.join('\n\n'));

  // 3. STEP 4 Q1 캐릭터 제작 이유
  if (createReason) {
    lines.push(
      `캐릭터를 만든 이유: "${createReason}" (학생의 창작 의도가 잘 드러나도록 원래 의미를 바꾸지 않고 자연스러운 짧은 한국어 문장으로 소개서에 담아 줘.)`
    );
  }

  // 4 & 5. STEP 4 Q2 최종 굿즈 목록 + STEP 3 상품별 디자인 설정
  if (confirmedGoods.length > 0) {
    const colorMatches: { colorMode: StudioAppState['step3']['colorMode']; customColors: string[] }[] = [];
    const goodsListLines = confirmedGoods.map((entry, idx) => {
      const matched = findMatchingStep3Item(entry, step3);
      if (matched) {
        colorMatches.push({
          colorMode: matched.colorMode,
          customColors: matched.customColors,
        });
        const detail = getGoodsDesignDescription(
          matched.item.goodsId,
          matched.item.isCustom,
          matched.item.designOptionId,
          matched.item.customDesignText
        );
        const shortLabel = entry.designLabel || getGoodsDesignShortLabel(
          matched.item.goodsId,
          matched.item.isCustom,
          matched.item.designOptionId,
          matched.item.customDesignText
        );
        const settingText =
          shortLabel && detail && detail !== shortLabel
            ? `${shortLabel} — ${detail}`
            : detail || shortLabel;
        return `${idx + 1}. ${entry.name}${settingText ? ` (배치/디자인 설정: ${settingText})` : ''}`;
      }

      if (entry.designLabel) {
        return `${idx + 1}. ${entry.name} (배치/디자인 설정: ${entry.designLabel})`;
      }

      return `${idx + 1}. ${entry.name}`;
    });

    const goodsBlock: string[] = [
      `내가 만든 디자인 굿즈 목록 (반드시 아래 ${confirmedGoods.length}개의 굿즈만 빠짐없이 모두 소개하고, 예시 이미지의 3개 고정 구성에 맞추지 말고 실제 개수인 ${confirmedGoods.length}개에 맞게 배치해 줘):`,
      ...goodsListLines,
      '각 굿즈는 상품 이름과 함께 캐릭터가 실제 제품에 자연스럽게 적용된 고품질 제품 목업 이미지로 보여줘.',
    ];

    if (colorMatches.length > 0) {
      const primaryColorSetting = colorMatches[0];
      goodsBlock.push(
        `굿즈 바탕 색상 설정: ${formatStep3ColorSummary(
          primaryColorSetting.colorMode,
          primaryColorSetting.customColors
        )} (단, 인형·피규어처럼 캐릭터 자체 형태인 상품은 캐릭터의 원래 색상을 유지해 줘).`
      );
    }

    lines.push(goodsBlock.join('\n'));
  }

  // 6 & 7. STEP 4 Q3 대표 굿즈 + Q4 선택 이유
  if (favGoods || favReason) {
    const favLines: string[] = ['가장 마음에 드는 대표 굿즈 소개:'];
    if (favGoods) {
      favLines.push(
        `- 대표 굿즈: ${favGoods.name} (크기, 배치 위치, 타이포그래피, 강조 색상을 활용해 다른 굿즈보다 자연스럽게 돋보이는 대표 상품으로 표현해 줘.)`
      );
    }
    if (favReason) {
      favLines.push(
        `- 마음에 드는 이유: "${favReason}" (대표 굿즈 옆에 읽기 쉬운 짧은 한국어 문장으로 함께 배치해 줘.)`
      );
    }
    lines.push(favLines.join('\n'));
  }

  // 8. STEP 4 Q5 선물 대상
  if (giftRecipient) {
    lines.push(
      `선물하고 싶은 대상: "${giftRecipient}" (학생이 적은 대상 그대로 의미를 바꾸지 말고 짧고 따뜻한 한국어 문장으로 소개서에 표현해 줘.)`
    );
  }

  // 9. STEP 4 Q6 스타일별 디자인 지침 (선택한 스타일 하나만 포함)
  const selectedStyle: IntroStyleId = step4.introStyle || 'ai';
  const styleGuide = INTRO_STYLE_PROMPT_GUIDES[selectedStyle] || INTRO_STYLE_PROMPT_GUIDES.ai;
  lines.push(styleGuide);

  // 10. 공통 출력 형식 및 품질 조건
  lines.push(
    [
      '출력 형식 및 품질 조건:',
      '- A4 세로형 한 장(210:297 비율), 인쇄에 적합한 고해상도 편집 디자인 이미지로 제작해 줘.',
      '- 명확한 정보 계층 구조, 사방의 충분한 여백, 캐릭터 이미지와 상품 목업 이미지의 균형을 맞춰 줘.',
      '- 모든 한글 텍스트는 오타 없이 정확하고 읽기 쉽게 표기하고, 내용이 잘리거나 글자·이미지가 서로 겹치지 않게 해 줘.',
      '- 불필요한 영어 문구, 임의의 브랜드 로고, 워터마크를 넣지 마.',
      "- 'AI에게 맡기기', '입력하지 않았어요', '선택하지 않음' 같은 화면 안내 문구나 불필요한 개인정보는 소개서 본문에 절대 넣지 마.",
    ].join('\n')
  );

  return lines.join('\n\n');
}

export function generateStep4TextOnlyPrompt(appState: StudioAppState): string {
  const { step2, step3, step4 } = appState;
  const lines: string[] = [];

  lines.push(
    '지금까지 만든 내 캐릭터와 디자인 굿즈를 소개하는 "나만의 디자인 굿즈" 소개서 글 내용을 작성해 줘. 발달장애 고등학생이 스스로 읽고 친구와 선생님께 자신의 작품을 자신 있게 소개할 수 있도록 쉽고 짧은 자연스러운 한국어 문장으로 정리해 줘.'
  );

  const info = getResolvedStep4CharacterInfo(appState);
  const infoLines: string[] = [];
  const missingCharFields: string[] = [];

  if (info.characterName) infoLines.push(`- 캐릭터 이름: ${info.characterName}`);
  else missingCharFields.push('캐릭터 이름');

  if (info.material) infoLines.push(`- 캐릭터 소재: ${info.material}`);
  else missingCharFields.push('캐릭터 소재');

  if (info.personality) infoLines.push(`- 캐릭터 성격: ${info.personality}`);
  else missingCharFields.push('캐릭터 성격');

  if (info.trait) infoLines.push(`- 좋아하거나 잘하는 것: ${info.trait}`);
  else missingCharFields.push('좋아하거나 잘하는 것');

  if (info.specialPower) {
    infoLines.push(
      isNoSpecialPowerAnswer(info.specialPower)
        ? '- 특별한 힘: 특별한 힘은 없음'
        : `- 특별한 힘: ${info.specialPower}`
    );
  } else {
    missingCharFields.push('특별한 힘');
  }

  if (info.colors) infoLines.push(`- 캐릭터 색상: ${info.colors}`);
  else missingCharFields.push('캐릭터 색상');

  if (info.features) infoLines.push(`- 캐릭터 특징: ${info.features}`);
  else missingCharFields.push('캐릭터 특징');

  if (info.mood) infoLines.push(`- 캐릭터 느낌: ${info.mood}`);
  else missingCharFields.push('캐릭터 느낌');

  if (info.artStyle) infoLines.push(`- 그림 스타일: ${info.artStyle}`);
  else missingCharFields.push('그림 스타일');

  const createReason = resolveOptionOrCustom(step4.createReason, step4.createReasonCustom);
  if (createReason) infoLines.push(`- 캐릭터를 만든 이유: ${createReason}`);

  if (step2.selectedPoses.length > 0) {
    const poseLabels = step2.selectedPoses
      .map((id) => STICKER_POSE_OPTIONS.find((p) => p.id === id)?.label)
      .filter(Boolean)
      .join(', ');
    if (poseLabels) infoLines.push(`- 만든 스티커(${step2.stickerCount}개): ${poseLabels}`);
  }

  const confirmedGoods = getConfirmedStep4Goods(appState);
  if (confirmedGoods.length > 0) {
    const goodsSummary = confirmedGoods
      .map((g) => {
        const matched = findMatchingStep3Item(g, step3);
        const detail = matched
          ? getGoodsDesignShortLabel(
              matched.item.goodsId,
              matched.item.isCustom,
              matched.item.designOptionId,
              matched.item.customDesignText
            )
          : g.designLabel;
        return detail ? `${g.name}(${detail})` : g.name;
      })
      .join(', ');
    infoLines.push(`- 제작한 굿즈(${confirmedGoods.length}개): ${goodsSummary}`);
  }

  const favGoods = confirmedGoods.find((g) => g.entryId === step4.favoriteGoodsEntryId);
  if (favGoods) infoLines.push(`- 가장 마음에 드는 굿즈: ${favGoods.name}`);

  const favReason = resolveOptionOrCustom(step4.favoriteReason, step4.favoriteReasonCustom);
  if (favReason) infoLines.push(`- 그 굿즈가 마음에 드는 이유: ${favReason}`);

  const giftRecipient = resolveOptionOrCustom(step4.giftRecipient, step4.giftRecipientCustom);
  if (giftRecipient) infoLines.push(`- 선물하고 싶은 대상: ${giftRecipient}`);

  if (infoLines.length > 0) {
    lines.push(`반영할 정보 (사용자가 입력한 내용은 우선적으로 그대로 반영해 줘):\n${infoLines.join('\n')}`);
  }

  if (missingCharFields.length > 0) {
    lines.push(
      `미입력 캐릭터 정보 (${missingCharFields.join(', ')}): 첨부한 캐릭터 이미지나 캐릭터 설정집의 기존 정보를 우선 참고하여 자연스럽게 채워 주고, 이미지에서 알 수 없는 성격·좋아하는 것·특별한 힘 등은 캐릭터에 어울리는 긍정적이고 창의적인 내용으로 짧게 작성해 줘.`
    );
  }

  lines.push(
    "작성 규칙: 이미지, 제품 목업, 복잡한 시각 레이아웃은 생성하지 말고 오직 소개서 글 내용(제목, 캐릭터 소개, 만든 굿즈 소개, 가장 마음에 드는 굿즈와 이유, 선물하고 싶은 사람)만 텍스트로 작성해 줘. 'AI에게 맡기기', '입력하지 않았어요', '선택하지 않음' 같은 안내 문구는 본문에 넣지 말고, 쉽고 짧은 한국어 문장으로 써 줘."
  );

  return lines.join('\n\n');
}
