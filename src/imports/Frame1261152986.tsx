import svgPaths from "./svg-ruqpb0aa51";
import imgRectangle19 from "figma:asset/8cf4a17d89ffeec80f2bdc6307a703c91f9ec036.png";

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

function Frame() {
  return (
    <div className="bg-[#e8ebff] content-stretch flex items-center justify-center px-[16px] py-[9px] relative rounded-[8px] shrink-0 w-[50px]">
      <ShoppingCart />
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
      <Frame />
      <p className="flex-[1_0_0] font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[1.5] min-h-px min-w-px relative text-[#3a3a3a] text-[28px] whitespace-pre-wrap">注文リスト</p>
    </div>
  );
}

function Frame35() {
  return (
    <div className="content-stretch flex font-['Noto_Sans_JP:Regular',sans-serif] font-normal gap-[24px] items-start relative shrink-0 text-[#6a7282] text-[18px] w-full">
      <p className="relative shrink-0">サイズ: 並盛</p>
      <p className="relative shrink-0">味の種類: 並盛</p>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start leading-[1.5] relative shrink-0 w-full">
      <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] not-italic relative shrink-0 text-[#3a3a3a] text-[20px] w-full whitespace-pre-wrap">しょうが焼定食</p>
      <Frame35 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative">
      <Frame5 />
    </div>
  );
}

function Frame14() {
  return (
    <div className="bg-white content-stretch flex gap-[16px] items-start relative rounded-[16px] shrink-0 w-full">
      <div className="relative rounded-[8px] shrink-0 size-[70px]">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
          <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
          <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
        </div>
      </div>
      <Frame1 />
    </div>
  );
}

function MinusSquare() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name="MinusSquare">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g id="MinusSquare">
          <path d={svgPaths.p3a1d5200} fill="var(--fill-0, #4361EE)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function PlusSquare() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name="PlusSquare">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g id="PlusSquare">
          <path d={svgPaths.p2a94a980} fill="var(--fill-0, #4361EE)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <MinusSquare />
      <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center w-[40px] whitespace-pre-wrap">1</p>
      <PlusSquare />
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Noto_Sans_JP:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#4361ee] text-[24px] whitespace-pre-wrap">￥450</p>
      <Frame13 />
    </div>
  );
}

function Frame30() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start opacity-0 relative shrink-0 w-full">
      <Frame14 />
      <Frame6 />
    </div>
  );
}

function Frame36() {
  return (
    <div className="content-stretch flex font-['Noto_Sans_JP:Regular',sans-serif] font-normal gap-[24px] items-start relative shrink-0 text-[#6a7282] text-[18px] w-full">
      <p className="relative shrink-0">サイズ: 並盛</p>
      <p className="relative shrink-0">味の種類: 並盛</p>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start leading-[1.5] relative shrink-0 w-full">
      <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] not-italic relative shrink-0 text-[#3a3a3a] text-[20px] w-full whitespace-pre-wrap">しょうが焼定食</p>
      <Frame36 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative">
      <Frame7 />
    </div>
  );
}

function Frame16() {
  return (
    <div className="bg-white content-stretch flex gap-[16px] items-start relative rounded-[16px] shrink-0 w-full">
      <div className="relative rounded-[8px] shrink-0 size-[70px]">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
          <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
          <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
        </div>
      </div>
      <Frame2 />
    </div>
  );
}

function MinusSquare1() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name="MinusSquare">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g id="MinusSquare">
          <path d={svgPaths.p3a1d5200} fill="var(--fill-0, #4361EE)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function PlusSquare1() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name="PlusSquare">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g id="PlusSquare">
          <path d={svgPaths.p2a94a980} fill="var(--fill-0, #4361EE)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <MinusSquare1 />
      <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center w-[40px] whitespace-pre-wrap">1</p>
      <PlusSquare1 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Noto_Sans_JP:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#4361ee] text-[24px] whitespace-pre-wrap">￥450</p>
      <Frame18 />
    </div>
  );
}

function Frame33() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start opacity-0 relative shrink-0 w-full">
      <Frame16 />
      <Frame8 />
    </div>
  );
}

function Frame37() {
  return (
    <div className="content-stretch flex font-['Noto_Sans_JP:Regular',sans-serif] font-normal gap-[24px] items-start relative shrink-0 text-[#6a7282] text-[18px] w-full">
      <p className="relative shrink-0">サイズ: 並盛</p>
      <p className="relative shrink-0">味の種類: 並盛</p>
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start leading-[1.5] relative shrink-0 w-full">
      <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] not-italic relative shrink-0 text-[#3a3a3a] text-[20px] w-full whitespace-pre-wrap">しょうが焼定食</p>
      <Frame37 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative">
      <Frame9 />
    </div>
  );
}

function Frame19() {
  return (
    <div className="bg-white content-stretch flex gap-[16px] items-start relative rounded-[16px] shrink-0 w-full">
      <div className="relative rounded-[8px] shrink-0 size-[70px]">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
          <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
          <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
        </div>
      </div>
      <Frame3 />
    </div>
  );
}

