import { useState } from 'react';
import svgPaths from "../../imports/svg-o7gzd19uyb";
import imgRectangle19 from "figma:asset/8cf4a17d89ffeec80f2bdc6307a703c91f9ec036.png";

interface ToppingModalProps {
  product: any;
  onClose: () => void;
  onAddToCart: (item: any) => void;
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

const toppings = [
  { id: '1', name: '餃子', price: 200 },
  { id: '2', name: '煮卵', price: 100 },
  { id: '3', name: 'のり', price: 50 },
  { id: '4', name: 'ほうれん草', price: 50 },
  { id: '5', name: '餃子', price: 200 },
  { id: '6', name: '煮卵', price: 100 },
  { id: '7', name: 'のり', price: 50 },
  { id: '8', name: 'ほうれん草', price: 50 },
  { id: '9', name: '餃子', price: 200 },
  { id: '10', name: '煮卵', price: 100 },
  { id: '11', name: 'のり', price: 50 },
  { id: '12', name: 'ほうれん草', price: 50 },
];

export default function ToppingModal({ product, onClose, onAddToCart }: ToppingModalProps) {
  const [selectedToppings, setSelectedToppings] = useState<string[]>(['3']); // Pre-select のり

  const toggleTopping = (toppingId: string) => {
    setSelectedToppings(prev => 
      prev.includes(toppingId)
        ? prev.filter(id => id !== toppingId)
        : [...prev, toppingId]
    );
  };

  const calculateTotal = () => {
    const toppingCost = selectedToppings.reduce((sum, id) => {
      const topping = toppings.find(t => t.id === id);
      return sum + (topping?.price || 0);
    }, 0);
    return product.price + toppingCost;
  };

  const handleAddToCart = () => {
    const selectedToppingDetails = selectedToppings.map(id => toppings.find(t => t.id === id));
    onAddToCart({
      ...product,
      toppings: selectedToppingDetails,
      totalPrice: calculateTotal(),
    });
    onClose();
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

            {/* Toppings */}
            <div className="flex-1 flex flex-col gap-[24px]">
              <div>
                <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold text-[#3a3a3a] text-[24px] mb-[16px]">ご一緒にいかがでしょうか？</p>
              </div>

              {/* Topping Grid */}
              <div className="grid grid-cols-4 gap-[12px]">
                {toppings.map((topping) => (
                  <button
                    key={topping.id}
                    onClick={() => toggleTopping(topping.id)}
                    className={`px-[16px] py-[16px] rounded-[8px] border-2 transition-all text-center ${
                      selectedToppings.includes(topping.id)
                        ? 'bg-[#e8ebff] border-[#4361ee]'
                        : 'bg-white border-[#ccc] hover:border-[#4361ee]'
                    }`}
                  >
                    <p className={`font-['Noto_Sans_JP:Medium',sans-serif] font-medium text-[16px] mb-[4px] ${
                      selectedToppings.includes(topping.id) ? 'text-[#4361ee]' : 'text-[#3a3a3a]'
                    }`}>
                      {topping.name}
                    </p>
                    <p className={`font-['Noto_Sans_JP:Regular',sans-serif] text-[14px] ${
                      selectedToppings.includes(topping.id) ? 'text-[#4361ee]' : 'text-[#6a7282]'
                    }`}>
                      {topping.price}円
                    </p>
                  </button>
                ))}
              </div>

              {/* Price */}
              <div className="text-right mt-[16px]">
                <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold text-[#4361ee] text-[36px]">¥ {calculateTotal()}円</p>
                <p className="font-['Noto_Sans_JP:Regular',sans-serif] text-[#6a7282] text-[16px]">(税込)</p>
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