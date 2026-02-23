import svgPaths from "../../imports/svg-hoyw1g6az2";
import imgRectangle19 from "figma:asset/8cf4a17d89ffeec80f2bdc6307a703c91f9ec036.png";
import { useState } from "react";

interface AddDishModalProps {
  product: any;
  onClose: () => void;
  onAddToCart: (item: any) => void;
}

interface SideDish {
  id: string;
  name: string;
  price: number;
}

const sideDishes: SideDish[] = [
  { id: 'dish1', name: '餃子', price: 100 },
  { id: 'dish2', name: '煮卵', price: 50 },
  { id: 'dish3', name: 'のり', price: 30 },
  { id: 'dish4', name: 'ほうれん草', price: 80 },
  { id: 'dish5', name: '唐揚げ', price: 150 },
  { id: 'dish6', name: 'コロッケ', price: 120 },
  { id: 'dish7', name: 'エビフライ', price: 180 },
  { id: 'dish8', name: 'メンチカツ', price: 140 },
  { id: 'dish9', name: '春巻き', price: 110 },
  { id: 'dish10', name: '焼売', price: 100 },
  { id: 'dish11', name: '漬物', price: 50 },
  { id: 'dish12', name: '味噌汁', price: 80 },
  { id: 'dish13', name: 'サラダ', price: 90 },
  { id: 'dish14', name: '枝豆', price: 70 },
  { id: 'dish15', name: 'キムチ', price: 60 },
  { id: 'dish16', name: 'もずく', price: 50 },
];

function CloseIcon({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="relative shrink-0 size-[32px] cursor-pointer hover:opacity-70">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g>
          <path d={svgPaths.p1f17a2e0} stroke="#4D4D4D" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </button>
  );
}

export default function AddDishModal({
  product,
  onClose,
  onAddToCart
}: AddDishModalProps) {
  const [selectedDishes, setSelectedDishes] = useState<string[]>([]);

  const toggleDish = (dishId: string) => {
    setSelectedDishes(prev => 
      prev.includes(dishId) 
        ? prev.filter(id => id !== dishId)
        : [...prev, dishId]
    );
  };

  const calculateTotal = () => {
    const selectedDishesPrice = selectedDishes.reduce((sum, dishId) => {
      const dish = sideDishes.find(d => d.id === dishId);
      return sum + (dish?.price || 0);
    }, 0);
    // Sử dụng basePrice từ bước 1 nếu có, nếu không thì dùng product.price
    const basePrice = product.basePrice || product.price;
    return basePrice + selectedDishesPrice;
  };

  const handleAddToCart = () => {
    const selectedDishDetails = selectedDishes.map(dishId => 
      sideDishes.find(d => d.id === dishId)
    ).filter(Boolean);

    onAddToCart({
      id: product.id,
      name: product.name,
      image: product.image,
      price: calculateTotal(),
      quantity: product.quantity || 1,
      size: product.size || '通常',
      taste: product.taste || '通常',
      sideDishes: selectedDishDetails
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-[16px] w-[1600px] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="relative w-full border-b border-[#ccc]">
          <div className="flex items-center justify-between px-[32px] py-[24px]">
            <p className="font-['Noto_Sans_JP:Bold',sans-serif] text-[32px] text-[#3a3a3a]">料理を追加</p>
            <CloseIcon onClick={onClose} />
          </div>
        </div>

        {/* Content */}
        <div className="flex gap-[32px] items-start p-[32px]">
          {/* Left Side - Product Image */}
          <div className="relative rounded-[8px] shrink-0 w-[600px] h-[600px]">
            <div className="absolute inset-0 rounded-[8px]">
              <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
              <img 
                alt={product.name} 
                className="absolute max-w-none object-cover rounded-[8px] size-full" 
                src={product.image || imgRectangle19} 
              />
            </div>
          </div>

          {/* Right Side - Side Dishes Selection */}
          <div className="flex-1 flex flex-col gap-[48px]">
            {/* Side Dishes Grid */}
            <div className="flex flex-col gap-[24px]">
              <p className="font-['Noto_Sans_JP:Bold',sans-serif] text-[#3a3a3a] text-[32px]">
                ご一緒に​いかがでしょうか？​
              </p>

              {/* Grid - 4 rows x 4 columns */}
              <div className="flex flex-col gap-[16px]">
                {[0, 1, 2, 3].map((rowIndex) => (
                  <div key={rowIndex} className="flex gap-[16px]">
                    {sideDishes.slice(rowIndex * 4, rowIndex * 4 + 4).map((dish) => {
                      const isSelected = selectedDishes.includes(dish.id);
                      return (
                        <button
                          key={dish.id}
                          onClick={() => toggleDish(dish.id)}
                          className={`flex-1 h-[76px] rounded-[8px] relative transition-colors ${
                            isSelected 
                              ? 'bg-[#eaf1ff]' 
                              : 'bg-white'
                          }`}
                        >
                          <div 
                            className={`absolute inset-0 pointer-events-none rounded-[8px] border-2 border-solid ${
                              isSelected 
                                ? 'border-[#4361ee]' 
                                : 'border-[#ccc]'
                            }`}
                          />
                          <div className="flex items-center justify-center size-full">
                            <div className="flex items-center justify-center px-[24px] py-[8px]">
                              <p className={`font-['Noto_Sans_JP:Medium',sans-serif] text-[20px] text-center ${
                                isSelected ? 'text-[#4361ee]' : 'text-[#3a3a3a]'
                              }`}>
                                {dish.name}
                                <br />
                                {dish.price}円
                              </p>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            {/* Price and Button */}
            <div className="flex flex-col gap-[24px]">
              {/* Total Price */}
              <div className="flex gap-[8px] items-center justify-end">
                <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] text-[#4361ee] text-[48px]">
                  ￥{calculateTotal()}円
                </p>
                <p className="font-['Noto_Sans_JP:Regular',sans-serif] text-[#6a7282] text-[32px]">
                  (税込)
                </p>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                className="bg-[#4361ee] hover:bg-[#3651de] h-[80px] rounded-[8px] w-full cursor-pointer transition-colors"
              >
                <div className="flex items-center justify-center size-full">
                  <p className="font-['Noto_Sans_JP:Bold',sans-serif] text-[28px] text-white">
                    支払いへ
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}