import {
  ART_STYLE_OPTIONS,
  CUSTOM_GOODS_DESIGN_OPTIONS,
  GOODS_DEFINITIONS,
  INTRO_STYLE_OPTIONS,
  MOOD_OPTIONS,
  STICKER_COUNT_OPTIONS,
  STICKER_FRAMING_OPTIONS,
  STICKER_POSE_OPTIONS,
} from '../data/studioData';
import { StudioAppState } from '../types';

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

  // 1. 공통 캐릭터 설정: 소재와 독창성 안내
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
      `생김새와 착용하거나 들고 있는 요소로 ${features.join(', ')} 등을 캐릭터 모습에 자연스럽게 반영해 줘.`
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
      '왼쪽에는 소재, 이름과 학생이 입력한 설정을 짧게 정리해 줘. 오른쪽에는 정면 전신을 크게 배치하고, 옆면과 뒷면 전신을 작게 배치해 줘. 각 방향에서 얼굴, 체형, 옷, 색과 소품이 일관되게 보여야 해.',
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
      '출력 형식: 창작 캐릭터 한 명의 전신 일러스트를 깨끗한 단색 흰색 배경 위에 1:1 정사각형 비율로 한 장 그려 줘. 머리부터 발끝까지 모두 보이도록 화면 중앙에 크게 배치하고, 성격은 표정과 자세로, 특징은 외형이나 행동으로 표현해 줘.',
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
    '얼굴, 체형, 옷, 색상, 소품 등 모든 특징을 설정집과 똑같이 일관되게 유지해 줘',
  ];
  if (features.length > 0) {
    consistencyDetails.push(`설정집 속 특징(${features.join(', ')})도 빠짐없이 그대로 그려 줘`);
  }
  if (styleObj) {
    consistencyDetails.push(`그림 스타일도 설정집과 같은 ${styleObj.promptDesc}로 유지해 줘`);
  }
  lines.push(`캐릭터 유지 조건: ${consistencyDetails.join('. ')}.`);

  lines.push(
    '구도와 형식 조건: 캐릭터 한 명의 정면 전신만 화면 중앙에 크게 배치하고, 머리부터 발끝까지 잘리지 않게 모두 보여줘. 설정집의 옆면·뒷면이나 색상 견본, 소품 모음은 넣지 말고 캐릭터 1명만 깔끔하게 그려 줘. 배경은 단순하고 깨끗한 단색 흰색 배경, 1:1 정사각형 비율로 만들고, 이미지 안에 글자나 로고는 넣지 마.'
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

export function generateStep4ImagePrompt(appState: StudioAppState): string {
  const { step1, step2, step3, step4 } = appState;
  const lines: string[] = [];
  const isSheet = step1.outputFormat === 'sheet';

  if (isSheet) {
    lines.push(
      '지금까지 이 채팅에서 만든 캐릭터 설정집, 완성된 캐릭터 스티커, 디자인 굿즈 목업을 활용하여 나만의 디자인 굿즈 소개서를 만들어줘.'
    );
  } else {
    lines.push(
      '지금까지 이 채팅에서 만든 기본 캐릭터, 완성된 캐릭터 스티커, 디자인 굿즈 목업을 활용하여 나만의 디자인 굿즈 소개서를 만들어줘.'
    );
  }

  // STEP 1 캐릭터 정보 요약
  const charLines: string[] = [];
  const charName = step1.characterName.trim();
  if (charName) charLines.push(`- 캐릭터 이름: ${charName}`);
  const mat1 = step1.material1.trim();
  const mat2 = step1.material2.trim();
  if (mat1 && mat2) {
    charLines.push(`- 캐릭터 소재: ${mat1}, ${mat2}`);
  } else if (mat1) {
    charLines.push(`- 캐릭터 소재: ${mat1}`);
  }
  if (step1.colorMode === 'custom' && step1.colors.length > 0) {
    charLines.push(`- 캐릭터 색상: ${step1.colors.join(', ')}`);
  }
  const features = getStep1FeaturesList(step1);
  if (features.length > 0) {
    charLines.push(`- 캐릭터 특징: ${features.join(', ')}`);
  }
  if (step1.mood) {
    const moodObj = MOOD_OPTIONS.find((m) => m.id === step1.mood);
    if (moodObj) charLines.push(`- 캐릭터 느낌: ${moodObj.label}`);
  }
  if (step1.artStyle) {
    const styleObj = ART_STYLE_OPTIONS.find((s) => s.id === step1.artStyle);
    if (styleObj) charLines.push(`- 그림 스타일: ${styleObj.label}`);
  }

  if (charLines.length > 0) {
    lines.push(`캐릭터 정보:\n${charLines.join('\n')}`);
  }

  // STEP 2 스티커 정보 요약 (구도 설정은 STEP 2 전용이므로 소개서 생성 조건에 섞지 않음)
  if (step2.selectedPoses.length > 0) {
    const poseLabels = step2.selectedPoses
      .map((id) => STICKER_POSE_OPTIONS.find((p) => p.id === id)?.label)
      .filter(Boolean)
      .join(', ');
    if (poseLabels) {
      lines.push(`캐릭터 스티커 정보: 총 ${step2.stickerCount}개 (${poseLabels})`);
    }
  }

  // STEP 3/4 굿즈 정보
  if (step4.madeGoods.length > 0) {
    const goodsNames = step4.madeGoods.map((g) => g.name).join(', ');
    lines.push(`제작한 디자인 굿즈: ${goodsNames}`);
  } else if (step3.selectedGoods.length > 0) {
    const goodsNames = step3.selectedGoods.map((g) => g.name).join(', ');
    lines.push(`제작한 디자인 굿즈: ${goodsNames}`);
  }

  // STEP 4 학생의 생각 (답변한 항목만 포함)
  const studentThoughts: string[] = [];
  const createReason = resolveOptionOrCustom(step4.createReason, step4.createReasonCustom);
  if (createReason) {
    studentThoughts.push(`- 캐릭터를 만든 이유: ${createReason}`);
  }

  const favGoods = step4.madeGoods.find((g) => g.entryId === step4.favoriteGoodsEntryId);
  if (favGoods) {
    studentThoughts.push(`- 가장 마음에 드는 굿즈: ${favGoods.name}`);
  }

  const favReason = resolveOptionOrCustom(step4.favoriteReason, step4.favoriteReasonCustom);
  if (favReason) {
    studentThoughts.push(`- 그 굿즈가 마음에 드는 이유: ${favReason}`);
  }

  const giftRecipient = resolveOptionOrCustom(step4.giftRecipient, step4.giftRecipientCustom);
  if (giftRecipient) {
    studentThoughts.push(`- 선물하고 싶은 사람: ${giftRecipient}`);
  }

  if (studentThoughts.length > 0) {
    lines.push(`작품 소개 내용:\n${studentThoughts.join('\n')}`);
  }

  // 포함 요소 안내
  const includeItems: string[] = [
    '제목("나만의 디자인 굿즈 소개서")',
    charName ? `캐릭터 이름(${charName})` : '',
    isSheet ? '완성한 캐릭터 설정집 이미지' : '기본 캐릭터 이미지',
    '캐릭터 소재 및 특징',
    createReason ? '캐릭터를 만든 이유' : '',
    '완성된 캐릭터 스티커',
    '디자인 굿즈 목업',
    favGoods ? '가장 마음에 드는 굿즈' : '',
    favReason ? '마음에 드는 이유' : '',
    giftRecipient ? '선물하고 싶은 사람' : '',
  ].filter(Boolean);

  lines.push(`소개서에 꼭 들어갈 내용: ${includeItems.join(', ')}`);

  const introStyleObj = INTRO_STYLE_OPTIONS.find((s) => s.id === step4.introStyle);
  if (introStyleObj) {
    if (introStyleObj.id === 'ai') {
      lines.push(
        '소개서 디자인 스타일: 캐릭터의 색상, 그림 스타일, 분위기에 가장 잘 어울리는 개성 있는 디자인으로 꾸며 줘. 모든 요소의 배치는 정형화된 한 가지 틀에 갇히지 않고 이 캐릭터에 맞게 자유롭게 구성해 줘.'
      );
    } else {
      lines.push(
        `소개서 디자인 스타일: 캐릭터의 색상, 그림 스타일, 분위기와 조화를 이루면서 ${introStyleObj.promptDesc}으로 개성 있게 꾸며 줘. 모든 요소의 배치는 정형화된 한 가지 틀에 갇히지 않고 이 캐릭터에 가장 잘 어울리게 자유롭게 구성해 줘.`
      );
    }
  }

  lines.push(
    isSheet
      ? '주의 및 출력 규칙: 완성한 캐릭터 설정집, 완성된 캐릭터 스티커, 굿즈 이미지는 새롭게 다시 바꾸지 말고 기존 완성 이미지의 모습과 외형을 그대로 활용해 줘. 짧고 읽기 쉬운 자연스러운 한국어를 사용하고, 내가 입력하지 않은 내용을 임의로 지어내거나 불필요한 개인정보를 절대 추가하지 마. 인쇄하기 좋도록 사방에 충분한 여백을 두고 이미지와 글자가 잘리지 않게 A4 세로형 비율의 이미지 한 장으로 생성해 줘.'
      : '주의 및 출력 규칙: 기존에 만든 기본 캐릭터, 완성된 캐릭터 스티커, 굿즈 이미지는 새롭게 다시 바꾸지 말고 기존 완성 이미지의 모습과 외형을 그대로 활용해 줘. 짧고 읽기 쉬운 자연스러운 한국어를 사용하고, 내가 입력하지 않은 내용을 임의로 지어내거나 불필요한 개인정보를 절대 추가하지 마. 인쇄하기 좋도록 사방에 충분한 여백을 두고 이미지와 글자가 잘리지 않게 A4 세로형 비율의 이미지 한 장으로 생성해 줘.'
  );

  return lines.join('\n\n');
}

export function generateStep4TextOnlyPrompt(appState: StudioAppState): string {
  const { step1, step2, step3, step4 } = appState;
  const lines: string[] = [];

  lines.push(
    '지금까지 만든 내 캐릭터와 디자인 굿즈를 친구와 선생님께 발표할 수 있도록 읽기 쉬운 "나만의 디자인 굿즈 소개서" 글 내용을 작성해 줘.'
  );

  const infoLines: string[] = [];
  const charName = step1.characterName.trim();
  if (charName) infoLines.push(`- 캐릭터 이름: ${charName}`);
  const mat1 = step1.material1.trim();
  const mat2 = step1.material2.trim();
  if (mat1) infoLines.push(`- 캐릭터 소재: ${mat2 ? `${mat1}, ${mat2}` : mat1}`);
  if (step1.colorMode === 'custom' && step1.colors.length > 0) {
    infoLines.push(`- 캐릭터 색상: ${step1.colors.join(', ')}`);
  }
  const features = getStep1FeaturesList(step1);
  if (features.length > 0) infoLines.push(`- 캐릭터 특징: ${features.join(', ')}`);
  if (step1.mood) {
    const m = MOOD_OPTIONS.find((x) => x.id === step1.mood);
    if (m) infoLines.push(`- 캐릭터 느낌: ${m.label}`);
  }
  if (step1.artStyle) {
    const s = ART_STYLE_OPTIONS.find((x) => x.id === step1.artStyle);
    if (s) infoLines.push(`- 그림 스타일: ${s.label}`);
  }

  if (step2.selectedPoses.length > 0) {
    const poseLabels = step2.selectedPoses
      .map((id) => STICKER_POSE_OPTIONS.find((p) => p.id === id)?.label)
      .filter(Boolean)
      .join(', ');
    if (poseLabels) infoLines.push(`- 만든 스티커(${step2.stickerCount}개): ${poseLabels}`);
  }

  const madeList =
    step4.madeGoods.length > 0
      ? step4.madeGoods.map((g) => g.name)
      : step3.selectedGoods.map((g) => g.name);
  if (madeList.length > 0) {
    infoLines.push(`- 만든 굿즈: ${madeList.join(', ')}`);
  }

  const createReason = resolveOptionOrCustom(step4.createReason, step4.createReasonCustom);
  if (createReason) infoLines.push(`- 캐릭터를 만든 이유: ${createReason}`);

  const favGoods = step4.madeGoods.find((g) => g.entryId === step4.favoriteGoodsEntryId);
  if (favGoods) infoLines.push(`- 가장 마음에 드는 굿즈: ${favGoods.name}`);

  const favReason = resolveOptionOrCustom(step4.favoriteReason, step4.favoriteReasonCustom);
  if (favReason) infoLines.push(`- 마음에 드는 이유: ${favReason}`);

  const giftRecipient = resolveOptionOrCustom(step4.giftRecipient, step4.giftRecipientCustom);
  if (giftRecipient) infoLines.push(`- 선물하고 싶은 사람: ${giftRecipient}`);

  if (infoLines.length > 0) {
    lines.push(`정리할 정보:\n${infoLines.join('\n')}`);
  }

  lines.push(
    '작성 규칙: 이미지 생성 없이 텍스트로만 정리해 줘. 고등학생이 발표하기 좋은 따뜻하고 당당한 말투로 짧고 이해하기 쉬운 문장으로 작성하고, 내가 적지 않은 내용은 임의로 추가하지 마.'
  );

  return lines.join('\n\n');
}
