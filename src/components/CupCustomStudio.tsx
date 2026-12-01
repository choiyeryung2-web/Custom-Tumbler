import React, { useState } from 'react';
import {
  CUP_COLORS,
  VESSEL_FORMS,
  PATTERN_STYLES,
  PATTERN_PLACEMENTS,
  CupColorId,
  VesselForm,
  PatternStyle,
  PatternPlacement,
  CartItem,
} from '../data/products';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Droplets,
  Feather,
  Lock,
  RotateCcw,
  ShoppingBag,
} from 'lucide-react';

interface CupCustomStudioProps {
  onAddCustomToCart: (item: CartItem) => void;
}

const STUDIO_STEPS = [
  { step: 1 as const, label: '1. 형태' },
  { step: 2 as const, label: '2. 컬러' },
  { step: 3 as const, label: '3. 무늬' },
  { step: 4 as const, label: '4. 각인 · 담기' },
];

export const CupCustomStudio: React.FC<CupCustomStudioProps> = ({ onAddCustomToCart }) => {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);
  const [maxVisitedStep, setMaxVisitedStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedForm, setSelectedForm] = useState<VesselForm>('slim_tumbler');
  const [selectedColorId, setSelectedColorId] = useState<CupColorId>('oat_milk');
  const [selectedPattern, setSelectedPattern] = useState<PatternStyle>('micro_chamomile');
  const [selectedPlacement, setSelectedPlacement] = useState<PatternPlacement>('bottom_hem');
  const [engravingText, setEngravingText] = useState<string>('somi');
  const [showXray, setShowXray] = useState<boolean>(false);
  const [tiltTest, setTiltTest] = useState<boolean>(false);
  const [justAdded, setJustAdded] = useState<boolean>(false);

  const goToNextStep = () => {
    setCurrentStep((prev) => {
      const next = (prev < 4 ? prev + 1 : 4) as 1 | 2 | 3 | 4;
      setMaxVisitedStep((m) => (next > m ? next : m));
      return next;
    });
  };

  const goToPrevStep = () => {
    setCurrentStep((prev) => (prev > 1 ? prev - 1 : 1) as 1 | 2 | 3 | 4);
  };

  const activeColor = CUP_COLORS.find((c) => c.id === selectedColorId) || CUP_COLORS[0];
  const activeForm = VESSEL_FORMS.find((f) => f.id === selectedForm) || VESSEL_FORMS[0];
  const activePattern = PATTERN_STYLES.find((p) => p.id === selectedPattern) || PATTERN_STYLES[0];
  const activePlacement =
    PATTERN_PLACEMENTS.find((pl) => pl.id === selectedPlacement) || PATTERN_PLACEMENTS[0];

  const handleAdd = () => {
    const customCartItem: CartItem = {
      cartId: `custom-${selectedForm}-${selectedColorId}-${selectedPattern}-${selectedPlacement}-${engravingText}`,
      productId: `custom-${selectedForm}`,
      name: `소미 커스텀 ${activeForm.name}`,
      subtitle: `${activeColor.name} · ${activePattern.name}${
        selectedPattern !== 'minimal_plain' ? ` (${activePlacement.name})` : ''
      }`,
      priceKrw: activeForm.basePriceKrw,
      quantity: 1,
      customSpec: {
        formLabel: activeForm.name,
        colorName: activeColor.name,
        patternLabel: activePattern.name,
        placementLabel: activePlacement.name,
        engravingText: engravingText.trim() || 'somi',
        weightG: activeForm.weightG,
        capacityMl: activeForm.capacityMl,
      },
    };
    onAddCustomToCart(customCartItem);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  // Interactive SVG geometry coordinates
  const isMug = selectedForm === 'desk_mug';
  const bodyTopY = isMug ? 145 : 112;
  const bodyBottomY = isMug ? 355 : 375;
  const bodyLeftX = isMug ? 102 : 116;
  const bodyRightX = isMug ? 238 : 244;
  const bodyWidth = bodyRightX - bodyLeftX;
  const bodyHeight = bodyBottomY - bodyTopY;

  const getMotifCoordinates = (): { x: number; y: number; scale: number; rot: number }[] => {
    if (selectedPattern === 'minimal_plain') return [];

    if (selectedPlacement === 'bottom_hem') {
      const baseLine = bodyBottomY - 46;
      return [
        { x: bodyLeftX + 20, y: baseLine + 12, scale: 0.9, rot: -10 },
        { x: bodyLeftX + 44, y: baseLine - 6, scale: 0.85, rot: 8 },
        { x: bodyLeftX + 68, y: baseLine + 16, scale: 1.0, rot: -5 },
        { x: bodyLeftX + 92, y: baseLine - 2, scale: 0.8, rot: 14 },
        { x: bodyLeftX + 112, y: baseLine + 10, scale: 0.92, rot: -12 },
        { x: bodyLeftX + 32, y: baseLine + 26, scale: 0.75, rot: 5 },
        { x: bodyLeftX + 80, y: baseLine + 28, scale: 0.78, rot: -8 },
      ];
    }

    if (selectedPlacement === 'collar_ring') {
      const ringY = bodyTopY + 28;
      return [
        { x: bodyLeftX + 22, y: ringY, scale: 0.85, rot: -8 },
        { x: bodyLeftX + 48, y: ringY + 7, scale: 0.8, rot: 10 },
        { x: bodyLeftX + 74, y: ringY - 2, scale: 0.9, rot: 0 },
        { x: bodyLeftX + 100, y: ringY + 6, scale: 0.8, rot: -10 },
        { x: bodyLeftX + 116, y: ringY - 1, scale: 0.85, rot: 12 },
      ];
    }

    return [
      { x: bodyLeftX + 24, y: bodyTopY + 38, scale: 0.85, rot: -12 },
      { x: bodyLeftX + 86, y: bodyTopY + 46, scale: 0.8, rot: 14 },
      { x: bodyLeftX + 52, y: bodyTopY + 86, scale: 0.92, rot: 6 },
      { x: bodyLeftX + 108, y: bodyTopY + 98, scale: 0.78, rot: -8 },
      { x: bodyLeftX + 26, y: bodyTopY + 138, scale: 0.88, rot: 10 },
      { x: bodyLeftX + 76, y: bodyTopY + 152, scale: 0.85, rot: -14 },
      { x: bodyLeftX + 42, y: bodyTopY + 194, scale: 0.8, rot: 5 },
      { x: bodyLeftX + 102, y: bodyTopY + 202, scale: 0.9, rot: -6 },
    ].filter((pt) => pt.y < bodyBottomY - 26);
  };

  const motifCoords = getMotifCoordinates();

  const renderSingleMotif = (
    coord: { x: number; y: number; scale: number; rot: number },
    idx: number
  ) => {
    const transform = `translate(${coord.x}, ${coord.y}) scale(${coord.scale}) rotate(${coord.rot})`;

    if (selectedPattern === 'micro_chamomile') {
      return (
        <g key={idx} transform={transform} opacity={0.84}>
          <path
            d="M0,3 C0,8 -1,11 -2,14"
            stroke={activeColor.patternSecondaryHex}
            strokeWidth="1.1"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M-1,9 C2,8 4,9 3,11 C1,11 -1,10 -1,9 Z"
            fill={activeColor.patternSecondaryHex}
          />
          <circle cx="0" cy="-3.8" r="2.1" fill="#FFFFFF" fillOpacity="0.92" />
          <circle cx="3.6" cy="-1.2" r="2.1" fill="#FFFFFF" fillOpacity="0.92" />
          <circle cx="2.2" cy="3.1" r="2.1" fill="#FFFFFF" fillOpacity="0.92" />
          <circle cx="-2.2" cy="3.1" r="2.1" fill="#FFFFFF" fillOpacity="0.92" />
          <circle cx="-3.6" cy="-1.2" r="2.1" fill="#FFFFFF" fillOpacity="0.92" />
          <circle cx="0" cy="0" r="2.1" fill={activeColor.patternAccentHex} />
        </g>
      );
    }

    if (selectedPattern === 'pebble_dot') {
      return (
        <g key={idx} transform={transform} opacity={0.68}>
          <circle cx="0" cy="0" r="2.4" fill={activeColor.patternAccentHex} />
          <circle cx="6.5" cy="-4.5" r="1.5" fill={activeColor.patternSecondaryHex} />
          <circle cx="-5.5" cy="5.5" r="1.7" fill={activeColor.textContrastHex} fillOpacity="0.45" />
        </g>
      );
    }

    if (selectedPattern === 'tiny_tulip') {
      return (
        <g key={idx} transform={transform} opacity={0.8}>
          <path
            d="M0,3 L0,13"
            stroke={activeColor.patternSecondaryHex}
            strokeWidth="1.15"
            strokeLinecap="round"
          />
          <path
            d="M0,10 C-3,8 -4,6 -2,5"
            stroke={activeColor.patternSecondaryHex}
            strokeWidth="1.05"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M-3.5,1 C-3.5,-4 0,-5.5 0,-2 C0,-5.5 3.5,-4 3.5,1 C3.5,3.8 -3.5,3.8 -3.5,1 Z"
            fill={activeColor.patternAccentHex}
            fillOpacity="0.75"
            stroke={activeColor.textContrastHex}
            strokeWidth="0.6"
            strokeOpacity="0.5"
          />
        </g>
      );
    }

    return null;
  };

  return (
    <section id="custom-studio" className="py-20 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4 border-b border-[#E6E2D8] pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#6E6A63] mb-2">
            <span>01. Custom Studio</span>
            <span aria-hidden="true">·</span>
            <span>단계별로 나만의 컵 조합하기</span>
          </div>
          <h2 className="font-display text-2xl md:text-4xl font-semibold tracking-tight text-[#1E1D1A] text-balance">
            단조로운 매트 텍스처 위, 잔잔한 무늬 한 스푼
          </h2>
        </div>
        <p className="text-sm text-[#6E6A63] max-w-md leading-relaxed">
          멀리선 차분한 무지처럼, 가까이선 작은 꽃과 도트가 은은하게 보입니다.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Interactive SVG Cup Preview Canvas */}
        <div className="lg:col-span-6 bg-[#F3EFEA] border border-[#E6E2D8] rounded-2xl p-6 md:p-8 flex flex-col justify-between relative overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 z-10">
            <div className="flex items-center gap-2 text-xs text-[#6E6A63] font-mono-num whitespace-nowrap">
              <span>{activeForm.capacityMl}ml</span>
              <span aria-hidden="true">·</span>
              <span>{activeForm.weightG}g</span>
              <span aria-hidden="true">·</span>
              <span>{activeColor.enName}</span>
            </div>

            <div className="flex items-center gap-1.5 bg-[#FAF8F5] p-1 rounded-lg border border-[#E6E2D8]">
              <button
                type="button"
                onClick={() => setTiltTest((prev) => !prev)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 flex items-center gap-1 cursor-pointer ${
                  tiltTest
                    ? 'bg-[#1E1D1A] text-[#FAF8F5]'
                    : 'text-[#6E6A63] hover:text-[#1E1D1A]'
                }`}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{tiltTest ? '밀폐 테스트 중' : '기울기 테스트'}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowXray((prev) => !prev)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 flex items-center gap-1 cursor-pointer ${
                  showXray
                    ? 'bg-[#3E6B89] text-white'
                    : 'text-[#6E6A63] hover:text-[#1E1D1A]'
                }`}
              >
                <Lock className="w-3.5 h-3.5" />
                <span>{showXray ? '단면 보기 ON' : '밀폐·단열 구조'}</span>
              </button>
            </div>
          </div>

          <div className="my-4 flex items-center justify-center min-h-[360px] relative">
            <svg
              viewBox="0 0 360 440"
              className="w-full max-w-[330px] h-auto transition-transform duration-200 ease-out"
              style={{
                transform: tiltTest ? 'rotate(-112deg) scale(0.95)' : 'rotate(0deg) scale(1)',
              }}
              aria-label="소미 커스텀 텀블러 프리뷰"
            >
              <defs>
                <linearGradient id="cupShading" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.28" />
                  <stop offset="28%" stopColor="#FFFFFF" stopOpacity="0.08" />
                  <stop offset="75%" stopColor="#000000" stopOpacity="0.03" />
                  <stop offset="100%" stopColor="#000000" stopOpacity="0.11" />
                </linearGradient>
                <clipPath id="cupBodyClip">
                  <rect
                    x={bodyLeftX}
                    y={bodyTopY}
                    width={bodyWidth}
                    height={bodyHeight}
                    rx="18"
                  />
                </clipPath>
              </defs>

              {!tiltTest && (
                <ellipse
                  cx="180"
                  cy={bodyBottomY + 14}
                  rx={isMug ? 74 : 66}
                  ry="11"
                  fill="#1E1D1A"
                  fillOpacity="0.08"
                />
              )}

              {isMug && (
                <>
                  <path
                    d="M 234 176 H 264 C 278 176 286 186 286 200 V 298 C 286 312 278 322 264 322 H 234"
                    fill="none"
                    stroke={activeColor.bodyHex}
                    strokeWidth="16"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 234 176 H 264 C 278 176 286 186 286 200 V 298 C 286 312 278 322 264 322 H 234"
                    fill="none"
                    stroke="#1E1D1A"
                    strokeOpacity="0.08"
                    strokeWidth="16"
                    strokeLinecap="round"
                  />
                </>
              )}

              {selectedForm === 'carry_loop' && (
                <path
                  d="M 236 86 C 282 86 298 134 276 168 C 260 190 242 152 240 100"
                  fill="none"
                  stroke={activeColor.lidHex}
                  strokeWidth="11"
                  strokeLinecap="round"
                />
              )}

              <rect
                x={bodyLeftX}
                y={bodyTopY}
                width={bodyWidth}
                height={bodyHeight}
                rx="18"
                fill={activeColor.bodyHex}
                stroke="#1E1D1A"
                strokeOpacity="0.08"
                strokeWidth="1.2"
              />

              <g clipPath="url(#cupBodyClip)">
                {selectedPlacement === 'collar_ring' && selectedPattern !== 'minimal_plain' && (
                  <rect
                    x={bodyLeftX}
                    y={bodyTopY}
                    width={bodyWidth}
                    height="50"
                    fill="#FFFFFF"
                    fillOpacity="0.24"
                  />
                )}

                {motifCoords.map((coord, idx) => renderSingleMotif(coord, idx))}

                <rect
                  x={bodyLeftX}
                  y={bodyTopY}
                  width={bodyWidth}
                  height={bodyHeight}
                  fill="url(#cupShading)"
                />
              </g>

              <path
                d={`M ${bodyLeftX + 12} ${bodyBottomY - 6} H ${bodyRightX - 12} C ${
                  bodyRightX - 4
                } ${bodyBottomY - 6} ${bodyRightX - 4} ${bodyBottomY + 2} ${
                  bodyRightX - 14
                } ${bodyBottomY + 2} H ${bodyLeftX + 14} C ${bodyLeftX + 4} ${
                  bodyBottomY + 2
                } ${bodyLeftX + 4} ${bodyBottomY - 6} ${bodyLeftX + 12} ${bodyBottomY - 6} Z`}
                fill={activeColor.lidHex}
                opacity="0.85"
              />

              <text
                x={(bodyLeftX + bodyRightX) / 2}
                y={bodyBottomY - 17}
                textAnchor="middle"
                fill={activeColor.textContrastHex}
                fillOpacity="0.65"
                fontSize="10"
                letterSpacing="0.14em"
                className="font-mono-num"
              >
                {(engravingText || 'somi').slice(0, 12)}
              </text>

              <rect
                x={bodyLeftX + 2}
                y={bodyTopY - 32}
                width={bodyWidth - 4}
                height="30"
                rx="8"
                fill={activeColor.lidHex}
                stroke="#1E1D1A"
                strokeOpacity="0.1"
                strokeWidth="1"
              />
              <line
                x1={bodyLeftX + 4}
                y1={bodyTopY - 2}
                x2={bodyRightX - 4}
                y2={bodyTopY - 2}
                stroke="#1E1D1A"
                strokeOpacity="0.15"
                strokeWidth="1.5"
              />

              {showXray && (
                <g>
                  <rect
                    x={bodyLeftX + 8}
                    y={bodyTopY - 10}
                    width={bodyWidth - 16}
                    height="4"
                    rx="2"
                    fill="#3E6B89"
                  />
                  <rect
                    x={bodyLeftX + 8}
                    y={bodyTopY - 18}
                    width={bodyWidth - 16}
                    height="4"
                    rx="2"
                    fill="#3E6B89"
                  />
                  <rect
                    x={bodyLeftX + 10}
                    y={bodyTopY + 8}
                    width={bodyWidth - 20}
                    height={bodyHeight - 28}
                    rx="12"
                    fill="none"
                    stroke="#D96B43"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                  <rect
                    x="126"
                    y="206"
                    width="108"
                    height="44"
                    rx="6"
                    fill="#1E1D1A"
                    fillOpacity="0.88"
                  />
                  <text
                    x="180"
                    y="224"
                    textAnchor="middle"
                    fill="#FAF8F5"
                    fontSize="9.5"
                    fontWeight="600"
                  >
                    0.1mm 에어리 진공 단열층
                  </text>
                  <text
                    x="180"
                    y="240"
                    textAnchor="middle"
                    fill="#E5DEC9"
                    fontSize="8.5"
                  >
                    360° 이중 실리콘 패킹
                  </text>
                </g>
              )}
            </svg>

            {tiltTest && (
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-[#FAF8F5]/95 border border-[#E6E2D8] px-3.5 py-2 rounded-xl text-xs text-[#1E1D1A] shadow-sm flex items-center gap-2 whitespace-nowrap">
                <Droplets className="w-3.5 h-3.5 text-[#3E6B89]" />
                <span>거꾸로 흔들어도 물 한 방울 새지 않는 360° 밀폐</span>
              </div>
            )}
          </div>

          <div className="border-t border-[#E6E2D8] pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#6E6A63]">
            <div className="flex items-center gap-2">
              <Feather className="w-3.5 h-3.5 text-[#D96B43] shrink-0" />
              <span>{activeForm.comparisonNote}</span>
            </div>
            <span className="font-mono-num text-[#1E1D1A] font-medium">
              {activeForm.leakSealType}
            </span>
          </div>
        </div>

        {/* Right: Step-by-Step Interactive Customization Wizard */}
        <div className="lg:col-span-6 bg-[#FAF8F5] border border-[#E6E2D8] rounded-2xl p-6 md:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-6">
            {/* Step Progress Indicator */}
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#E6E2D8]">
              <div className="flex items-center gap-1 p-1 bg-[#F3EFEA] rounded-xl border border-[#E6E2D8] w-full">
                {STUDIO_STEPS.map((item) => {
                  const isActive = currentStep === item.step;
                  const isReachable = item.step <= maxVisitedStep;
                  return (
                    <button
                      key={item.step}
                      type="button"
                      disabled={!isReachable}
                      onClick={() => isReachable && setCurrentStep(item.step)}
                      className={`flex-1 py-2 px-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap truncate ${
                        isActive
                          ? 'bg-white text-[#1E1D1A] shadow-xs font-semibold'
                          : isReachable
                          ? 'text-[#6E6A63] hover:text-[#1E1D1A] cursor-pointer'
                          : 'text-[#6E6A63]/45 cursor-not-allowed'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 1: Vessel Form */}
            {currentStep === 1 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-semibold text-[#1E1D1A]">
                      1단계 · 컵 형태와 무게를 골라주세요
                    </h3>
                    <p className="text-xs text-[#6E6A63] mt-1">
                      사용 환경에 맞는 가벼운 실루엣을 선택하세요.
                    </p>
                  </div>
                  <span className="text-xs text-[#6E6A63] font-mono-num shrink-0">
                    1 / 4
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {VESSEL_FORMS.map((form) => {
                    const isSelected = form.id === selectedForm;
                    return (
                      <button
                        key={form.id}
                        type="button"
                        onClick={() => setSelectedForm(form.id)}
                        className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-4 ${
                          isSelected
                            ? 'border-[#1E1D1A] bg-[#F3EFEA] shadow-xs'
                            : 'border-[#E6E2D8] bg-white hover:border-[#6E6A63]/50'
                        }`}
                      >
                        <div>
                          <div className="text-sm font-semibold text-[#1E1D1A]">
                            {form.name}
                          </div>
                          <div className="text-xs text-[#6E6A63] mt-1">
                            {form.comparisonNote} · {form.leakSealType}
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="text-xs font-semibold text-[#1E1D1A] font-mono-num">
                            {form.capacityMl}ml · {form.weightG}g
                          </div>
                          <div className="text-xs text-[#6E6A63] font-mono-num mt-0.5">
                            ₩{form.basePriceKrw.toLocaleString()}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 2: Soft Matte Color Palette */}
            {currentStep === 2 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-semibold text-[#1E1D1A]">
                      2단계 · 파우더 매트 컬러를 골라주세요
                    </h3>
                    <p className="text-xs text-[#6E6A63] mt-1">
                      어디에 두어도 차분하게 어울리는 부드러운 컬러입니다.
                    </p>
                  </div>
                  <span className="text-xs text-[#6E6A63] font-mono-num shrink-0">
                    2 / 4
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {CUP_COLORS.map((color) => {
                    const isSelected = color.id === selectedColorId;
                    return (
                      <button
                        key={color.id}
                        type="button"
                        onClick={() => setSelectedColorId(color.id)}
                        className={`flex items-center justify-between gap-3 p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'border-[#1E1D1A] bg-[#F3EFEA] text-[#1E1D1A] shadow-xs'
                            : 'border-[#E6E2D8] bg-white text-[#6E6A63] hover:text-[#1E1D1A]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className="w-7 h-7 rounded-full border border-black/15 shrink-0"
                            style={{ backgroundColor: color.bodyHex }}
                          />
                          <div>
                            <div className="text-xs font-semibold text-[#1E1D1A]">
                              {color.name}
                            </div>
                            <div className="text-[11px] text-[#6E6A63] font-mono-num">
                              {color.enName}
                            </div>
                          </div>
                        </div>
                        {isSelected && <Check className="w-4 h-4 text-[#1E1D1A] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 3: Subtle Micro Pattern */}
            {currentStep === 3 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-semibold text-[#1E1D1A]">
                      3단계 · 은은한 마이크로 무늬를 골라주세요
                    </h3>
                    <p className="text-xs text-[#6E6A63] mt-1">
                      과하지 않고 가까이서 볼수록 기분 좋아지는 패턴입니다.
                    </p>
                  </div>
                  <span className="text-xs text-[#6E6A63] font-mono-num shrink-0">
                    3 / 4
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {PATTERN_STYLES.map((pat) => {
                    const isSelected = pat.id === selectedPattern;
                    return (
                      <button
                        key={pat.id}
                        type="button"
                        onClick={() => setSelectedPattern(pat.id)}
                        className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'border-[#1E1D1A] bg-[#F3EFEA] shadow-xs'
                            : 'border-[#E6E2D8] bg-white hover:border-[#6E6A63]/50'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-semibold text-[#1E1D1A]">
                            {pat.name}
                          </span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-[#1E1D1A]" />}
                        </div>
                        <div className="text-[11px] text-[#6E6A63] leading-snug">
                          {pat.description}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 4: Pattern Placement, Engraving & Final Summary */}
            {currentStep === 4 && (
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-base font-semibold text-[#1E1D1A]">
                      4단계 · 무늬 배치와 미니 각인으로 마무리하세요
                    </h3>
                    <p className="text-xs text-[#6E6A63] mt-1">
                      무료 각인과 함께 바로 장바구니에 담을 수 있습니다.
                    </p>
                  </div>
                  <span className="text-xs text-[#6E6A63] font-mono-num shrink-0">
                    4 / 4
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1E1D1A] mb-2">
                    무늬 배치 위치
                  </label>
                  <div className="flex items-center gap-1.5 p-1 bg-[#F3EFEA] rounded-xl border border-[#E6E2D8]">
                    {PATTERN_PLACEMENTS.map((pl) => {
                      const isSelected = pl.id === selectedPlacement;
                      return (
                        <button
                          key={pl.id}
                          type="button"
                          disabled={selectedPattern === 'minimal_plain'}
                          onClick={() => setSelectedPlacement(pl.id)}
                          className={`flex-1 py-2 px-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap truncate ${
                            selectedPattern === 'minimal_plain'
                              ? 'opacity-40 cursor-not-allowed text-[#6E6A63]'
                              : isSelected
                              ? 'bg-white text-[#1E1D1A] shadow-xs'
                              : 'text-[#6E6A63] hover:text-[#1E1D1A] cursor-pointer'
                          }`}
                        >
                          {pl.name}
                        </button>
                      );
                    })}
                  </div>
                  {selectedPattern === 'minimal_plain' && (
                    <p className="text-[11px] text-[#6E6A63] mt-1.5">
                      퓨어 매트 솔리드 선택 시 무늬 없는 깔끔한 무지로 제작됩니다.
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="engraving-input"
                    className="block text-xs font-semibold text-[#1E1D1A] mb-2"
                  >
                    하단 미니 각인 (최대 10자 · 무료)
                  </label>
                  <input
                    id="engraving-input"
                    type="text"
                    maxLength={10}
                    value={engravingText}
                    onChange={(e) => setEngravingText(e.target.value)}
                    placeholder="예: somi, jiyeon"
                    className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E6E2D8] rounded-xl text-[#1E1D1A] focus:outline-none focus:border-[#1E1D1A]"
                  />
                </div>

                <div className="p-4 rounded-xl bg-[#F3EFEA] border border-[#E6E2D8] space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#6E6A63]">선택 형태</span>
                    <span className="font-medium text-[#1E1D1A]">
                      {activeForm.name} ({activeForm.capacityMl}ml · {activeForm.weightG}g)
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6E6A63]">컬러 · 무늬</span>
                    <span className="font-medium text-[#1E1D1A]">
                      {activeColor.name} · {activePattern.name}
                      {selectedPattern !== 'minimal_plain' ? ` (${activePlacement.name})` : ''}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6E6A63]">미니 각인</span>
                    <span className="font-mono-num font-medium text-[#1E1D1A]">
                      "{engravingText.trim() || 'somi'}"
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="pt-5 border-t border-[#E6E2D8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-xs text-[#6E6A63]">
                {activeForm.name} · {activeColor.name}
              </div>
              <div className="text-xl font-semibold text-[#1E1D1A] font-mono-num mt-0.5">
                ₩{activeForm.basePriceKrw.toLocaleString()}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {currentStep > 1 && (
                <button
                  type="button"
                  onClick={goToPrevStep}
                  className="px-4 py-3 rounded-xl border border-[#E6E2D8] bg-white hover:border-[#1E1D1A] text-xs font-medium text-[#1E1D1A] transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>이전</span>
                </button>
              )}

              {currentStep < 4 ? (
                <button
                  type="button"
                  onClick={goToNextStep}
                  className="px-5 py-3 rounded-xl bg-[#1E1D1A] hover:bg-[#33312C] text-white text-xs font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>
                    {currentStep === 1 && '다음: 컬러 고르기'}
                    {currentStep === 2 && '다음: 무늬 고르기'}
                    {currentStep === 3 && '다음: 배치 · 각인'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleAdd}
                  className="px-5 py-3 rounded-xl bg-[#D96B43] hover:bg-[#c55c36] text-white text-xs font-semibold transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {justAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>장바구니에 담겼어요</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>이 조합으로 장바구니 담기</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