function MinusSquare2() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name="MinusSquare">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g id="MinusSquare">
          <path d={svgPaths.p3a1d5200} fill="var(--fill-0, #4361EE)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function PlusSquare2() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name="PlusSquare">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g id="PlusSquare">
          <path d={svgPaths.p2a94a980} fill="var(--fill-0, #4361EE)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame20() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <MinusSquare2 />
      <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center w-[40px] whitespace-pre-wrap">1</p>
      <PlusSquare2 />
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Noto_Sans_JP:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#4361ee] text-[24px] whitespace-pre-wrap">￥450</p>
      <Frame20 />
    </div>
  );
}

function Frame31() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start opacity-0 relative shrink-0 w-full">
      <Frame19 />
      <Frame10 />
    </div>
  );
}

function Frame38() {
  return (
    <div className="content-stretch flex font-['Noto_Sans_JP:Regular',sans-serif] font-normal gap-[24px] items-start relative shrink-0 text-[#6a7282] text-[18px] w-full">
      <p className="relative shrink-0">サイズ: 並盛</p>
      <p className="relative shrink-0">味の種類: 並盛</p>
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start leading-[1.5] relative shrink-0 w-full">
      <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] not-italic relative shrink-0 text-[#3a3a3a] text-[20px] w-full whitespace-pre-wrap">しょうが焼定食</p>
      <Frame38 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative">
      <Frame11 />
    </div>
  );
}

function Frame21() {
  return (
    <div className="bg-white content-stretch flex gap-[16px] items-start relative rounded-[16px] shrink-0 w-full">
      <div className="relative rounded-[8px] shrink-0 size-[70px]">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
          <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
          <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
        </div>
      </div>
      <Frame4 />
    </div>
  );
}

function MinusSquare3() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name="MinusSquare">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g id="MinusSquare">
          <path d={svgPaths.p3a1d5200} fill="var(--fill-0, #4361EE)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function PlusSquare3() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name="PlusSquare">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g id="PlusSquare">
          <path d={svgPaths.p2a94a980} fill="var(--fill-0, #4361EE)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame22() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <MinusSquare3 />
      <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center w-[40px] whitespace-pre-wrap">1</p>
      <PlusSquare3 />
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Noto_Sans_JP:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#4361ee] text-[24px] whitespace-pre-wrap">￥450</p>
      <Frame22 />
    </div>
  );
}

function Frame32() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start opacity-0 relative shrink-0 w-full">
      <Frame21 />
      <Frame12 />
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px min-w-px overflow-x-clip overflow-y-auto relative w-full">
      <Frame30 />
      <div className="h-0 relative shrink-0 w-full">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
          <path d="M0 0H430" id="Vector 2" opacity="0" stroke="var(--stroke-0, #E2E2E2)" />
        </svg>
      </div>
      <Frame33 />
      <div className="h-0 relative shrink-0 w-full">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
          <path d="M0 0H430" id="Vector 2" opacity="0" stroke="var(--stroke-0, #E2E2E2)" />
        </svg>
      </div>
      <Frame31 />
      <div className="h-0 relative shrink-0 w-full">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
          <path d="M0 0H430" id="Vector 2" opacity="0" stroke="var(--stroke-0, #E2E2E2)" />
        </svg>
      </div>
      <Frame32 />
    </div>
  );
}

function Frame25() {
  return (
    <div className="content-stretch flex font-['Noto_Sans_JP:SemiBold',sans-serif] items-center justify-between leading-[1.5] not-italic relative shrink-0 text-[#3a3a3a] text-[28px] w-full">
      <p className="relative shrink-0">合計</p>
      <p className="relative shrink-0">0円</p>
    </div>
  );
}

function Frame24() {
  return (
    <div className="bg-[#f8f9f9] relative rounded-[16px] shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start p-[16px] relative w-full">
        <Frame25 />
      </div>
    </div>
  );
}

function Frame26() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center px-[24px] py-[8px] relative rounded-[8px] self-stretch shrink-0">
      <div aria-hidden="true" className="absolute border-2 border-[#ccc] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[28px]">取消</p>
    </div>
  );
}

function Frame39() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[500px] shrink-0 size-[42px]">
      <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#4361ee] text-[28px] text-center w-full whitespace-pre-wrap">0</p>
    </div>
  );
}

function Frame27() {
  return (
    <div className="bg-[#4361ee] flex-[1_0_0] h-[80px] min-h-px min-w-px opacity-65 relative rounded-[8px]">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[16px] items-center justify-center px-[16px] py-[8px] relative size-full">
          <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[28px] text-white">支払いへ</p>
          <Frame39 />
        </div>
      </div>
    </div>
  );
}

function Frame28() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full">
      <Frame26 />
      <Frame27 />
    </div>
  );
}

function Frame23() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
      <Frame24 />
      <Frame28 />
    </div>
  );
}

function Frame34() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[32px] items-start min-h-px min-w-px relative w-full">
      <Frame17 />
      <Frame23 />
    </div>
  );
}

export default function Frame29() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[32px] items-start px-[24px] py-[32px] relative shadow-[0px_2px_12px_0px_rgba(24,24,24,0.1)] size-full">
      <Frame15 />
      <Frame34 />
    </div>
  );
}