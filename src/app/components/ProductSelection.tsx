import { useState, useEffect } from 'react';
import svgPaths from "../../imports/svg-mtr5vpx24f";
import svgPathsMenu from "../../imports/svg-jhl4te2xa8";
import imgRectangle19 from "figma:asset/8cf4a17d89ffeec80f2bdc6307a703c91f9ec036.png";
import imgRectangle20 from "figma:asset/b99a4199dc0a1a401787da575e8d9061e07f22b2.png";
import imgRectangle21 from "figma:asset/77086af1677673ae518ab1878556b8ab1daa834b.png";
import imgRectangle22 from "figma:asset/d5a3f337cdf489206801a79ed663941d54f8d020.png";
import imgRectangle23 from "figma:asset/5dac66e853ccd896ab876214c5addf08113bbc17.png";
import imgRectangle24 from "figma:asset/04429e25c919ade52431be057b7c21a12b933359.png";
import imgRectangle25 from "figma:asset/82781c90e8588ac9d47d0329c15c0a7b482c6c7c.png";
import imgRectangle26 from "figma:asset/29c9ff81f8457dcfc7af9c8dd8c4a8742a381fa9.png";
import imgRectangle27 from "figma:asset/af60025ccfaf20a9c843b9e9535c7329e6ec5978.png";
import imgRectangle28 from "figma:asset/9251de7eb7bccf32a53e6b65d454209b37500754.png";
import imgRectangle29 from "figma:asset/3d8b2b9c34dfa87731ee6dab6ee968fb6f3ca532.png";
import imgImage18 from "figma:asset/251f4e7f52a5b97b2523baaffab612b891f2a3a7.png";
import CartSidebar from './CartSidebar';
import type { CategoryPattern, Language } from '../../types/categoryPattern';
import { loadPattern, getDefaultPattern, getAvailablePatterns, getPatternDisplayNames } from '../../utils/patternLoader';

// Map category codes to image assets
const categoryImageMap: Record<string, string> = {
  'CAT001': imgRectangle21, // 丼もの (Donburi)
  'CAT002': imgRectangle22, // おにぎり (Onigiri)
  'CAT003': imgRectangle23, // 定食 (Set Meal)
  'CAT004': imgRectangle20, // 弁当 (Bento)
  'CAT005': imgRectangle24, // 麺種 (Noodles)
  'CAT006': imgRectangle25, // カレー (Curry) - using frozen food image as placeholder
  'CAT007': imgRectangle26, // サラダ (Salad) - using seasonal image as placeholder
  'CAT008': imgRectangle27, // ドリンク (Drinks) - using dessert image as placeholder
  'CAT009': imgRectangle27, // デザート (Dessert)
  'CAT010': imgRectangle26, // 期間限定 (Limited) - using seasonal image as placeholder
};

