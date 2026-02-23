import { useState, useEffect } from 'react';
import svgPaths from "../../imports/svg-1wbnjok1ml";
import svgPathsMenu from "../../imports/svg-jhl4te2xa8";
import imgRectangle19 from "figma:asset/8cf4a17d89ffeec80f2bdc6307a703c91f9ec036.png";
import imgImage18 from "figma:asset/251f4e7f52a5b97b2523baaffab612b891f2a3a7.png";
import CartSidebar from './CartSidebar';
import MenuPatternRenderer from './MenuPatternRenderer';

interface ProductGridProps {
  orderType: 'dine-in' | 'takeout';
  onBack: () => void;
  onProductClick: (product: any, category: string) => void;
  onViewCart: () => void;
  cartItemCount: number;
  cartItems: any[];
  onUpdateQuantity: (itemId: string, newQuantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  onConfirmOrder: () => void;
}

// Category Icons
function Package() {
  return (
    <div className="relative shrink-0 size-[30px]" data-name="package">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        <g id="package">
          <path clipRule="evenodd" d={svgPathsMenu.pf092c00} fill="currentColor" fillRule="evenodd" id="Vector" />
          <path d={svgPathsMenu.p25626400} fill="currentColor" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Onigiri() {
  return (
    <div className="overflow-clip relative shrink-0 size-[30px]" data-name="onigiri">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.9714 26.7552">
        <g id="Group">
          <path d={svgPathsMenu.p357ce00} fill="currentColor" id="Vector" />
          <path d={svgPathsMenu.p1a0814e0} fill="currentColor" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function FastFoodCombo() {
  return (
    <div className="overflow-clip relative shrink-0 size-[30px]" data-name="fast-food-combo">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.2494 26.2494">
        <g id="Group">
          <path d={svgPathsMenu.p188062f0} fill="currentColor" id="Vector" />
          <path d={svgPathsMenu.p2de89280} fill="currentColor" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function RiceBowl() {
  return (
    <div className="relative shrink-0 size-[30px]" data-name="rice-bowl">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        <g id="rice-bowl">
          <path d={svgPathsMenu.p327cf500} fill="currentColor" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Noodle() {
  return (
    <div className="relative shrink-0 size-[30px]" data-name="noodle">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        <g id="noodle">
          <path d={svgPathsMenu.p33f2b300} fill="currentColor" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function FrozenFood() {
  return (
    <div className="overflow-clip relative shrink-0 size-[30px]" data-name="frozen-food">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.5002 26.25">
        <g id="Group">
          <path d={svgPathsMenu.pc899e00} fill="currentColor" id="Vector" />
          <path d={svgPathsMenu.p1d6cb400} fill="currentColor" id="Vector_2" />
          <path d={svgPathsMenu.p15c92600} fill="currentColor" id="Vector_3" />
          <path d={svgPathsMenu.p1b233600} fill="currentColor" id="Vector_4" />
          <path d={svgPathsMenu.p156a4780} fill="currentColor" id="Vector_5" />
          <path d={svgPathsMenu.p2df62080} fill="currentColor" id="Vector_6" />
        </g>
      </svg>
    </div>
  );
}

function Seasonal() {
  return (
    <div className="relative shrink-0 size-[30px]" data-name="seasonal">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        <g clipPath="url(#clip0_2_502)" id="seasonal">
          <path d={svgPathsMenu.pa6c2080} fill="currentColor" id="Vector" />
          <path d={svgPathsMenu.p2a100f80} fill="currentColor" id="Vector_2" />
          <path d={svgPathsMenu.p24d14e00} fill="currentColor" id="Vector_3" />
        </g>
        <defs>
          <clipPath id="clip0_2_502">
            <rect fill="white" height="30" width="30" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Dessert() {
  return (
    <div className="relative shrink-0 size-[30px]" data-name="dessert">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        <g id="dessert">
          <path d={svgPathsMenu.p27b10b00} fill="currentColor" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

const categories = [
  { id: 'bento', name: '弁当', icon: Package },
  { id: 'onigiri', name: 'おにぎり', icon: Onigiri },
  { id: 'teishoku', name: '定食', icon: FastFoodCombo },
  { id: 'donmono', name: '丼もの', icon: RiceBowl },
  { id: 'menshu', name: '麵種', icon: Noodle },
  { id: 'frozen', name: '冷凍食品', icon: FrozenFood },
  { id: 'seasonal', name: '季節限定メニュー', icon: Seasonal },
  { id: 'dessert', name: 'デザート', icon: Dessert },
];

const mockProducts = [
  { id: '1', name: 'しょうが焼定食', price: 450, image: imgRectangle19 },
  { id: '2', name: 'しょうが焼定食', price: 450, image: imgRectangle19 },
  { id: '3', name: 'しょうが焼定食', price: 450, image: imgRectangle19 },
  { id: '4', name: 'しょうが焼定食', price: 450, image: imgRectangle19 },
  { id: '5', name: 'しょうが焼定食', price: 450, image: imgRectangle19 },
  { id: '6', name: 'しょうが焼定食', price: 450, image: imgRectangle19 },
  { id: '7', name: 'しょうが焼定食', price: 450, image: imgRectangle19 },
  { id: '8', name: 'しょうが焼定食', price: 450, image: imgRectangle19 },
];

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

export default function ProductGrid({ 
  orderType, 
  onBack, 
  onProductClick, 
  onViewCart, 
  cartItemCount,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onConfirmOrder
}: ProductGridProps) {
  const [selectedCategory, setSelectedCategory] = useState('bento');
  const [selectedLanguage, setSelectedLanguage] = useState('Japanese');
  const [patternData, setPatternData] = useState<any>(null);
  const [selectedPattern, setSelectedPattern] = useState<string>('pattern02_multi_emphasis.json');

  // Load pattern JSON
  useEffect(() => {
    const loadPattern = async () => {
      try {
        const response = await fetch(`/sample data/itemmenu_json/${selectedPattern}`);
        if (response.ok) {
          const data = await response.json();
          setPatternData(data);
        } else {
          console.error('Failed to load pattern:', response.statusText);
        }
      } catch (error) {
        console.error('Error loading pattern:', error);
      }
    };
    loadPattern();
  }, [selectedPattern]);

  const handleMenuClick = (menu: any, buttonType: string) => {
    if (menu.subMenus && menu.subMenus.length > 0) {
      // Nếu là multi button, click vào button cha không làm gì
      // Chỉ click vào submenu mới trigger action
      return;
    } else {
      // Button đơn
      const product = {
        id: menu.menuNumber || 'unknown',
        name: menu.menuName || '',
        price: menu.price || 0,
        image: imgRectangle19,
      };
      onProductClick(product, selectedCategory);
    }
  };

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

        {/* Right side with cart and language */}
        <div className="flex gap-[16px] items-center">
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
      </div>

      {/* Category Tabs */}
      <div className="absolute left-[32px] top-[128px] z-10" style={{ width: 'calc(100% - 542px)' }}>
        <div className="content-stretch flex gap-[12px] h-[64px] items-center overflow-x-auto">
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`content-stretch flex gap-[16px] h-full items-center justify-center px-[24px] py-[8px] relative rounded-[8px] shrink-0 cursor-pointer transition-colors ${
                    isActive 
                      ? 'bg-[#eaf1ff] text-[#4361ee]' 
                      : 'bg-[#e9e9e9] text-[#3a3a3a] hover:bg-[#d9d9d9]'
                }`}
              >
                {isActive && (
                  <div aria-hidden="true" className="absolute border-2 border-[#4361ee] border-solid inset-0 pointer-events-none rounded-[8px]" />
                )}
                <Icon />
                <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[20px] text-center">{category.name}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Products Grid */}
      <div className="absolute left-[32px] top-[216px] bottom-[32px] overflow-y-auto" style={{ width: 'calc(100% - 542px)' }}>
        <div className="flex justify-between items-center mb-[16px]">
          <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold text-[#3a3a3a] text-[24px]">{categories.find(c => c.id === selectedCategory)?.name}</p>
          <div className="flex gap-[16px] items-center">
            <select
              value={selectedPattern}
              onChange={(e) => setSelectedPattern(e.target.value)}
              className="px-[12px] py-[8px] rounded-[8px] border border-[#ccc] bg-white text-[14px] cursor-pointer"
            >
              <option value="pattern02_multi_emphasis.json">Pattern 02 - Multi Emphasis</option>
              <option value="pattern04_balanced.json">Pattern 04 - Balanced</option>
              <option value="pattern06_basic_5types.json">Pattern 06 - Basic 5 Types</option>
              <option value="pattern09_all_small.json">Pattern 09 - All Small (Dense)</option>
              <option value="pattern10_visual_max.json">Pattern 10 - Visual Max</option>
              <option value="pattern11_symmetric_multi.json">Pattern 11 - Symmetric Multi</option>
            </select>
            {patternData && (
              <p className="font-['Noto_Sans_JP:Regular',sans-serif] text-[#6a7282] text-[18px]">
                商品{patternData.summary?.totalMenus || 0}件
              </p>
            )}
          </div>
        </div>

        {patternData ? (
          <MenuPatternRenderer 
            patternData={patternData} 
            onMenuClick={handleMenuClick}
          />
        ) : (
          <div className="flex items-center justify-center h-[400px]">
            <p className="text-[#6a7282] text-[18px]">読み込み中...</p>
          </div>
        )}
      </div>

      {/* Cart Sidebar */}
      <CartSidebar
        cartItems={cartItems}
        onUpdateQuantity={onUpdateQuantity}
        onRemoveItem={onRemoveItem}
        onClearCart={onClearCart}
        onConfirmOrder={onConfirmOrder}
      />
    </div>
  );
}