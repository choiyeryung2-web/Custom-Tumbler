import microFloraImg from '../assets/images/product_tumbler_micro_flora_1793680909893.jpg';
import pebbleMugImg from '../assets/images/product_mug_pebble_dot_1793680911172.jpg';
import butterDaisyImg from '../assets/images/product_tumbler_butter_daisy_1793680913281.jpg';
import heroLifestyleImg from '../assets/images/hero_tumbler_desk_lifestyle_1793680908109.jpg';
import bagCarryImg from '../assets/images/feature_leakproof_bag_carry_1793680913263.jpg';

export type VesselForm = 'slim_tumbler' | 'carry_loop' | 'desk_mug';
export type PatternStyle = 'micro_chamomile' | 'pebble_dot' | 'tiny_tulip' | 'minimal_plain';
export type PatternPlacement = 'bottom_hem' | 'all_over_sparse' | 'collar_ring';
export type CupColorId = 'oat_milk' | 'butter_cream' | 'sage_mist' | 'blush_clay' | 'cloud_blue';

export interface CupColorOption {
  id: CupColorId;
  name: string;
  enName: string;
  bodyHex: string;
  lidHex: string;
  patternAccentHex: string;
  patternSecondaryHex: string;
  textContrastHex: string;
}

export interface ProductItem {
  id: string;
  name: string;
  enSubtitle: string;
  category: '데일리 텀블러' | '데스크 머그' | '스트랩 텀블러';
  capacityMl: number;
  weightG: number;
  coldHours: number;
  hotHours: number;
  priceKrw: number;
  tag: string;
  imageUrl: string;
  description: string;
  highlights: string[];
  defaultConfig: {
    form: VesselForm;
    colorId: CupColorId;
    pattern: PatternStyle;
    placement: PatternPlacement;
  };
}

export interface CartItem {
  cartId: string;
  productId: string;
  name: string;
  subtitle: string;
  priceKrw: number;
  quantity: number;
  customSpec?: {
    formLabel: string;
    colorName: string;
    patternLabel: string;
    placementLabel: string;
    engravingText?: string;
    weightG: number;
    capacityMl: number;
  };
}

export const CUP_COLORS: CupColorOption[] = [
  {
    id: 'oat_milk',
    name: '오트 밀크',
    enName: 'Oat Milk',
    bodyHex: '#F3EFE6',
    lidHex: '#E5DEC9',
    patternAccentHex: '#D99B52',
    patternSecondaryHex: '#849679',
    textContrastHex: '#5C5549',
  },
  {
    id: 'butter_cream',
    name: '버터 크림',
    enName: 'Butter Cream',
    bodyHex: '#F5E8C7',
    lidHex: '#E6D4A7',
    patternAccentHex: '#D47A47',
    patternSecondaryHex: '#7A8F6D',
    textContrastHex: '#63533B',
  },
  {
    id: 'sage_mist',
    name: '세이지 미스트',
    enName: 'Sage Mist',
    bodyHex: '#CED8C9',
    lidHex: '#B8C5B1',
    patternAccentHex: '#F7F4EB',
    patternSecondaryHex: '#8C9E83',
    textContrastHex: '#3B4738',
  },
  {
    id: 'blush_clay',
    name: '블러쉬 피치',
    enName: 'Blush Peach',
    bodyHex: '#EFE0DA',
    lidHex: '#DEC9C1',
    patternAccentHex: '#C86D5B',
    patternSecondaryHex: '#84947B',
    textContrastHex: '#5E4640',
  },
  {
    id: 'cloud_blue',
    name: '클라우드 소다',
    enName: 'Cloud Soda',
    bodyHex: '#DCE5EA',
    lidHex: '#C5D3DB',
    patternAccentHex: '#627D98',
    patternSecondaryHex: '#E6B86E',
    textContrastHex: '#3B4D5E',
  },
];

export const VESSEL_FORMS: {
  id: VesselForm;
  name: string;
  capacityMl: number;
  weightG: number;
  comparisonNote: string;
  leakSealType: string;
  basePriceKrw: number;
}[] = [
  {
    id: 'slim_tumbler',
    name: '페더라이트 슬림 텀블러',
    capacityMl: 350,
    weightG: 165,
    comparisonNote: '스마트폰보다 가벼운 165g 초경량',
    leakSealType: '360° 이중 실리콘 완전 밀폐',
    basePriceKrw: 32000,
  },
  {
    id: 'carry_loop',
    name: '히든 스트랩 올라운드 텀블러',
    capacityMl: 500,
    weightG: 205,
    comparisonNote: '500ml 대용량, 생수 한 병보다 가벼운 205g',
    leakSealType: '이지 플립 캡 · 이중 실리콘 락킹',
    basePriceKrw: 36000,
  },
  {
    id: 'desk_mug',
    name: '컴포트 스플래시 데스크 머그',
    capacityMl: 400,
    weightG: 195,
    comparisonNote: '도자기 머그 절반 무게(195g)로 손목 부담 제로',
    leakSealType: '슬라이드 캡 · 넘어짐/튀김 방지',
    basePriceKrw: 34000,
  },
];

