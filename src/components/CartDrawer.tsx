import React, { useState } from 'react';
import { CartItem } from '../data/products';
import { X, Plus, Minus, Trash2, CheckCircle2, ArrowRight, ShoppingBag } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (cartId: string, delta: number) => void;
  onRemoveItem: (cartId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) => {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [recipientName, setRecipientName] = useState('김서연');
  const [phone, setPhone] = useState('010-2849-1039');
  const [address, setAddress] = useState('서울특별시 성동구 연무장길 45, 3층');
  const [giftMessage, setGiftMessage] = useState('오늘도 가볍고 기분 좋은 하루 보내세요 :)');
  const [orderNumber, setOrderNumber] = useState<string>('');

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.priceKrw * item.quantity, 0);
  const shippingFee = subtotal >= 50000 || subtotal === 0 ? 0 : 3000;
  const total = subtotal + shippingFee;

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    setOrderNumber(`SOMI-2611-${randomNum}`);
    setStep('confirmed');
  };

  const handleResetAndClose = () => {
    if (step === 'confirmed') {
      onClearCart();
    }
    setStep('cart');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#1E1D1A]/40 transition-opacity"
        onClick={handleResetAndClose}
        aria-hidden="true"
      />

      {/* Slide-over panel */}
      <aside className="relative z-10 w-full max-w-md bg-[#FAF8F5] h-full shadow-2xl border-l border-[#E6E2D8] flex flex-col justify-between">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E6E2D8] flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-[#1E1D1A]">
              {step === 'cart' && '장바구니'}
              {step === 'checkout' && '배송 및 선물 포장 정보'}
              {step === 'confirmed' && '주문 완료 안내'}
            </h2>
            <p className="text-xs text-[#6E6A63] mt-0.5 font-mono-num">
              50,000원 이상 구매 시 무료 배송
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            className="p-2 rounded-lg text-[#6E6A63] hover:text-[#1E1D1A] hover:bg-[#F3EFEA] transition-colors cursor-pointer"
            aria-label="닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {step === 'cart' && (
            <>
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <ShoppingBag className="w-10 h-10 text-[#6E6A63]/50 mb-3" />
                  <p className="text-sm font-medium text-[#1E1D1A] mb-1">
                    장바구니가 비어 있습니다
                  </p>
                  <p className="text-xs text-[#6E6A63] max-w-xs leading-relaxed">
                    나만의 무늬를 조합하는 커스텀 스튜디오나 시그니처 라인업에서 마음에 드는 컵을 담아보세요.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.cartId}
                      className="p-4 rounded-xl bg-white border border-[#E6E2D8] flex flex-col gap-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-sm font-semibold text-[#1E1D1A]">
                            {item.name}
                          </div>
                          <div className="text-xs text-[#6E6A63] mt-0.5">
                            {item.subtitle}
                          </div>
                          {item.customSpec && (
                            <div className="mt-1.5 text-[11px] text-[#6E6A63] font-mono-num">
                              <span>무게 {item.customSpec.weightG}g</span>
                              <span aria-hidden="true"> · </span>
                              <span>각인: "{item.customSpec.engravingText}"</span>
                            </div>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.cartId)}
                          className="text-[#6E6A63] hover:text-[#1E1D1A] p-1 cursor-pointer"
                          aria-label="삭제"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-[#E6E2D8]/60">
                        <div className="flex items-center gap-2 bg-[#F3EFEA] rounded-lg p-1">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.cartId, -1)}
                            className="p-1 rounded-md hover:bg-white text-[#1E1D1A] transition-colors cursor-pointer"
                            aria-label="수량 감소"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-xs font-mono-num font-semibold px-2">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.cartId, 1)}
                            className="p-1 rounded-md hover:bg-white text-[#1E1D1A] transition-colors cursor-pointer"
                            aria-label="수량 증가"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="text-sm font-semibold text-[#1E1D1A] font-mono-num">
                          ₩{(item.priceKrw * item.quantity).toLocaleString()}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {step === 'checkout' && (
            <form id="checkout-form" onSubmit={handleConfirmOrder} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#1E1D1A] mb-1.5">
                  받는 분 성함
                </label>
                <input
                  type="text"
                  required
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E6E2D8] rounded-xl text-[#1E1D1A] focus:outline-none focus:border-[#1E1D1A]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1E1D1A] mb-1.5">
                  연락처
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E6E2D8] rounded-xl text-[#1E1D1A] font-mono-num focus:outline-none focus:border-[#1E1D1A]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1E1D1A] mb-1.5">
                  배송지 주소
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs bg-white border border-[#E6E2D8] rounded-xl text-[#1E1D1A] focus:outline-none focus:border-[#1E1D1A]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1E1D1A] mb-1.5">
                  기프트 메시지 카드 (무료 동봉)
                </label>
                <textarea
                  rows={2}
                  value={giftMessage}
                  onChange={(e) => setGiftMessage(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs bg-white border border-[#E6E2D8] rounded-xl text-[#1E1D1A] focus:outline-none focus:border-[#1E1D1A]"
                />
              </div>
            </form>
          )}

          {step === 'confirmed' && (
            <div className="py-8 space-y-5">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-8 h-8 text-[#3E6B89] shrink-0" />
                <div>
                  <div className="text-xs text-[#6E6A63] font-mono-num">{orderNumber}</div>
                  <h3 className="text-lg font-semibold text-[#1E1D1A]">
                    주문이 정상적으로 접수되었습니다
                  </h3>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#F3EFEA] border border-[#E6E2D8] space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#6E6A63]">받는 분</span>
                  <span className="font-medium text-[#1E1D1A]">{recipientName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6E6A63]">배송지</span>
                  <span className="font-medium text-[#1E1D1A] text-right max-w-[200px]">
                    {address}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#E6E2D8] font-mono-num">
                  <span className="text-[#6E6A63]">총 결제 금액</span>
                  <span className="font-semibold text-[#1E1D1A]">
                    ₩{total.toLocaleString()}
                  </span>
                </div>
              </div>

              <p className="text-xs text-[#6E6A63] leading-relaxed">
                커스텀 마이크로 패턴 인쇄 및 2중 진공 밀폐 검수를 거쳐 평일 기준 2일 이내에 친환경 크래프트 패키지로 안전하게 발송됩니다.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="p-6 border-t border-[#E6E2D8] bg-[#FAF8F5] space-y-4">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#6E6A63]">
                <span>상품 합계</span>
                <span className="font-mono-num">₩{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-[#6E6A63]">
                <span>배송비</span>
                <span className="font-mono-num">
                  {shippingFee === 0 ? '무료' : `₩${shippingFee.toLocaleString()}`}
                </span>
              </div>
              <div className="flex justify-between text-sm font-semibold text-[#1E1D1A] pt-2 border-t border-[#E6E2D8]">
                <span>총 결제 예정 금액</span>
                <span className="font-mono-num">₩{total.toLocaleString()}</span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-3 px-4 rounded-xl bg-[#1E1D1A] hover:bg-[#33312C] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>주문서 작성하기</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="px-4 py-3 rounded-xl border border-[#E6E2D8] text-xs font-medium text-[#6E6A63] hover:text-[#1E1D1A] cursor-pointer"
                >
                  이전
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="flex-1 py-3 px-4 rounded-xl bg-[#D96B43] hover:bg-[#c55c36] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  ₩{total.toLocaleString()} 결제 및 주문 완료
                </button>
              </div>
            )}
          </div>
        )}

        {step === 'confirmed' && (
          <div className="p-6 border-t border-[#E6E2D8]">
            <button
              type="button"
              onClick={handleResetAndClose}
              className="w-full py-3 px-4 rounded-xl bg-[#1E1D1A] text-white text-xs font-semibold cursor-pointer"
            >
              쇼핑 계속하기
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
