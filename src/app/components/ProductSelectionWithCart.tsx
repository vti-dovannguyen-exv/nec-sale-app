import { useState } from 'react';
import svgPaths from "../../imports/svg-unflrtqcnw";
import imgRectangle19 from "figma:asset/8cf4a17d89ffeec80f2bdc6307a703c91f9ec036.png";
import imgImage18 from "figma:asset/251f4e7f52a5b97b2523baaffab612b891f2a3a7.png";

interface ProductSelectionWithCartProps {
  orderType: 'dine-in' | 'takeout';
  onBack: () => void;
  cartItems: any[];
  onUpdateQuantity: (itemId: string, newQuantity: number) => void;
  onClearCart: () => void;
}

function ArrowLeft() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="ArrowLeft">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="ArrowLeft">
          <path d={svgPaths.p3b369d00} fill="var(--fill-0, #3A3A3A)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function ShoppingCart() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="ShoppingCart">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="ShoppingCart">
          <path d={svgPaths.p19ae3100} fill="var(--fill-0, #4361EE)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function MinusSquare({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="relative shrink-0 size-[40px] cursor-pointer" data-name="MinusSquare">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g id="MinusSquare">
          <path d={svgPaths.p3a1d5200} fill="var(--fill-0, #4361EE)" id="Vector" />
        </g>
      </svg>
    </button>
  );
}

function PlusSquare({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="relative shrink-0 size-[40px] cursor-pointer" data-name="PlusSquare">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g id="PlusSquare">
          <path d={svgPaths.p2a94a980} fill="var(--fill-0, #4361EE)" id="Vector" />
        </g>
      </svg>
    </button>
  );
}

function CaretDown() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="CaretDown">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="CaretDown">
          <path d={svgPaths.p3c55300} fill="var(--fill-0, #222222)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

