import { useState } from 'react';
import svgPaths from "../../imports/svg-6tox368vt3";
import imgRectangle19 from "figma:asset/8cf4a17d89ffeec80f2bdc6307a703c91f9ec036.png";

interface AddItemModalProps {
  product: any;
  onClose: () => void;
  onAddToCart: (item: any) => void;
  onShowToppings: () => void;
  onShowAddDish?: (itemData: any) => void;
}

function XIcon() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="X">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="X">
          <path d={svgPaths.pfc9e680} fill="var(--fill-0, #3A3A3A)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function MinusSquare({ onClick, disabled }: { onClick: () => void; disabled?: boolean }) {
  return (
    <button 
      onClick={onClick}
      disabled={disabled}
      className={`relative shrink-0 size-[48px] ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:opacity-80'}`}
      data-name="MinusSquare"
    >
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 48">
        <rect width="48" height="48" rx="8" fill="#E8EBFF" />
        <path d="M16 24H32" stroke="#4361EE" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </button>
  );
}

function PlusSquare({ onClick }: { onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="relative shrink-0 size-[48px] cursor-pointer hover:opacity-80"
      data-name="PlusSquare"
    >
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 48">
        <rect width="48" height="48" rx="8" fill="#4361EE" />
        <path d="M24 16V32M16 24H32" stroke="white" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </button>
  );
}

export default function AddItemModal({ product, onClose, onAddToCart, onShowToppings, onShowAddDish }: AddItemModalProps) {
  const [selectedSize, setSelectedSize] = useState('並盛');
  const [selectedTaste, setSelectedTaste] = useState('並盛');
  const [quantity, setQuantity] = useState(1);

  const sizeOptions = [
    { value: '小盛', label: '小盛', price: -50 },
    { value: '並盛', label: '並盛', price: 0 },
    { value: '大盛', label: '大盛', price: 50 },
  ];

  const tasteOptions = [
    { value: '薄め', label: '薄め', price: 0 },
    { value: '並盛', label: '並盛', price: 0 },
    { value: '濃いめ', label: '濃いめ', price: 0 },
  ];

  const calculatePrice = () => {
    const sizePrice = sizeOptions.find(s => s.value === selectedSize)?.price || 0;
    return (product.price + sizePrice) * quantity;
  };

  const handleAddToCart = () => {
    const itemData = {
      size: selectedSize,
      taste: selectedTaste,
      quantity,
      basePrice: calculatePrice(),
    };

    // Nếu là category 'bento', chuyển sang AddDishModal
    if (product.category === 'bento' && onShowAddDish) {
      onShowAddDish(itemData);
    } else {
      // Các category khác, add trực tiếp vào cart
      onAddToCart({
        ...product,
        ...itemData,
        totalPrice: calculatePrice(),
      });
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-[rgba(0,0,0,0.4)] flex items-center justify-center z-50">
      <div className="bg-white rounded-[16px] w-[840px] max-h-[90vh] overflow-y-auto shadow-[0px_4px_24px_rgba(0,0,0,0.15)]">
        {/* Header */}
        <div className="flex items-center justify-between p-[24px] border-b border-[#e2e2e2]">
          <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold text-[#3a3a3a] text-[28px]">料理を追加</p>
          <button onClick={onClose} className="cursor-pointer hover:opacity-70 transition-opacity">
            <XIcon />
          </button>
        </div>

        {/* Content */}
        <div className="p-[32px]">
          <div className="flex gap-[32px]">
            {/* Product Image */}
            <div className="relative rounded-[16px] shrink-0 w-[312px] h-[350px] overflow-hidden">
              <img alt={product.name} className="absolute inset-0 w-full h-full object-cover" src={product.image} />
            </div>

            {/* Options */}
            <div className="flex-1 flex flex-col gap-[24px]">
              <div>
                <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold text-[#3a3a3a] text-[24px] mb-[8px]">{product.name}</p>
                <p className="font-['Noto_Sans_JP:Regular',sans-serif] text-[#6a7282] text-[16px]">日本の定番料理 様々な生姜焼き定食</p>
              </div>

              {/* Size Selection */}
              <div>
                <div className="flex items-center gap-[4px] mb-[12px]">
                  <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] text-[#3a3a3a] text-[18px]">サイズを選んでください。</p>
                  <span className="text-[#ff4444] text-[18px]">*</span>
                </div>
                <div className="flex gap-[12px]">
                  {sizeOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setSelectedSize(option.value)}
                      className={`flex-1 px-[20px] py-[12px] rounded-[8px] border-2 transition-all ${
                        selectedSize === option.value
                          ? 'bg-[#e8ebff] border-[#4361ee] text-[#4361ee]'
                          : 'bg-white border-[#ccc] text-[#3a3a3a] hover:border-[#4361ee]'
                      }`}
                    >
                      <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium text-[16px]">{option.label}</p>
                      <p className="font-['Noto_Sans_JP:Regular',sans-serif] text-[14px] mt-[4px]">
                        {option.price === 0 ? '' : `${option.price > 0 ? '+' : ''}${option.price}円`}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Taste Selection */}
              <div>
                <div className="flex items-center gap-[4px] mb-[12px]">
                  <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] text-[#3a3a3a] text-[18px]">味を選んでください。</p>
                  <span className="text-[#ff4444] text-[18px]">*</span>
                </div>
                <div className="flex gap-[12px]">
                  {tasteOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setSelectedTaste(option.value)}
                      className={`flex-1 px-[20px] py-[12px] rounded-[8px] border-2 transition-all ${
                        selectedTaste === option.value
                          ? 'bg-[#e8ebff] border-[#4361ee] text-[#4361ee]'
                          : 'bg-white border-[#ccc] text-[#3a3a3a] hover:border-[#4361ee]'
                      }`}
                    >
                      <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium text-[16px]">{option.label}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity and Price */}
              <div className="flex items-center justify-between mt-[16px]">
                <div className="flex items-center gap-[16px]">
                  <MinusSquare onClick={() => setQuantity(Math.max(1, quantity - 1))} disabled={quantity <= 1} />
                  <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold text-[#3a3a3a] text-[32px] w-[60px] text-center">{quantity}</p>
                  <PlusSquare onClick={() => setQuantity(quantity + 1)} />
                </div>
                <div className="text-right">
                  <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold text-[#4361ee] text-[36px]">¥ {calculatePrice()}円</p>
                  <p className="font-['Noto_Sans_JP:Regular',sans-serif] text-[#6a7282] text-[16px]">(税込)</p>
                </div>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                className="w-full bg-[#4361ee] hover:bg-[#3651de] text-white rounded-[8px] py-[16px] cursor-pointer transition-colors"
              >
                <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold text-[24px]">支払いへ</p>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}