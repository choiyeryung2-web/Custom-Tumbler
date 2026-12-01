import React, { useEffect, useRef, useState } from 'react';
import {
  HERO_IMAGE_URL,
  BAG_CARRY_IMAGE_URL,
  FEATURED_PRODUCTS,
} from '../data/products';
import { Film, ImagePlus, Play, RotateCcw, X } from 'lucide-react';

interface MediaSlot {
  id: string;
  tag: string;
  formatLabel: string;
  title: string;
  caption: string;
  defaultUrl: string;
  mediaType: 'image' | 'video';
  customUrl?: string;
}

const INITIAL_MEDIA_SLOTS: MediaSlot[] = [
  {
    id: 'showcase-01',
    tag: 'WORK 01',
    formatLabel: '무드 이미지 · 오피스 데스크',
    title: '사과 한 알보다 가벼운 아침 책상 루틴',
    caption: '따뜻한 우드 데스크와 캔버스 백에 자연스럽게 녹아드는 오트 밀크 텀블러 연출 컷',
    defaultUrl: HERO_IMAGE_URL,
    mediaType: 'image',
  },
  {
    id: 'showcase-02',
    tag: 'WORK 02',
    formatLabel: '기능 숏컷 · 360° 완전 밀폐',
    title: '아이패드와 다이어리 옆에 눕혀도 안심',
    caption: '실리콘 이중 패킹과 결로 방지 파우더 코팅으로 가방 속 소지품을 보호하는 테스트 컷',
    defaultUrl: BAG_CARRY_IMAGE_URL,
    mediaType: 'image',
  },
  {
    id: 'showcase-03',
    tag: 'WORK 03',
    formatLabel: '디테일 컷 · 마이크로 카모마일',
    title: '멀리선 단정하게, 가까이서 보이는 작은 꽃',
    caption: '과하지 않은 4mm 마이크로 플라워 패턴으로 물 마시는 시간을 기다리게 만드는 클로즈업',
    defaultUrl: FEATURED_PRODUCTS[0].imageUrl,
    mediaType: 'image',
  },
];

