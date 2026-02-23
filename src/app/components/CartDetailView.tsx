import { useState } from 'react';
import svgPaths from "../../imports/svg-xrg2c9m3yl";
import imgRectangle19 from "figma:asset/8cf4a17d89ffeec80f2bdc6307a703c91f9ec036.png";
import imgImage18 from "figma:asset/251f4e7f52a5b97b2523baaffab612b891f2a3a7.png";

interface CartDetailViewProps {
  orderType: 'dine-in' | 'takeout';
  onBack: () => void;
  cartItems: any[];
  onUpdateQuantity: (itemId: string, newQuantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  onConfirmOrder: () => void;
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
    <button onClick={onClick} className="relative shrink-0 size-[40px] cursor-pointer hover:opacity-80" data-name="MinusSquare">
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
    <button onClick={onClick} className="relative shrink-0 size-[40px] cursor-pointer hover:opacity-80" data-name="PlusSquare">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g id="PlusSquare">
          <path d={svgPaths.p2a94a980} fill="var(--fill-0, #4361EE)" id="Vector" />
        </g>
      </svg>
    </button>
  );
}

function TrashIcon({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="relative shrink-0 size-[24px] cursor-pointer hover:opacity-70" data-name="Trash">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <path d="M3 6h18M8 6V4h8v2M19 6v14H5V6h14z" stroke="#999" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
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

export default function CartDetailView({
  orderType,
  onBack,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onConfirmOrder
}: CartDetailViewProps) {
  const [selectedLanguage, setSelectedLanguage] = useState('Japanese');

  // Mock items if cart is empty
  const mockItems = [
    {
      id: '1',
      name: 'しょうが焼定食',
      image: imgRectangle19,
      price: 450,
      quantity: 1,
      size: '並盛',
      taste: '並盛',
    },
    {
      id: '2',
      name: 'しょうが焼定食',
      image: imgRectangle19,
      price: 450,
      quantity: 1,
      size: '並盛',
      taste: '並盛',
    },
    {
      id: '3',
      name: 'しょうが焼定食',
      image: imgRectangle19,
      price: 450,
      quantity: 1,
      size: '並盛',
      taste: '並盛',
    },
    {
      id: '4',
      name: 'しょうが焼定食',
      image: imgRectangle19,
      price: 450,
      quantity: 1,
      size: '並盛',
      taste: '並盛',
    },
  ];

  const displayItems = cartItems.length > 0 ? cartItems : mockItems;
  const subtotal = displayItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = Math.floor(subtotal * 0.1);
  const discount = 100;
  const total = subtotal + tax - discount;

  return (
    <div className="bg-[#f6f6f6] overflow-clip relative rounded-[16px] size-full" data-name="商品選択">
      {/* Header */}
      <div className="absolute content-stretch flex items-center justify-between left-0 px-[32px] py-[16px] top-0 z-20" style={{ width: 'calc(100% - 478px)' }}>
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

      {/* Main Content - Empty for now, showing categories */}
      <div className="absolute left-[32px] top-[128px] bottom-0" style={{ width: 'calc(100% - 542px)' }}>
        <div className="bg-white rounded-[16px] p-[32px] h-full flex items-center justify-center">
          <p className="font-['Noto_Sans_JP:Medium',sans-serif] text-[24px] text-[#6a7282]">
            カテゴリーを選択してください
          </p>
        </div>
      </div>

      {/* Right Sidebar - Cart Details */}
      <div className="absolute bg-white content-stretch flex flex-col gap-[24px] h-full items-start right-0 px-[24px] py-[32px] shadow-[0px_2px_12px_0px_rgba(24,24,24,0.1)] top-0 w-[478px]">
        {/* Cart Header */}
        <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
          <div className="bg-[#e8ebff] content-stretch flex items-center justify-center px-[16px] py-[9px] relative rounded-[8px] shrink-0 w-[50px]">
            <ShoppingCart />
          </div>
          <p className="flex-[1_0_0] font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[1.5] min-h-px min-w-px relative text-[#3a3a3a] text-[28px] whitespace-pre-wrap">注文リスト</p>
        </div>

        {/* Cart Items */}
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-h-px min-w-px relative w-full overflow-y-auto">
          {displayItems.map((item, index) => (
            <div key={item.uniqueId || item.id || index} className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full pb-[16px] border-b border-[#e2e2e2]">
              <div className="flex gap-[12px] w-full">
                <div className="relative rounded-[8px] shrink-0 size-[70px]">
                  <img alt={item.name} className="absolute inset-0 w-full h-full object-cover rounded-[8px]" src={item.image} />
                </div>
                
                <div className="flex-1">
                  <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] text-[#3a3a3a] text-[18px] mb-[4px]">{item.name}</p>
                  <p className="font-['Noto_Sans_JP:Regular',sans-serif] text-[#6a7282] text-[14px]">
                    サイズ: {item.size}　味の種類: {item.taste}
                  </p>
                </div>

                <TrashIcon onClick={() => onRemoveItem(item.uniqueId || item.id)} />
              </div>

              <div className="flex items-center justify-between w-full">
                <p className="font-['Noto_Sans_JP:Bold',sans-serif] text-[#4361ee] text-[20px]">¥{item.price}</p>
                <div className="flex items-center gap-[8px]">
                  <MinusSquare onClick={() => onUpdateQuantity(item.uniqueId || item.id, item.quantity - 1)} />
                  <p className="font-['Noto_Sans_JP:Medium',sans-serif] text-[#3a3a3a] text-[20px] w-[40px] text-center">{item.quantity}</p>
                  <PlusSquare onClick={() => onUpdateQuantity(item.uniqueId || item.id, item.quantity + 1)} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Cart Summary */}
        <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
          <div className="flex justify-between w-full font-['Noto_Sans_JP:Regular',sans-serif] text-[#6a7282] text-[16px]">
            <p>小計</p>
            <p>{subtotal.toLocaleString()}円</p>
          </div>
          <div className="flex justify-between w-full font-['Noto_Sans_JP:Regular',sans-serif] text-[#6a7282] text-[16px]">
            <p>消費税(10%)</p>
            <p>{tax}円</p>
          </div>
          <div className="flex justify-between w-full font-['Noto_Sans_JP:Regular',sans-serif] text-[#6a7282] text-[16px]">
            <p>割引</p>
            <p>{discount}円</p>
          </div>
          
          <div className="w-full h-[1px] bg-[#e2e2e2]" />
          
          <div className="flex justify-between w-full font-['Noto_Sans_JP:Bold',sans-serif] text-[#3a3a3a] text-[24px]">
            <p>合計</p>
            <p>{total.toLocaleString()}円</p>
          </div>

          {/* Buttons */}
          <div className="flex gap-[12px] w-full">
            <button 
              onClick={onClearCart}
              className="flex-[0_0_auto] bg-white border-2 border-[#ccc] px-[24px] py-[12px] rounded-[8px] cursor-pointer hover:bg-gray-50 transition-colors"
            >
              <p className="font-['Noto_Sans_JP:Bold',sans-serif] text-[#3a3a3a] text-[20px]">取消</p>
            </button>

            <button 
              onClick={onConfirmOrder}
              className="flex-1 bg-[#4361ee] hover:bg-[#3651de] text-white rounded-[8px] py-[12px] cursor-pointer transition-colors flex items-center justify-center gap-[12px]"
            >
              <p className="font-['Noto_Sans_JP:Bold',sans-serif] text-[24px]">支払いへ</p>
              <div className="bg-white rounded-full size-[36px] flex items-center justify-center">
                <p className="font-['Noto_Sans_JP:Bold',sans-serif] text-[#4361ee] text-[20px]">{displayItems.reduce((sum, item) => sum + item.quantity, 0)}</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}