import React, { useState } from 'react';
import {
  FEATURED_PRODUCTS,
  ProductItem,
  CartItem,
} from './data/products';
import { HeroThermos3D } from './components/HeroThermos3D';
import { CupCustomStudio } from './components/CupCustomStudio';
import { SipRoutineSimulator } from './components/SipRoutineSimulator';
import { BrandVisualShowcase } from './components/BrandVisualShowcase';
import { CartDrawer } from './components/CartDrawer';
import {
  ShoppingBag,
  ArrowRight,
  Check,
  Lock,
  Thermometer,
  Sparkles,
} from 'lucide-react';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      cartId: FEATURED_PRODUCTS[0].id,
      productId: FEATURED_PRODUCTS[0].id,
      name: FEATURED_PRODUCTS[0].name,
      subtitle: FEATURED_PRODUCTS[0].enSubtitle,
      priceKrw: FEATURED_PRODUCTS[0].priceKrw,
      quantity: 1,
    },
  ]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [categoryFilter, setCategoryFilter] = useState<string>('전체');
  const [addedProductId, setAddedProductId] = useState<string | null>(null);
  const [cardImgErrors, setCardImgErrors] = useState<Record<string, boolean>>({});

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (item: CartItem) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.cartId === item.cartId);
      if (existing) {
        return prev.map((i) =>
          i.cartId === item.cartId ? { ...i, quantity: i.quantity + item.quantity } : i
        );
      }
      return [...prev, item];
    });
  };

  const handleAddProductCard = (product: ProductItem) => {
    handleAddToCart({
      cartId: product.id,
      productId: product.id,
      name: product.name,
      subtitle: product.enSubtitle,
      priceKrw: product.priceKrw,
      quantity: 1,
    });
    setAddedProductId(product.id);
    setTimeout(() => setAddedProductId(null), 1500);
  };

  const handleUpdateQty = (cartId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartId === cartId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartId: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const filteredProducts =
    categoryFilter === '전체'
      ? FEATURED_PRODUCTS
      : FEATURED_PRODUCTS.filter((p) => p.category === categoryFilter);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1E1D1A]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-xs border-b border-[#E6E2D8] px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#"
            className="font-display text-xl font-semibold tracking-tight text-[#1E1D1A] whitespace-nowrap shrink-0"
          >
            somi
          </a>

          {/* Zone 2: 4 concise single-line text navigation links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#6E6A63]">
            <a
              href="#custom-studio"
              className="hover:text-[#1E1D1A] transition-colors whitespace-nowrap shrink-0"
            >
              커스텀 스튜디오
            </a>
            <a
              href="#collection"
              className="hover:text-[#1E1D1A] transition-colors whitespace-nowrap shrink-0"
            >
              시그니처 라인업
            </a>
            <a
              href="#routine-guide"
              className="hover:text-[#1E1D1A] transition-colors whitespace-nowrap shrink-0"
            >
              밀폐·수분 루틴
            </a>
            <a
              href="#reviews"
              className="hover:text-[#1E1D1A] transition-colors whitespace-nowrap shrink-0"
            >
              예시 후기
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="px-4 py-2 text-xs font-semibold text-[#FAF8F5] bg-[#1E1D1A] rounded-lg hover:bg-[#33312C] transition-colors whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>장바구니 ({totalCartCount})</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {/* Section 1: Editorial Split Hero + Full-width 4-Column KPI Strip */}
        <section className="pt-8 pb-16 px-6 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Brand Value Proposition */}
            <div className="lg:col-span-6 flex flex-col justify-between py-4 lg:py-8">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#6E6A63] mb-4 font-mono-num">
                  <span>Seoul Daily Hydration Object</span>
                  <span aria-hidden="true">·</span>
                  <span>165g Feather-Light Vacuum</span>
                  <span aria-hidden="true">·</span>
                  <span>Zero-Leak Seal</span>
                </div>

                <h1 className="font-display text-[1.75rem] sm:text-4xl lg:text-[3.15rem] font-semibold tracking-tight text-[#1E1D1A] leading-[1.24] mb-6">
                  사과 한 알보다 가벼운 165g, 가방 속 매일 꺼내고 싶은 은은한 귀여움
                </h1>

                <p className="text-base text-[#6E6A63] leading-relaxed mb-8 max-w-lg">
                  무거워서 두고 다녔던 텀블러는 이제 그만. 차분한 매트 컬러 위에 작은 꽃과 도트 무늬를 은은하게 담았습니다.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#custom-studio"
                    className="px-6 py-3.5 rounded-xl bg-[#D96B43] hover:bg-[#c55c36] text-white text-sm font-semibold transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
                  >
                    <span>나만의 무늬 조합하기</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#collection"
                    className="px-5 py-3.5 rounded-xl border border-[#E6E2D8] bg-white hover:border-[#1E1D1A] text-sm font-medium text-[#1E1D1A] transition-colors whitespace-nowrap shrink-0"
                  >
                    시그니처 컬렉션 보기
                  </a>
                </div>

                {/* Unboxed quiet metadata proof points */}
                <div className="pt-4 border-t border-[#E6E2D8] flex flex-wrap items-center gap-y-1 gap-x-3 text-xs text-[#6E6A63]">
                  <span>전공책·아이패드 옆에 눕혀 넣어도 안심되는 360° 완전 밀폐</span>
                  <span aria-hidden="true">·</span>
                  <span>결로 현상 0% 매트 파우더 코팅</span>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive 3D Floral Thermos Model */}
            <div className="lg:col-span-6">
              <HeroThermos3D />
            </div>
          </div>

          {/* Full-Width 4-Column Quantitative Proof Strip below Hero */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-8 border-t border-[#E6E2D8]">
            <div className="p-5 rounded-xl bg-[#F3EFEA]/70 border border-[#E6E2D8]">
              <div className="text-xs text-[#6E6A63] mb-1">초경량 에어리 진공</div>
              <div className="text-2xl font-semibold text-[#1E1D1A] font-mono-num">
                165g <span className="text-xs font-normal text-[#6E6A63]">(350ml)</span>
              </div>
              <p className="text-xs text-[#6E6A63] mt-1.5">
                기존 텀블러 대비 무게 38% 절감
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#F3EFEA]/70 border border-[#E6E2D8]">
              <div className="text-xs text-[#6E6A63] mb-1">진공 단열 유지력</div>
              <div className="text-2xl font-semibold text-[#1E1D1A] font-mono-num">
                24h 보냉 · 12h 보온
              </div>
              <p className="text-xs text-[#6E6A63] mt-1.5">
                아침에 넣은 얼음이 퇴근길까지 유지
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#F3EFEA]/70 border border-[#E6E2D8]">
              <div className="text-xs text-[#6E6A63] mb-1">가방 속 안심 휴대</div>
              <div className="text-2xl font-semibold text-[#1E1D1A] font-mono-num">
                0.0ml 누수 <span className="text-xs font-normal text-[#6E6A63]">(360° 밀폐)</span>
              </div>
              <p className="text-xs text-[#6E6A63] mt-1.5">
                거꾸로 흔들어도 새지 않는 이중 패킹
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#F3EFEA]/70 border border-[#E6E2D8]">
              <div className="text-xs text-[#6E6A63] mb-1">물 마시는 습관</div>
              <div className="text-2xl font-semibold text-[#1E1D1A] font-mono-num">
                +2.4배 <span className="text-xs font-normal text-[#6E6A63]">일일 음용량</span>
              </div>
              <p className="text-xs text-[#6E6A63] mt-1.5">
                자꾸 꺼내보고 싶은 은은한 디자인
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: Interactive Vibe Coding Cup Customizer */}
        <CupCustomStudio onAddCustomToCart={handleAddToCart} />

        {/* Section 3: Signature Collection Grid (3-Column E-Commerce Discipline) */}
        <section id="collection" className="py-20 px-6 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4 border-b border-[#E6E2D8] pb-6">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#6E6A63] mb-2">
                <span>03. Curated Daily Collection</span>
                <span aria-hidden="true">·</span>
                <span>가장 사랑받는 세 가지 시그니처 조합</span>
              </div>
              <h2 className="font-display text-2xl md:text-4xl font-semibold tracking-tight text-[#1E1D1A] text-balance">
                출근길 미니백부터 조용한 도서관 책상까지
              </h2>
            </div>

            {/* Interactive Segmented Filter Control */}
            <div className="flex items-center gap-1 p-1 bg-[#F3EFEA] rounded-xl border border-[#E6E2D8] self-start md:self-auto">
              {['전체', '데일리 텀블러', '데스크 머그', '스트랩 텀블러'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    categoryFilter === cat
                      ? 'bg-white text-[#1E1D1A] shadow-xs'
                      : 'text-[#6E6A63] hover:text-[#1E1D1A]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredProducts.map((product) => {
              const isAdded = addedProductId === product.id;
              const hasImgErr = cardImgErrors[product.id];

              return (
                <article
                  key={product.id}
                  className="group bg-white border border-[#E6E2D8] rounded-2xl overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div>
                    {/* Product Image Container (4:3 uniform aspect ratio) */}
                    <div className="aspect-4/3 w-full bg-[#F3EFEA] overflow-hidden relative">
                      {!hasImgErr ? (
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setCardImgErrors((prev) => ({ ...prev, [product.id]: true }))
                          }
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-103"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#F3EFEA]">
                          <Sparkles className="w-6 h-6 text-[#D96B43] mb-2" />
                          <span className="text-xs font-medium text-[#1E1D1A]">
                            {product.name}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Product Body Content */}
                    <div className="p-6">
                      {/* Unboxed single-line quiet metadata (Zero-Pill Discipline) */}
                      <div className="flex items-center justify-between gap-2 text-[11px] text-[#6E6A63] mb-2 font-mono-num whitespace-nowrap">
                        <div className="flex items-center gap-1.5 min-w-0 truncate">
                          <span className="shrink-0">{product.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="shrink-0">{product.capacityMl}ml</span>
                          <span aria-hidden="true">·</span>
                          <span className="shrink-0">{product.weightG}g</span>
                        </div>
                        <span className="text-[#D96B43] font-medium shrink-0">{product.tag}</span>
                      </div>

                      <h3 className="text-base font-semibold text-[#1E1D1A] mb-2">
                        {product.name}
                      </h3>

                      <p className="text-xs text-[#6E6A63] leading-relaxed mb-4">
                        {product.description}
                      </p>

                      <ul className="space-y-1.5 border-t border-[#E6E2D8] pt-3 text-xs text-[#6E6A63]">
                        {product.highlights.map((hl) => (
                          <li key={hl} className="flex items-start gap-2">
                            <span aria-hidden="true" className="text-[#D96B43]">
                              ·
                            </span>
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Card Footer Price & Add to Cart */}
                  <div className="px-6 py-4 bg-[#FAF8F5] border-t border-[#E6E2D8] flex items-center justify-between gap-4">
                    <div>
                      <div className="text-[11px] text-[#6E6A63] font-mono-num">
                        보냉 {product.coldHours}h / 보온 {product.hotHours}h
                      </div>
                      <div className="text-base font-semibold text-[#1E1D1A] font-mono-num">
                        ₩{product.priceKrw.toLocaleString()}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddProductCard(product)}
                      className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                        isAdded
                          ? 'bg-[#3E6B89] text-white'
                          : 'bg-[#1E1D1A] hover:bg-[#33312C] text-white'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>담기 완료</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>장바구니 담기</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Section 4: Hydration Routine Simulator & Leak-Proof Proof */}
        <SipRoutineSimulator
          onSelectRecommendedProduct={(product) => {
            handleAddProductCard(product);
            setIsCartOpen(true);
          }}
        />

        {/* Section 5: Persona Sample Reviews (예시 후기) */}
        <section id="reviews" className="py-20 px-6 max-w-7xl mx-auto">
          <div className="border-b border-[#E6E2D8] pb-6 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#6E6A63] mb-2">
                <span>04. Sample Persona Reviews</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#D96B43] font-medium">예시 후기 (가상 페르소나)</span>
              </div>
              <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-[#1E1D1A]">
                “가방이 가벼워지니까 매일 아침 챙겨 나오게 돼요”
              </h2>
            </div>
            <div className="text-xs text-[#6E6A63]">
              ※ 아래 이름·나이·직업은 타깃 사용자 이해를 돕기 위한 예시 후기입니다.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <blockquote className="p-6 rounded-2xl bg-white border border-[#E6E2D8] flex flex-col justify-between">
              <div>
                <div className="text-[11px] font-mono-num text-[#D96B43] font-medium mb-3">
                  예시 후기 · Sample 01
                </div>
                <p className="text-sm text-[#1E1D1A] leading-relaxed mb-6">
                  “작은 숄더백에 넣어도 가볍고, 하단의 작은 카모마일 꽃이 귀여워서 회사에서 물을 세 번씩 채워 마시게 됐어요.”
                </p>
              </div>
              <footer className="pt-4 border-t border-[#E6E2D8] text-xs text-[#6E6A63]">
                <div className="font-semibold text-[#1E1D1A]">
                  박지은 (29세) · 브랜드 마케터 <span className="font-normal text-[#6E6A63]">(예시 후기)</span>
                </div>
                <div className="mt-0.5 font-mono-num">
                  에어리 슬림 350ml · 마이크로 카모마일
                </div>
              </footer>
            </blockquote>

            <blockquote className="p-6 rounded-2xl bg-white border border-[#E6E2D8] flex flex-col justify-between">
              <div>
                <div className="text-[11px] font-mono-num text-[#D96B43] font-medium mb-3">
                  예시 후기 · Sample 02
                </div>
                <p className="text-sm text-[#1E1D1A] leading-relaxed mb-6">
                  “백팩에 아이패드랑 같이 넣고 다니는데 거꾸로 흔들어도 전혀 새지 않아요. 도서관 책상에서 내려놓을 때 소리도 안 납니다.”
                </p>
              </div>
              <footer className="pt-4 border-t border-[#E6E2D8] text-xs text-[#6E6A63]">
                <div className="font-semibold text-[#1E1D1A]">
                  최윤서 (22세) · 시각디자인과 대학생 <span className="font-normal text-[#6E6A63]">(예시 후기)</span>
                </div>
                <div className="mt-0.5 font-mono-num">
                  히든 스트랩 500ml · 버터 데이지
                </div>
              </footer>
            </blockquote>

            <blockquote className="p-6 rounded-2xl bg-white border border-[#E6E2D8] flex flex-col justify-between">
              <div>
                <div className="text-[11px] font-mono-num text-[#D96B43] font-medium mb-3">
                  예시 후기 · Sample 03
                </div>
                <p className="text-sm text-[#1E1D1A] leading-relaxed mb-6">
                  “멀리선 모던한 무지 머그 같고 가까이서만 톤온톤 도트가 보여서 회의실에서도 부담 없어요. 오후까지 얼음이 그대로예요.”
                </p>
              </div>
              <footer className="pt-4 border-t border-[#E6E2D8] text-xs text-[#6E6A63]">
                <div className="font-semibold text-[#1E1D1A]">
                  정하린 (32세) · IT 서비스 기획자 <span className="font-normal text-[#6E6A63]">(예시 후기)</span>
                </div>
                <div className="mt-0.5 font-mono-num">
                  데스크 스플래시 머그 400ml · 페블 도트
                </div>
              </footer>
            </blockquote>
          </div>
        </section>

        {/* Section 6: User Created Images / Short-Form Showcase (3 Items) */}
        <BrandVisualShowcase />
      </main>

      {/* Quiet Editorial Footer + Credits */}
      <footer id="credits" className="border-t border-[#E6E2D8] bg-[#F3EFEA] py-14 px-6">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <div className="font-display text-lg font-semibold text-[#1E1D1A]">somi (소미)</div>
              <p className="text-xs text-[#6E6A63] mt-1">
                가볍게 들고 나가 기분 좋게 마시는 데일리 보온·보냉 오브제 · BPA-Free & STS 304 콘셉트
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-6 text-xs text-[#6E6A63]">
              <a href="#custom-studio" className="hover:text-[#1E1D1A] transition-colors">
                커스텀 스튜디오
              </a>
              <a href="#collection" className="hover:text-[#1E1D1A] transition-colors">
                시그니처 컬렉션
              </a>
              <a href="#routine-guide" className="hover:text-[#1E1D1A] transition-colors">
                밀폐·수분 루틴
              </a>
              <a href="#media-showcase" className="hover:text-[#1E1D1A] transition-colors">
                비주얼·숏폼
              </a>
              <span>© 2026 somi objects.</span>
            </div>
          </div>

          {/* Credits (AI Usage & Sources) */}
          <div className="pt-8 border-t border-[#E6E2D8]">
            <div className="text-xs font-semibold text-[#1E1D1A] mb-3">
              Credits · AI 활용 내역 및 출처
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs text-[#6E6A63] leading-relaxed">
              <div>
                <div className="font-medium text-[#1E1D1A] mb-0.5">기획 · 바이브 코딩</div>
                <p>Google AI Studio (Gemini)를 활용해 반응형 UI, 커스텀 스튜디오, 수분 루틴 시뮬레이터를 구현했습니다.</p>
              </div>
              <div>
                <div className="font-medium text-[#1E1D1A] mb-0.5">3D 모델 에셋</div>
                <p>Tripo AI로 생성한 플로럴 보온병(.glb)을 Meshopt·WebP 압축 경량화(550KB) 후 Three.js로 렌더링했습니다.</p>
              </div>
              <div>
                <div className="font-medium text-[#1E1D1A] mb-0.5">비주얼 이미지 · 숏폼</div>
                <p>AI 이미지 생성(Gemini / Imagen)으로 제작한 제품·무드 컷과 제작자 직접 업로드 미디어를 활용했습니다.</p>
              </div>
              <div>
                <div className="font-medium text-[#1E1D1A] mb-0.5">폰트 · 아이콘 · 안내</div>
                <p>Pretendard, Fraunces, Gowun Batang, JetBrains Mono, Lucide Icons 적용. 가격·후기(예시 후기)는 시연용 가상 데이터입니다.</p>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Cart & Checkout Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