interface ProductSelectionProps {
  orderType: 'dine-in' | 'takeout';
  onBack: () => void;
  onAddToCart: (item: any) => void;
  cartItemCount: number;
  onViewCart: () => void;
  cartItems: any[];
  onUpdateQuantity: (itemId: string, newQuantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  onConfirmOrder: () => void;
  patternFileName?: string; // Optional: specify which pattern to load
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
  { id: 'bento', name: '弁当', image: imgRectangle20, icon: Package },
  { id: 'onigiri', name: 'おにぎり', image: imgRectangle22, icon: Onigiri },
  { id: 'teishoku', name: '定食', image: imgRectangle23, icon: FastFoodCombo },
  { id: 'donmono', name: '丼もの', image: imgRectangle21, icon: RiceBowl },
  { id: 'menshu', name: '麵種', image: imgRectangle24, icon: Noodle },
  { id: 'frozen', name: '冷凍食品', image: imgRectangle25, icon: FrozenFood },
  { id: 'seasonal', name: '季節限定メニュー', image: imgRectangle26, icon: Seasonal },
  { id: 'dessert', name: 'デザート', image: imgRectangle27, icon: Dessert },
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

export default function ProductSelection({ 
  orderType, 
  onBack, 
  cartItemCount, 
  onViewCart,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onConfirmOrder,
  patternFileName
}: ProductSelectionProps) {
  const [pattern, setPattern] = useState<CategoryPattern | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedLanguage, setSelectedLanguage] = useState<Language>('jp');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [currentPatternFileName, setCurrentPatternFileName] = useState<string>(
    patternFileName || getDefaultPattern()
  );

  // Map language display names
  const languageDisplayNames: Record<Language, string> = {
    jp: 'Japanese',
    en: 'English',
    cn: '中文',
    kr: '한국어'
  };

  // Load pattern on mount or when pattern changes
  useEffect(() => {
    const loadPatternData = async () => {
      try {
        setLoading(true);
        const fileName = currentPatternFileName;
        const patternData = await loadPattern(fileName);
        setPattern(patternData);
        // Set default language from pattern
        if (patternData.screenHeader.defaultLanguage) {
          setSelectedLanguage(patternData.screenHeader.defaultLanguage);
        }
      } catch (error) {
        console.error('Failed to load pattern:', error);
        // Fallback to default pattern or show error
      } finally {
        setLoading(false);
      }
    };

    loadPatternData();
  }, [currentPatternFileName]);

  // Update current pattern when prop changes
  useEffect(() => {
    if (patternFileName && patternFileName !== currentPatternFileName) {
      setCurrentPatternFileName(patternFileName);
    }
  }, [patternFileName]);

  // Handle pattern selection change
  const handlePatternChange = (newPatternFileName: string) => {
    setCurrentPatternFileName(newPatternFileName);
  };

  // Get pattern display name
  const getPatternDisplayName = (fileName: string): string => {
    // Use mapping from utility first
    const displayNames = getPatternDisplayNames();
    if (displayNames[fileName]) {
      return displayNames[fileName];
    }
    
    // If pattern is loaded and matches current file, use pattern name
    if (pattern && currentPatternFileName === fileName && pattern.patternName) {
      return pattern.patternName;
    }
    
    // Fallback: extract from filename
    const match = fileName.match(/pattern_(\d+[A-Z])_(.+?)\.json/);
    if (match) {
      const [, id, description] = match;
      const readable = description
        .split('_')
        .map(word => {
          const lower = word.toLowerCase();
          if (lower === 'xl') return 'XL';
          if (lower === 'diagonal') return 'Diagonal';
          if (lower === 'parallel') return 'Parallel';
          if (lower === 'top') return 'Top';
          if (lower === 'right') return 'Right';
          if (lower === 'center') return 'Center';
          if (lower === 'all') return 'All';
          if (lower === 'large') return 'Large';
          return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
        })
        .join(' ');
      return `Pattern ${id}: ${readable}`;
    }
    return fileName.replace('.json', '').replace('pattern_', 'Pattern ');
  };

  // Get category name in current language
  const getCategoryName = (category: CategoryPattern['categories'][0]): string => {
    return category.categoryName[selectedLanguage] || category.categoryName.jp;
  };

  // Get category image - map categoryCode to actual image assets
  const getCategoryImage = (category: CategoryPattern['categories'][0]): string => {
    // Map category code to actual image asset
    const mappedImage = categoryImageMap[category.categoryCode];
    if (mappedImage) {
      return mappedImage;
    }
    // Fallback: try to use the image path from JSON (if it's a valid URL)
    const imagePath = category.categoryImage[selectedLanguage] || category.categoryImage.jp;
    // If it's a relative path starting with /images/, return as is for fetch
    // Otherwise return the mapped image or a placeholder
    return mappedImage || imagePath;
  };

  // Get screen title in current language
  const getScreenTitle = (): string => {
    if (!pattern) return '商品選択';
    return pattern.screenHeader.title[selectedLanguage] || pattern.screenHeader.title.jp;
  };

  // Handle category click
  const handleCategoryClick = (categoryCode: string) => {
    setSelectedCategory(categoryCode);
    onViewCart(); // Navigate to products screen
  };

  if (loading || !pattern) {
    return (
      <div className="bg-[#f6f6f6] overflow-clip relative rounded-[16px] size-full flex items-center justify-center">
        <p className="text-[24px] text-[#3a3a3a]">読み込み中...</p>
      </div>
    );
  }

  // Calculate grid cell size based on available space
  // Assuming we have a container with specific dimensions
  const gridGap = 24; // gap between items in pixels
  const containerPadding = 32;
  const availableWidth = `calc(100% - ${containerPadding * 2}px)`;
  const availableHeight = `calc(100vh - 128px - ${containerPadding * 2}px)`;

  return (
    <div className="bg-[#f6f6f6] overflow-clip relative rounded-[16px] size-full" data-name="商品選択">
      {/* Header */}
      <div className="absolute content-stretch flex items-center justify-between left-0 px-[32px] py-[16px] top-0 z-20" style={{ width: 'calc(100% - 478px)' }}>
        <div aria-hidden="true" className="absolute border-[#ccc] border-b border-solid inset-0 pointer-events-none" />
        
        <div className="content-stretch flex gap-[16px] items-center relative shrink-0">
          {pattern.screenHeader.showBackButton && (
            <button 
              onClick={onBack}
              className="bg-white content-stretch flex items-center justify-center px-[24px] py-[8px] relative rounded-[8px] shrink-0 size-[64px] cursor-pointer hover:bg-gray-50 transition-colors"
            >
              <div aria-hidden="true" className="absolute border-2 border-[#ccc] border-solid inset-0 pointer-events-none rounded-[8px]" />
              <ArrowLeft />
            </button>
          )}
          <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[32px] text-center">
            {getScreenTitle()}
          </p>
        </div>

        {/* Right side controls */}
        <div className="flex gap-[16px] items-center">
          {/* Pattern Selector */}
          <div className="content-stretch flex flex-col gap-[8px] h-[64px] items-start relative shrink-0 w-[280px]">
            <div className="bg-white h-[64px] relative rounded-[8px] shrink-0 w-full">
              <div aria-hidden="true" className="absolute border-2 border-[#ccc] border-solid inset-0 pointer-events-none rounded-[8px]" />
              <select
                value={currentPatternFileName}
                onChange={(e) => handlePatternChange(e.target.value)}
                className="w-full h-full px-[16px] py-[12px] bg-transparent border-none outline-none font-['Noto_Sans_JP:Medium',sans-serif] font-medium text-[#3a3a3a] text-[16px] cursor-pointer appearance-none"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='${svgPaths.p3c55300}' fill='%23222222'/%3E%3C/svg%3E")`,
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'right 16px center',
                  paddingRight: '48px'
                }}
              >
                {getAvailablePatterns().map((fileName) => (
                  <option key={fileName} value={fileName}>
                    {getPatternDisplayName(fileName)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Language Selector */}
          {pattern.screenHeader.showLanguageSelector && (
            <div className="content-stretch flex flex-col gap-[8px] h-[64px] items-start relative shrink-0 w-[239px]">
              <div className="bg-white h-[64px] relative rounded-[8px] shrink-0 w-full">
                <div aria-hidden="true" className="absolute border-2 border-[#ccc] border-solid inset-0 pointer-events-none rounded-[8px]" />
                <div className="flex flex-row items-center size-full">
                  <div className="content-stretch flex gap-[16px] items-center px-[16px] py-[12px] relative size-full">
                    <div className="pointer-events-none relative rounded-[4px] shrink-0 size-[42px]">
                      <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[4px] size-full" src={imgImage18} />
                      <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 rounded-[4px]" />
                    </div>
                    <p className="flex-[1_0_0] font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.7] min-h-px min-w-px relative text-[#3a3a3a] text-[18px] whitespace-pre-wrap">
                      {languageDisplayNames[selectedLanguage]}
                    </p>
                    <CaretDown />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Content - Dynamic Grid based on Pattern */}
      <div 
        className="absolute left-[32px] overflow-y-auto top-[128px] bottom-0 pb-[32px]" 
        style={{ width: 'calc(100% - 542px)' }}
      >
        <div 
          className="grid gap-[24px] w-full"
          style={{
            gridTemplateColumns: `repeat(${pattern.grid.columns}, 1fr)`,
            gridTemplateRows: `repeat(${pattern.grid.rows}, minmax(0, 1fr))`,
            height: '100%',
            minHeight: `${pattern.grid.rows * 200}px` // Minimum height based on rows
          }}
        >
          {pattern.categories
            .filter(cat => cat.displayStatus === 'ON')
            .sort((a, b) => a.order - b.order)
            .map((category) => {
              const categoryName = getCategoryName(category);
              const categoryImage = getCategoryImage(category);
              const isXL = category.buttonType === "カテゴリボタン特大";
              
              return (
                <button
                  key={category.categoryCode}
                  onClick={() => handleCategoryClick(category.categoryCode)}
                  className="relative rounded-[12px] overflow-hidden cursor-pointer hover:scale-[1.02] transition-transform"
                  style={{
                    gridColumn: `span ${category.gridSize.colSpan}`,
                    gridRow: `span ${category.gridSize.rowSpan}`,
                    backgroundColor: category.backgroundColor,
                    minHeight: isXL ? '400px' : '200px'
                  }}
                >
                  {/* Category Image */}
                  <img
                    alt={categoryName}
                    src={categoryImage}
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{
                      objectFit: category.imageDisplayMode === '全体' ? 'cover' : 'contain'
                    }}
                    onError={(e) => {
                      // Fallback to gradient if image fails to load
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const fallback = target.nextElementSibling as HTMLElement;
                      if (fallback) fallback.style.display = 'block';
                    }}
                  />
                  {/* Fallback gradient if image doesn't load */}
                  <div 
                    className="absolute inset-0 bg-gradient-to-br from-gray-200 to-gray-300 hidden"
                    style={{ display: 'none' }}
                  />
                  
                  {/* Category Name Overlay */}
                  <div 
                    className="absolute bg-[rgba(0,0,0,0.3)] content-stretch flex h-full items-end left-0 px-[24px] py-[16px] rounded-[12px] top-0 w-full"
                  >
                    <p 
                      className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold relative shrink-0 text-white"
                      style={{
                        fontSize: `${category.fontSize}px`,
                        color: category.fontColor,
                        lineHeight: isXL ? '1.2' : '1.5'
                      }}
                    >
                      {categoryName}
                    </p>
                  </div>
                </button>
              );
            })}
        </div>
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