export const BrandVisualShowcase: React.FC = () => {
  const [slots, setSlots] = useState<MediaSlot[]>(INITIAL_MEDIA_SLOTS);
  const [activePreview, setActivePreview] = useState<MediaSlot | null>(null);
  const createdUrlsRef = useRef<string[]>([]);

  useEffect(() => {
    return () => {
      createdUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const handleFileChange = (slotId: string, file: File | undefined) => {
    if (!file) return;
    const isVideo = file.type.startsWith('video/');
    const objectUrl = URL.createObjectURL(file);
    createdUrlsRef.current.push(objectUrl);

    setSlots((prev) =>
      prev.map((slot) =>
        slot.id === slotId
          ? {
              ...slot,
              customUrl: objectUrl,
              mediaType: isVideo ? 'video' : 'image',
              formatLabel: isVideo ? '직접 업로드한 숏폼' : '직접 업로드한 이미지',
            }
          : slot
      )
    );
  };

  const handleResetSlot = (slotId: string) => {
    const initial = INITIAL_MEDIA_SLOTS.find((s) => s.id === slotId);
    if (!initial) return;
    setSlots((prev) =>
      prev.map((slot) => (slot.id === slotId ? { ...initial } : slot))
    );
  };

  return (
    <section id="media-showcase" className="py-20 px-6 max-w-7xl mx-auto">
      <div className="border-b border-[#E6E2D8] pb-6 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs text-[#6E6A63] mb-2">
            <span>05. Brand Visuals & Short-Form</span>
            <span aria-hidden="true">·</span>
            <span>제작 이미지 · 숏폼 쇼케이스 3점</span>
          </div>
          <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight text-[#1E1D1A]">
            직접 만든 비주얼과 숏폼으로 만나는 소미의 하루
          </h2>
        </div>
        <p className="text-xs text-[#6E6A63] max-w-md leading-relaxed">
          브랜드 무드 이미지 3점을 기본으로 제공하며, 각 카드에서 내가 만든 이미지나 숏폼 영상 파일로 바로 교체해 시연할 수 있습니다.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {slots.map((slot) => {
          const mediaSrc = slot.customUrl || slot.defaultUrl;

          return (
            <article
              key={slot.id}
              className="bg-white border border-[#E6E2D8] rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-4/5 w-full bg-[#F3EFEA] relative overflow-hidden group">
                  {slot.mediaType === 'video' ? (
                    <video
                      src={mediaSrc}
                      controls
                      playsInline
                      muted
                      loop
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src={mediaSrc}
                      alt={slot.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-103"
                    />
                  )}

                  {slot.mediaType === 'image' && (
                    <button
                      type="button"
                      onClick={() => setActivePreview(slot)}
                      aria-label={`${slot.title} 크게 보기`}
                      className="absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-[#1E1D1A]/85 hover:bg-[#1E1D1A] text-white text-[11px] font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Play className="w-3 h-3" />
                      <span>크게 보기</span>
                    </button>
                  )}
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between gap-2 text-[11px] text-[#6E6A63] font-mono-num mb-2">
                    <span className="text-[#D96B43] font-semibold">{slot.tag}</span>
                    <span className="truncate">{slot.formatLabel}</span>
                  </div>
                  <h3 className="text-base font-semibold text-[#1E1D1A] mb-1.5">
                    {slot.title}
                  </h3>
                  <p className="text-xs text-[#6E6A63] leading-relaxed">
                    {slot.caption}
                  </p>
                </div>
              </div>

              <div className="px-5 py-3.5 bg-[#FAF8F5] border-t border-[#E6E2D8] flex items-center justify-between gap-2">
                <label className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E1D1A] hover:text-[#D96B43] transition-colors cursor-pointer">
                  {slot.mediaType === 'video' ? (
                    <Film className="w-3.5 h-3.5 text-[#D96B43]" />
                  ) : (
                    <ImagePlus className="w-3.5 h-3.5 text-[#D96B43]" />
                  )}
                  <span>내 이미지·숏폼 넣기</span>
                  <input
                    type="file"
                    accept="image/*,video/*"
                    className="hidden"
                    onChange={(e) => handleFileChange(slot.id, e.target.files?.[0])}
                  />
                </label>

                {slot.customUrl && (
                  <button
                    type="button"
                    onClick={() => handleResetSlot(slot.id)}
                    className="inline-flex items-center gap-1 text-[11px] text-[#6E6A63] hover:text-[#1E1D1A] cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>초기화</span>
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Preview Modal */}
      {activePreview && (
        <div
          className="fixed inset-0 z-50 bg-[#1E1D1A]/75 flex items-center justify-center p-4"
          onClick={() => setActivePreview(null)}
        >
          <div
            className="bg-[#FAF8F5] border border-[#E6E2D8] rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-[#E6E2D8] flex items-center justify-between gap-4">
              <div>
                <div className="text-[11px] text-[#D96B43] font-mono-num font-semibold">
                  {activePreview.tag} · {activePreview.formatLabel}
                </div>
                <h4 className="text-sm font-semibold text-[#1E1D1A] mt-0.5">
                  {activePreview.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setActivePreview(null)}
                className="p-1.5 rounded-lg text-[#6E6A63] hover:text-[#1E1D1A] hover:bg-[#F3EFEA] cursor-pointer"
                aria-label="닫기"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-[#F3EFEA] max-h-[65vh] overflow-hidden flex items-center justify-center">
              <img
                src={activePreview.customUrl || activePreview.defaultUrl}
                alt={activePreview.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain max-h-[65vh]"
              />
            </div>
            <div className="p-5 text-xs text-[#6E6A63] leading-relaxed">
              {activePreview.caption}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