export const PATTERN_STYLES: {
  id: PatternStyle;
  name: string;
  subtitle: string;
  description: string;
}[] = [
  {
    id: 'micro_chamomile',
    name: '마이크로 카모마일',
    subtitle: 'Micro Chamomile',
    description: '가까이서 보이는 4mm 잔잔한 들꽃 무늬',
  },
  {
    id: 'pebble_dot',
    name: '톤온톤 페블 도트',
    subtitle: 'Tone-on-Tone Dot',
    description: '바탕과 은은하게 어우러지는 작은 조약돌 땡땡이',
  },
  {
    id: 'tiny_tulip',
    name: '버드 라인 튤립',
    subtitle: 'Tiny Bud Line',
    description: '여백 위로 살며시 내려앉은 미니 튤립 라인',
  },
  {
    id: 'minimal_plain',
    name: '퓨어 매트 솔리드',
    subtitle: 'Pure Matte Solid',
    description: '무늬 없이 도자기 질감만 살린 미니멀 무지',
  },
];

export const PATTERN_PLACEMENTS: {
  id: PatternPlacement;
  name: string;
  description: string;
}[] = [
  {
    id: 'bottom_hem',
    name: '하단 엣지',
    description: '아랫부분만 감싸는 절제된 포인트',
  },
  {
    id: 'all_over_sparse',
    name: '여백 스캐터',
    description: '넓은 여백 사이 드문드문 흩뿌린 배치',
  },
  {
    id: 'collar_ring',
    name: '상단 링',
    description: '뚜껑 아래 상단 라인에만 두른 포인트',
  },
];

export const FEATURED_PRODUCTS: ProductItem[] = [
  {
    id: 'prod-micro-flora-350',
    name: '소미 에어리 슬림 텀블러 · 마이크로 카모마일',
    enSubtitle: 'Airy Slim 350ml · Oat Milk',
    category: '데일리 텀블러',
    capacityMl: 350,
    weightG: 165,
    coldHours: 24,
    hotHours: 12,
    priceKrw: 32000,
    tag: '베스트셀러',
    imageUrl: microFloraImg,
    description: '미니백에 쏙 들어가는 165g 초경량 바디와 은은한 들꽃 포인트.',
    highlights: [
      '165g 초경량 · 24h 보냉 / 12h 보온',
      '360° 이중 밀폐 · 가방 속 누수 제로',
    ],
    defaultConfig: {
      form: 'slim_tumbler',
      colorId: 'oat_milk',
      pattern: 'micro_chamomile',
      placement: 'bottom_hem',
    },
  },
  {
    id: 'prod-pebble-mug-400',
    name: '소미 데스크 스플래시 머그 · 페블 도트',
    enSubtitle: 'Desk Splash Mug 400ml · Sage Mist',
    category: '데스크 머그',
    capacityMl: 400,
    weightG: 195,
    coldHours: 18,
    hotHours: 8,
    priceKrw: 34000,
    tag: '오피스 추천',
    imageUrl: pebbleMugImg,
    description: '책상 위 튐과 결로 걱정 없는 차분한 톤온톤 도트 데스크 머그.',
    highlights: [
      '195g 라운드 그립 · 결로 현상 0%',
      '저소음 바닥 패드 · 슬라이드 튀김 방지',
    ],
    defaultConfig: {
      form: 'desk_mug',
      colorId: 'sage_mist',
      pattern: 'pebble_dot',
      placement: 'all_over_sparse',
    },
  },
  {
    id: 'prod-butter-daisy-500',
    name: '소미 히든 스트랩 텀블러 · 버터 데이지',
    enSubtitle: 'Hidden Strap 500ml · Butter Cream',
    category: '스트랩 텀블러',
    capacityMl: 500,
    weightG: 205,
    coldHours: 26,
    hotHours: 14,
    priceKrw: 36000,
    tag: '수분 루틴 추천',
    imageUrl: butterDaisyImg,
    description: '손가락에 가볍게 걸어 들고 나가는 500ml 대용량 데일리 텀블러.',
    highlights: [
      '500ml 대비 205g 초경량 · 보냉 26h',
      '이중 락킹 밀폐 · 부드러운 라운드 음용구',
    ],
    defaultConfig: {
      form: 'carry_loop',
      colorId: 'butter_cream',
      pattern: 'tiny_tulip',
      placement: 'all_over_sparse',
    },
  },
];

export const HERO_IMAGE_URL = heroLifestyleImg;
export const BAG_CARRY_IMAGE_URL = bagCarryImg;
