import React, { useState } from 'react';
import { BAG_CARRY_IMAGE_URL, FEATURED_PRODUCTS, ProductItem } from '../data/products';
import { Droplets, Feather, Flame, Snowflake, Plus } from 'lucide-react';

interface SipRoutineSimulatorProps {
  onSelectRecommendedProduct: (product: ProductItem) => void;
}

export const SipRoutineSimulator: React.FC<SipRoutineSimulatorProps> = ({
  onSelectRecommendedProduct,
}) => {
  const [lifestyleType, setLifestyleType] = useState<'office' | 'campus'>('office');
  const [currentSipsPerDay, setCurrentSipsPerDay] = useState<number>(3);
  const [preferredTemp, setPreferredTemp] = useState<'iced' | 'warm'>('iced');
  const [imageError, setImageError] = useState<boolean>(false);

  // Calculate recommended cup & daily refill plan
  const recommendedProduct =
    lifestyleType === 'office' && currentSipsPerDay <= 3
      ? FEATURED_PRODUCTS[1] // 400ml Desk Splash Mug
      : currentSipsPerDay >= 5
      ? FEATURED_PRODUCTS[2] // 500ml Hidden Strap Tumbler
      : FEATURED_PRODUCTS[0]; // 350ml Airy Slim Tumbler

  const targetMl = Math.min(1800, Math.max(1050, (currentSipsPerDay + 3) * 200));
  const refillCount = Math.ceil(targetMl / recommendedProduct.capacityMl);

  const scheduleSteps =
    lifestyleType === 'office'
      ? [
          {
            time: '08:50 AM',
            title: '출근길 첫 모금',
            detail:
              preferredTemp === 'iced'
                ? '아침에 담은 얼음물 온도를 그대로 유지해요.'
                : '목이 칼칼한 아침, 따뜻한 온도를 유지해요.',
          },
          {
            time: '11:30 AM',
            title: '책상 앞 리필',
            detail: '작은 꽃 무늬가 보일 때마다 한 모금씩 마셔요.',
          },
          {
            time: '03:15 PM',
            title: '회의실 이동',
            detail: '165g~195g 초경량으로 한 손에 가볍게 들어요.',
          },
          {
            time: '06:10 PM',
            title: '퇴근길 안심 휴대',
            detail: '물이 남아도 360° 밀폐로 가방에 쏙 넣어요.',
          },
        ]
      : [
          {
            time: '09:30 AM',
            title: '강의실 이동',
            detail: '전공책과 아이패드 옆에도 무게 부담이 없어요.',
          },
          {
            time: '01:20 PM',
            title: '점심 후 산책',
            detail:
              preferredTemp === 'iced'
                ? '시원한 얼음물을 최대 24시간 유지해요.'
                : '따뜻한 차를 최대 12시간 포근하게 유지해요.',
          },
          {
            time: '04:00 PM',
            title: '조용한 도서관',
            detail: '바닥 실리콘 패드로 내려놓을 때 소리가 없어요.',
          },
          {
            time: '07:30 PM',
            title: '귀가길 안심 휴대',
            detail: '이중 잠금 패킹으로 흔들려도 샐 걱정이 없어요.',
          },
        ];

  return (
    <section id="routine-guide" className="py-20 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4 border-b border-[#E6E2D8] pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#6E6A63] mb-2">
            <span>02. Hydration Routine & Leak-Proof</span>
            <span aria-hidden="true">·</span>
            <span>물을 잘 안 마시는 분들을 위한 설계</span>
          </div>
          <h2 className="font-display text-2xl md:text-4xl font-semibold tracking-tight text-[#1E1D1A] text-balance">
            가볍고 새지 않아야 매일 들고 다니게 됩니다
          </h2>
        </div>
        <p className="text-sm text-[#6E6A63] max-w-md leading-relaxed">
          평소 생활 패턴을 선택하면 부담 없이 물을 마실 수 있는 하루 루틴을 추천해 드려요.
        </p>
      </div>

      {/* Top Row: Leak-Proof Bag Carry Proof + Thermal Engineering Specs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10 items-stretch">
        <div className="lg:col-span-7 bg-[#F3EFEA] border border-[#E6E2D8] rounded-2xl overflow-hidden flex flex-col justify-between">
          <div className="relative aspect-16/9 w-full bg-[#EAE4DC] overflow-hidden">
            {!imageError ? (
              <img
                src={BAG_CARRY_IMAGE_URL}
                alt="아이패드와 다이어리가 든 캔버스 백 속에 안전하게 눕혀진 소미 텀블러"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F3EFEA] to-[#E5DEC9]">
                <Droplets className="w-8 h-8 text-[#3E6B89] mb-2" />
                <span className="text-sm font-medium text-[#1E1D1A]">
                  아이패드·전공책 옆에 눕혀 넣어도 안심되는 360° 완전 밀폐
                </span>
              </div>
            )}
          </div>

          <div className="p-6 md:p-8">
            <div className="flex items-center gap-2 text-xs text-[#6E6A63] mb-2 font-mono-num">
              <span>Zero-Leak Seal</span>
              <span aria-hidden="true">·</span>
              <span>실리콘 2중 패킹</span>
              <span aria-hidden="true">·</span>
              <span>결로 현상 0%</span>
            </div>
            <h3 className="text-lg md:text-xl font-semibold text-[#1E1D1A] mb-3">
              아이패드와 노트 옆에 눕혀 넣어도 안심하세요
            </h3>
            <ul className="space-y-1.5 text-sm text-[#6E6A63] leading-relaxed">
              <li className="flex items-start gap-2">
                <span aria-hidden="true" className="text-[#3E6B89] font-semibold">·</span>
                <span>이중 실리콘 오링이 내부 압력을 잡아 가방 속에서 뒤집혀도 새지 않습니다.</span>
              </li>
              <li className="flex items-start gap-2">
                <span aria-hidden="true" className="text-[#3E6B89] font-semibold">·</span>
                <span>외벽 파우더 코팅 덕분에 얼음물을 담아도 물방울(결로)이 맺히지 않습니다.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Interactive Routine Calculator Card */}
        <div className="lg:col-span-5 bg-[#FAF8F5] border border-[#E6E2D8] rounded-2xl p-6 md:p-8 flex flex-col justify-between">
          <div className="space-y-6">
            <div>
              <div className="text-xs text-[#6E6A63] mb-1">
                가볍게 시작하는 물 마시기 테스트
              </div>
              <h3 className="text-lg font-semibold text-[#1E1D1A]">
                나의 라이프스타일 맞춤 수분 루틴
              </h3>
            </div>

            {/* Control 1: Lifestyle */}
            <div>
              <label className="block text-xs font-semibold text-[#1E1D1A] mb-2">
                주로 어디서 시간을 보내시나요?
              </label>
              <div className="grid grid-cols-2 gap-2 p-1 bg-[#F3EFEA] rounded-xl border border-[#E6E2D8]">
                <button
                  type="button"
                  onClick={() => setLifestyleType('office')}
                  className={`py-2 px-3 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                    lifestyleType === 'office'
                      ? 'bg-white text-[#1E1D1A] shadow-xs'
                      : 'text-[#6E6A63] hover:text-[#1E1D1A]'
                  }`}
                >
                  오피스 · 데스크 직장인
                </button>
                <button
                  type="button"
                  onClick={() => setLifestyleType('campus')}
                  className={`py-2 px-3 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                    lifestyleType === 'campus'
                      ? 'bg-white text-[#1E1D1A] shadow-xs'
                      : 'text-[#6E6A63] hover:text-[#1E1D1A]'
                  }`}
                >
                  캠퍼스 · 도서관 학생
                </button>
              </div>
            </div>

            {/* Control 2: Current water intake */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="sip-slider"
                  className="text-xs font-semibold text-[#1E1D1A]"
                >
                  평소 하루에 물을 몇 잔 정도 마시나요?
                </label>
                <span className="text-xs font-mono-num font-semibold text-[#D96B43]">
                  하루 약 {currentSipsPerDay}잔 ({currentSipsPerDay * 200}ml)
                </span>
              </div>
              <input
                id="sip-slider"
                type="range"
                min={1}
                max={7}
                step={1}
                value={currentSipsPerDay}
                onChange={(e) => setCurrentSipsPerDay(Number(e.target.value))}
                className="w-full accent-[#D96B43] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-[#6E6A63] font-mono-num mt-1">
                <span>1잔 (거의 안 마심)</span>
                <span>4잔 (보통)</span>
                <span>7잔 이상</span>
              </div>
            </div>

            {/* Control 3: Preferred Temp */}
            <div>
              <label className="block text-xs font-semibold text-[#1E1D1A] mb-2">
                선호하는 물·음료 온도
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setPreferredTemp('iced')}
                  className={`p-3 rounded-xl border text-left transition-all flex items-center gap-2.5 cursor-pointer ${
                    preferredTemp === 'iced'
                      ? 'border-[#3E6B89] bg-[#3E6B89]/5 text-[#1E1D1A]'
                      : 'border-[#E6E2D8] bg-white text-[#6E6A63]'
                  }`}
                >
                  <Snowflake className="w-4 h-4 text-[#3E6B89] shrink-0" />
                  <div>
                    <div className="text-xs font-semibold text-[#1E1D1A]">시원한 얼음물</div>
                    <div className="text-[11px] text-[#6E6A63] font-mono-num">
                      4°C 이하 24시간 유지
                    </div>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setPreferredTemp('warm')}
                  className={`p-3 rounded-xl border text-left transition-all flex items-center gap-2.5 cursor-pointer ${
                    preferredTemp === 'warm'
                      ? 'border-[#D96B43] bg-[#D96B43]/5 text-[#1E1D1A]'
                      : 'border-[#E6E2D8] bg-white text-[#6E6A63]'
                  }`}
                >
                  <Flame className="w-4 h-4 text-[#D96B43] shrink-0" />
                  <div>
                    <div className="text-xs font-semibold text-[#1E1D1A]">따뜻한 미온수·차</div>
                    <div className="text-[11px] text-[#6E6A63] font-mono-num">
                      60°C 이상 12시간 유지
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Recommendation Result Box */}
          <div className="mt-6 pt-5 border-t border-[#E6E2D8]">
            <div className="flex items-center justify-between text-xs text-[#6E6A63] mb-1.5">
              <span>추천 수분 목표: 하루 {targetMl}ml</span>
              <span className="font-mono-num font-semibold text-[#1E1D1A]">
                {recommendedProduct.capacityMl}ml × 하루 {refillCount}번만 채우세요
              </span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F3EFEA] flex items-center justify-between gap-3">
              <div>
                <div className="text-xs font-semibold text-[#1E1D1A]">
                  {recommendedProduct.name}
                </div>
                <div className="text-[11px] text-[#6E6A63] font-mono-num mt-0.5">
                  무게 {recommendedProduct.weightG}g · 보냉 {recommendedProduct.coldHours}h / 보온{' '}
                  {recommendedProduct.hotHours}h
                </div>
              </div>
              <button
                type="button"
                onClick={() => onSelectRecommendedProduct(recommendedProduct)}
                className="px-3 py-2 rounded-lg bg-[#1E1D1A] hover:bg-[#33312C] text-white text-xs font-medium flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>담기</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 4-step Daily Timeline Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {scheduleSteps.map((step, index) => (
          <div
            key={step.time}
            className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E6E2D8] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-[#6E6A63] font-mono-num mb-2">
                <span>STEP 0{index + 1}</span>
                <span>{step.time}</span>
              </div>
              <h4 className="text-sm font-semibold text-[#1E1D1A] mb-1.5">{step.title}</h4>
              <p className="text-xs text-[#6E6A63] leading-relaxed">{step.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
