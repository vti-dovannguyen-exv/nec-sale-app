import svgPaths from "../../imports/svg-x3nn4iwty5";
import imgStaff from "figma:asset/a3839e676d7b42c2dc13e7c771046b59db5cf2a9.png";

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

interface OrderConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (itemId: string, newQuantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onConfirm: () => void;
}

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

function TrashIcon({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="relative shrink-0 size-[30px] cursor-pointer hover:opacity-70">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        <g>
          <path d={svgPaths.p29444d80} stroke="#6A7282" strokeLinecap="round" strokeWidth="1.5" />
          <path d="M25.625 7.5H4.3749" stroke="#6A7282" strokeLinecap="round" strokeWidth="1.5" />
          <path d={svgPaths.p20865680} stroke="#6A7282" strokeLinecap="round" strokeWidth="1.5" />
          <path d="M11.875 13.75L12.5 20" stroke="#6A7282" strokeLinecap="round" strokeWidth="1.5" />
          <path d="M18.125 13.75L17.5 20" stroke="#6A7282" strokeLinecap="round" strokeWidth="1.5" />
        </g>
      </svg>
    </button>
  );
}

function MinusSquare({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="relative shrink-0 size-[40px] cursor-pointer hover:opacity-80">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g>
          <path d={svgPaths.p3a1d5200} fill="#4361EE" />
        </g>
      </svg>
    </button>
  );
}

function PlusSquare({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="relative shrink-0 size-[40px] cursor-pointer hover:opacity-80">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g>
          <path d={svgPaths.p2a94a980} fill="#4361EE" />
        </g>
      </svg>
    </button>
  );
}

export default function OrderConfirmModal({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onConfirm
}: OrderConfirmModalProps) {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = Math.floor(subtotal * 0.1);
  const discount = 100;
  const total = subtotal + tax - discount;
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-[16px] shadow-[0px_4px_24px_0px_rgba(0,0,0,0.15)] w-[1264px] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="relative w-full border-b border-[#ccc]">
          <div className="flex items-center justify-between px-[32px] py-[24px]">
            <p className="font-['Noto_Sans_JP:Bold',sans-serif] text-[32px] text-[#3a3a3a]">注文を確定</p>
            <CloseIcon onClick={onClose} />
          </div>
        </div>

        {/* Content Wrapper - Fixed Height */}
        <div className="flex flex-col gap-[48px] p-[32px]">
          {/* Main Content - Two Columns - Fixed Max Height */}
          <div className="flex gap-[32px] w-full max-h-[600px]">
            {/* Left Side - Items List - Fixed Height */}
            <div className="flex-1 flex flex-col gap-[16px] overflow-y-auto">
              {cartItems.map((item, index) => (
                <div key={item.uniqueId || item.id || index}>
                  <div className="flex gap-[16px] w-full">
                    {/* Image */}
                    <div className="relative rounded-[8px] shrink-0 size-[138px]">
                      <img 
                        alt={item.name} 
                        className="absolute inset-0 w-full h-full object-cover rounded-[8px]" 
                        src={item.image} 
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1 flex flex-col gap-[24px]">
                      {/* Name and Delete */}
                      <div className="flex flex-col gap-[8px]">
                        <div className="flex gap-[16px] items-center w-full">
                          <p className="flex-1 font-['Noto_Sans_JP:SemiBold',sans-serif] text-[24px] text-[#3a3a3a]">
                            {item.name}
                          </p>
                          <TrashIcon onClick={() => onRemoveItem(item.uniqueId || item.id)} />
                        </div>
                        
                        {/* Size and Taste */}
                        <div className="flex font-['Noto_Sans_JP:Regular',sans-serif] gap-[24px] text-[20px] text-[#6a7282]">
                          <p>サイズ: {item.size}</p>
                          <p>味の種類: {item.taste}</p>
                        </div>
                      </div>

                      {/* Price and Quantity */}
                      <div className="flex gap-[4px] items-center w-full">
                        <p className="flex-1 font-['Noto_Sans_JP:SemiBold',sans-serif] text-[24px] text-[#4361ee]">
                          ￥{item.price}
                        </p>
                        <div className="flex gap-[4px] items-center">
                          <MinusSquare onClick={() => onUpdateQuantity(item.uniqueId || item.id, item.quantity - 1)} />
                          <p className="font-['Noto_Sans_JP:Medium',sans-serif] text-[20px] text-[#3a3a3a] text-center w-[40px]">
                            {item.quantity}
                          </p>
                          <PlusSquare onClick={() => onUpdateQuantity(item.uniqueId || item.id, item.quantity + 1)} />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Divider */}
                  {index < cartItems.length - 1 && (
                    <div className="h-0 w-full my-[16px]">
                      <svg className="block w-full" height="1" preserveAspectRatio="none" viewBox="0 0 631 1">
                        <path d="M0 0.5H631" stroke="#E2E2E2" />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Right Side - Staff Image + Total */}
            <div className="w-[560px] flex flex-col gap-[32px] items-center justify-end h-full">
              {/* Staff Illustration */}
              <div className="bg-[#e8ebff] flex-1 w-full rounded-[8px] overflow-clip relative min-h-[400px]">
                <div className="absolute h-[308px] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[365px]">
                  <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <img 
                      src={imgStaff} 
                      alt="Staff" 
                      className="absolute h-[140.44%] left-[-8.76%] max-w-none top-[-20.22%] w-[118.43%]"
                    />
                  </div>
                </div>
              </div>

              {/* Total Section */}
              <div className="w-full shrink-0">
                <div className="bg-[#f8f9f9] rounded-[8px] w-full">
                  <div className="flex flex-col items-start p-[16px] w-full">
                    <div className="flex font-['Noto_Sans_JP:SemiBold',sans-serif] items-center justify-between text-[#3a3a3a] text-[28px] w-full">
                      <p>合計</p>
                      <p>{total.toLocaleString()}円</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Button - Full Width - Fixed */}
          <button 
            onClick={onConfirm}
            className="bg-[#4361ee] hover:bg-[#3651de] h-[80px] rounded-[8px] w-full cursor-pointer transition-colors flex items-center justify-center gap-[16px] shrink-0"
          >
            <p className="font-['Noto_Sans_JP:Bold',sans-serif] text-[28px] text-white">支払いへ</p>
            <div className="bg-white rounded-full size-[42px] flex items-center justify-center">
              <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] text-[28px] text-[#4361ee]">
                {totalQuantity}
              </p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}