export default function ProductSelectionWithCart({ 
  orderType, 
  onBack, 
  cartItems, 
  onUpdateQuantity, 
  onClearCart 
}: ProductSelectionWithCartProps) {
  const [selectedLanguage, setSelectedLanguage] = useState('Japanese');
  
  // Mock cart items for demonstration
  const mockItems = [
    {
      id: '1',
      name: 'しょうが焼定食',
      image: imgRectangle19,
      price: 450,
      quantity: 1,
      options: [
        { label: 'サイズ', value: '並盛' },
        { label: '味の種類', value: '並盛' }
      ]
    },
    {
      id: '2',
      name: 'しょうが焼定食',
      image: imgRectangle19,
      price: 450,
      quantity: 1,
      options: [
        { label: 'サイズ', value: '並盛' },
        { label: '味の種類', value: '並盛' }
      ]
    }
  ];

  const displayItems = cartItems.length > 0 ? cartItems : mockItems;
  const total = displayItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="bg-[#f6f6f6] overflow-clip relative rounded-[16px] size-full" data-name="商品選択 - with cart">
      {/* Header */}
      <div className="absolute content-stretch flex items-center justify-between left-0 px-[32px] py-[16px] top-0 w-full z-20" style={{ width: 'calc(100% - 478px)' }}>
        <div aria-hidden="true" className="absolute border-[#ccc] border-b border-solid inset-0 pointer-events-none" />
        
        <div className="content-stretch flex gap-[16px] items-center relative shrink-0">
          <button 
            onClick={onBack}
            className="bg-white content-stretch flex items-center justify-center px-[24px] py-[8px] relative rounded-[8px] shrink-0 size-[64px] cursor-pointer hover:bg-gray-50 transition-colors"
          >
            <div aria-hidden="true" className="absolute border-2 border-[#ccc] border-solid inset-0 pointer-events-none rounded-[8px]" />
            <ArrowLeft />
          </button>
          <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[32px] text-center">商品選択</p>
        </div>

        {/* Language Selector */}
        <div className="content-stretch flex flex-col gap-[8px] h-[64px] items-start relative shrink-0 w-[239px]">
          <div className="bg-white h-[64px] relative rounded-[8px] shrink-0 w-full">
            <div aria-hidden="true" className="absolute border-2 border-[#ccc] border-solid inset-0 pointer-events-none rounded-[8px]" />
            <div className="flex flex-row items-center size-full">
              <div className="content-stretch flex gap-[16px] items-center px-[16px] py-[12px] relative size-full">
                <div className="pointer-events-none relative rounded-[4px] shrink-0 size-[42px]">
                  <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[4px] size-full" src={imgImage18} />
                  <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 rounded-[4px]" />
                </div>
                <p className="flex-[1_0_0] font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.7] min-h-px min-w-px relative text-[#3a3a3a] text-[18px] whitespace-pre-wrap">{selectedLanguage}</p>
                <CaretDown />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="absolute left-[32px] top-[128px] bottom-0" style={{ width: 'calc(100% - 542px)' }}>
        <div className="bg-white rounded-[16px] p-[32px] h-full flex items-center justify-center">
          <p className="font-['Noto_Sans_JP:Medium',sans-serif] text-[24px] text-[#6a7282]">
            カテゴリーを選択してください
          </p>
        </div>
      </div>

      {/* Right Sidebar - Cart */}
      <div className="absolute bg-white content-stretch flex flex-col gap-[32px] h-full items-start right-0 px-[24px] py-[32px] shadow-[0px_2px_12px_0px_rgba(24,24,24,0.1)] top-0 w-[478px]">
        {/* Cart Header */}
        <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
          <div className="bg-[#e8ebff] content-stretch flex items-center justify-center px-[16px] py-[9px] relative rounded-[8px] shrink-0 w-[50px]">
            <ShoppingCart />
          </div>
          <p className="flex-[1_0_0] font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[1.5] min-h-px min-w-px relative text-[#3a3a3a] text-[28px] whitespace-pre-wrap">注文リスト</p>
        </div>

        {/* Cart Items */}
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[32px] items-start min-h-px min-w-px relative w-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px min-w-px overflow-x-clip overflow-y-auto relative w-full">
            {displayItems.map((item, index) => (
              <div key={item.id || index} className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
                <div className="bg-white content-stretch flex gap-[16px] items-start relative rounded-[16px] shrink-0 w-full">
                  <div className="relative rounded-[8px] shrink-0 size-[70px]">
                    <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
                      <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
                      <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={item.image} />
                    </div>
                  </div>
                  
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative">
                    <div className="content-stretch flex flex-col gap-[4px] items-start leading-[1.5] relative shrink-0 w-full">
                      <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] not-italic relative shrink-0 text-[#3a3a3a] text-[20px] w-full whitespace-pre-wrap">{item.name}</p>
                      <div className="content-stretch flex font-['Noto_Sans_JP:Regular',sans-serif] font-normal gap-[24px] items-start relative shrink-0 text-[#6a7282] text-[18px] w-full">
                        {item.options?.map((opt: any, i: number) => (
                          <p key={i} className="relative shrink-0">{opt.label}: {opt.value}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full">
                  <p className="flex-[1_0_0] font-['Noto_Sans_JP:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#4361ee] text-[24px] whitespace-pre-wrap">￥{item.price}</p>
                  <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
                    <MinusSquare onClick={() => onUpdateQuantity(item.id, item.quantity - 1)} />
                    <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center w-[40px] whitespace-pre-wrap">{item.quantity}</p>
                    <PlusSquare onClick={() => onUpdateQuantity(item.id, item.quantity + 1)} />
                  </div>
                </div>

                {index < displayItems.length - 1 && (
                  <div className="h-0 relative shrink-0 w-full">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
                      <path d="M0 0H430" stroke="var(--stroke-0, #E2E2E2)" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Cart Footer */}
          <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
            <div className="bg-[#f8f9f9] relative rounded-[16px] shrink-0 w-full">
              <div className="content-stretch flex flex-col items-start p-[16px] relative w-full">
                <div className="content-stretch flex font-['Noto_Sans_JP:SemiBold',sans-serif] items-center justify-between leading-[1.5] not-italic relative shrink-0 text-[#3a3a3a] text-[28px] w-full">
                  <p className="relative shrink-0">合計</p>
                  <p className="relative shrink-0">{total}円</p>
                </div>
              </div>
            </div>

            <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full">
              <button 
                onClick={onClearCart}
                className="bg-white content-stretch flex items-center justify-center px-[24px] py-[8px] relative rounded-[8px] self-stretch shrink-0 cursor-pointer hover:bg-gray-50 transition-colors"
              >
                <div aria-hidden="true" className="absolute border-2 border-[#ccc] border-solid inset-0 pointer-events-none rounded-[8px]" />
                <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[28px]">取消</p>
              </button>

              <button 
                className={`flex-[1_0_0] h-[80px] min-h-px min-w-px relative rounded-[8px] cursor-pointer transition-opacity ${
                  total > 0 ? 'bg-[#4361ee] opacity-100 hover:opacity-90' : 'bg-[#4361ee] opacity-65 cursor-not-allowed'
                }`}
                disabled={total === 0}
              >
                <div className="flex flex-row items-center justify-center size-full">
                  <div className="content-stretch flex gap-[16px] items-center justify-center px-[16px] py-[8px] relative size-full">
                    <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[28px] text-white">支払いへ</p>
                    <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[500px] shrink-0 size-[42px]">
                      <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#4361ee] text-[28px] text-center w-full whitespace-pre-wrap">{displayItems.reduce((sum, item) => sum + item.quantity, 0)}</p>
                    </div>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
