import svgPaths from "../../imports/svg-xrg2c9m3yl";

interface CartItem {
  id: string;
  uniqueId?: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  size: string;
  taste: string;
}

interface CartSidebarProps {
  cartItems: CartItem[];
  onUpdateQuantity: (itemId: string, newQuantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  onConfirmOrder: () => void;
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

export default function CartSidebar({
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onConfirmOrder
}: CartSidebarProps) {
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = cartItems.length > 0 ? Math.floor(subtotal * 0.1) : 0;
  const discount = cartItems.length > 0 ? 100 : 0;
  const total = cartItems.length > 0 ? subtotal + tax - discount : 0;
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[24px] h-full items-start right-0 px-[24px] py-[32px] shadow-[0px_2px_12px_0px_rgba(24,24,24,0.1)] top-0 w-[478px] z-10">
      {/* Cart Header */}
      <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
        <div className="bg-[#e8ebff] content-stretch flex items-center justify-center px-[16px] py-[9px] relative rounded-[8px] shrink-0 w-[50px]">
          <ShoppingCart />
        </div>
        <p className="flex-[1_0_0] font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[1.5] min-h-px min-w-px relative text-[#3a3a3a] text-[28px] whitespace-pre-wrap">注文リスト</p>
      </div>

      {/* Main Content Area */}
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[32px] items-start min-h-px min-w-px relative w-full">
        {/* Cart Items */}
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-h-px min-w-px relative w-full overflow-y-auto">
          {cartItems.length === 0 ? (
            // Empty state - just empty space, no text
            <div className="w-full h-full" />
          ) : (
            cartItems.map((item, index) => (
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
            ))
          )}
        </div>

        {/* Cart Summary - Always visible */}
        <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
          {/* Total Box */}
          <div className="bg-[#f8f9f9] relative rounded-[16px] shrink-0 w-full">
            <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative w-full">
              {cartItems.length > 0 ? (
                <>
                  {/* Subtotal */}
                  <div className="content-stretch flex items-center justify-between leading-[1.5] relative shrink-0 text-[24px] w-full">
                    <p className="font-['Noto_Sans_JP:Regular',sans-serif] font-normal relative shrink-0 text-[#6a7282]">小計</p>
                    <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] not-italic relative shrink-0 text-[#3a3a3a]">{subtotal.toLocaleString()}円</p>
                  </div>

                  {/* Tax */}
                  <div className="content-stretch flex items-center justify-between leading-[1.5] relative shrink-0 text-[24px] w-full">
                    <p className="font-['Noto_Sans_JP:Regular',sans-serif] font-normal relative shrink-0 text-[#6a7282]">消費税(10%)</p>
                    <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] not-italic relative shrink-0 text-[#3a3a3a]">{tax}円</p>
                  </div>

                  {/* Discount */}
                  <div className="content-stretch flex items-center justify-between leading-[1.5] relative shrink-0 text-[24px] w-full">
                    <p className="font-['Noto_Sans_JP:Regular',sans-serif] font-normal relative shrink-0 text-[#6a7282]">割引</p>
                    <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] not-italic relative shrink-0 text-[#3a3a3a]">{discount}円</p>
                  </div>

                  {/* Dashed Divider */}
                  <div className="h-0 relative shrink-0 w-full">
                    <div className="absolute inset-[-1px_0]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 398 2">
                        <path d="M0 1H398" stroke="#CCCCCC" strokeDasharray="2 2" strokeWidth="2" />
                      </svg>
                    </div>
                  </div>

                  {/* Total */}
                  <div className="content-stretch flex font-['Noto_Sans_JP:SemiBold',sans-serif] items-center justify-between leading-[1.5] not-italic relative shrink-0 text-[#3a3a3a] text-[28px] w-full">
                    <p className="relative shrink-0">合計</p>
                    <p className="relative shrink-0">{total.toLocaleString()}円</p>
                  </div>
                </>
              ) : (
                /* Empty state - Only show Total with 0 */
                <div className="content-stretch flex font-['Noto_Sans_JP:SemiBold',sans-serif] items-center justify-between leading-[1.5] not-italic relative shrink-0 text-[#3a3a3a] text-[28px] w-full">
                  <p className="relative shrink-0">合計</p>
                  <p className="relative shrink-0">0円</p>
                </div>
              )}
            </div>
          </div>

          {/* Buttons */}
          <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full">
            <button 
              onClick={onClearCart}
              className="bg-white content-stretch flex items-center justify-center px-[24px] py-[8px] relative rounded-[8px] shrink-0 cursor-pointer hover:bg-gray-50 transition-colors h-[80px]"
            >
              <div aria-hidden="true" className="absolute border-2 border-[#ccc] border-solid inset-0 pointer-events-none rounded-[8px]" />
              <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[28px]">取消</p>
            </button>

            <button 
              onClick={cartItems.length > 0 ? onConfirmOrder : undefined}
              className={`flex-[1_0_0] h-[80px] min-h-px min-w-px relative rounded-[8px] ${
                cartItems.length === 0 ? 'bg-[#4361ee] opacity-65 cursor-not-allowed' : 'bg-[#4361ee] hover:bg-[#3651de] cursor-pointer transition-colors'
              }`}
            >
              <div className="flex flex-row items-center justify-center size-full">
                <div className="content-stretch flex gap-[16px] items-center justify-center px-[16px] py-[8px] relative size-full">
                  <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[28px] text-white">支払いへ</p>
                  <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[500px] shrink-0 size-[42px]">
                    <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#4361ee] text-[28px] text-center w-full whitespace-pre-wrap">{totalQuantity}</p>
                  </div>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}