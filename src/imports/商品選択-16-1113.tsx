import svgPaths from "./svg-hoyw1g6az2";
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

function Frame1() {
  return (
    <div className="bg-[#e8ebff] content-stretch flex items-center justify-center px-[16px] py-[9px] relative rounded-[8px] shrink-0 w-[50px]">
      <ShoppingCart />
    </div>
  );
}

function Frame31() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
      <Frame1 />
      <p className="flex-[1_0_0] font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[1.5] min-h-px min-w-px relative text-[#3a3a3a] text-[28px] whitespace-pre-wrap">注文リスト</p>
    </div>
  );
}

function Frame95() {
  return (
    <div className="content-stretch flex font-['Noto_Sans_JP:Regular',sans-serif] font-normal gap-[24px] items-start relative shrink-0 text-[#6a7282] text-[18px] w-full">
      <p className="relative shrink-0">サイズ: 並盛</p>
      <p className="relative shrink-0">味の種類: 並盛</p>
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start leading-[1.5] relative shrink-0 w-full">
      <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] not-italic relative shrink-0 text-[#3a3a3a] text-[20px] w-full whitespace-pre-wrap">しょうが焼定食</p>
      <Frame95 />
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative">
      <Frame18 />
    </div>
  );
}

function Frame30() {
  return (
    <div className="bg-white content-stretch flex gap-[16px] items-start relative rounded-[16px] shrink-0 w-full">
      <div className="relative rounded-[8px] shrink-0 size-[70px]">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
          <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
          <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
        </div>
      </div>
      <Frame11 />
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

function Frame29() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <MinusSquare />
      <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center w-[40px] whitespace-pre-wrap">1</p>
      <PlusSquare />
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Noto_Sans_JP:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#4361ee] text-[24px] whitespace-pre-wrap">￥450</p>
      <Frame29 />
    </div>
  );
}

function Frame62() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start opacity-0 relative shrink-0 w-full">
      <Frame30 />
      <Frame19 />
    </div>
  );
}

function Frame96() {
  return (
    <div className="content-stretch flex font-['Noto_Sans_JP:Regular',sans-serif] font-normal gap-[24px] items-start relative shrink-0 text-[#6a7282] text-[18px] w-full">
      <p className="relative shrink-0">サイズ: 並盛</p>
      <p className="relative shrink-0">味の種類: 並盛</p>
    </div>
  );
}

function Frame20() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start leading-[1.5] relative shrink-0 w-full">
      <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] not-italic relative shrink-0 text-[#3a3a3a] text-[20px] w-full whitespace-pre-wrap">しょうが焼定食</p>
      <Frame96 />
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative">
      <Frame20 />
    </div>
  );
}

function Frame32() {
  return (
    <div className="bg-white content-stretch flex gap-[16px] items-start relative rounded-[16px] shrink-0 w-full">
      <div className="relative rounded-[8px] shrink-0 size-[70px]">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
          <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
          <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
        </div>
      </div>
      <Frame12 />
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

function Frame34() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <MinusSquare1 />
      <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center w-[40px] whitespace-pre-wrap">1</p>
      <PlusSquare1 />
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Noto_Sans_JP:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#4361ee] text-[24px] whitespace-pre-wrap">￥450</p>
      <Frame34 />
    </div>
  );
}

function Frame70() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start opacity-0 relative shrink-0 w-full">
      <Frame32 />
      <Frame21 />
    </div>
  );
}

function Frame97() {
  return (
    <div className="content-stretch flex font-['Noto_Sans_JP:Regular',sans-serif] font-normal gap-[24px] items-start relative shrink-0 text-[#6a7282] text-[18px] w-full">
      <p className="relative shrink-0">サイズ: 並盛</p>
      <p className="relative shrink-0">味の種類: 並盛</p>
    </div>
  );
}

function Frame22() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start leading-[1.5] relative shrink-0 w-full">
      <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] not-italic relative shrink-0 text-[#3a3a3a] text-[20px] w-full whitespace-pre-wrap">しょうが焼定食</p>
      <Frame97 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative">
      <Frame22 />
    </div>
  );
}

function Frame35() {
  return (
    <div className="bg-white content-stretch flex gap-[16px] items-start relative rounded-[16px] shrink-0 w-full">
      <div className="relative rounded-[8px] shrink-0 size-[70px]">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
          <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
          <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
        </div>
      </div>
      <Frame13 />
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

function Frame36() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <MinusSquare2 />
      <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center w-[40px] whitespace-pre-wrap">1</p>
      <PlusSquare2 />
    </div>
  );
}

function Frame23() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Noto_Sans_JP:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#4361ee] text-[24px] whitespace-pre-wrap">￥450</p>
      <Frame36 />
    </div>
  );
}

function Frame68() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start opacity-0 relative shrink-0 w-full">
      <Frame35 />
      <Frame23 />
    </div>
  );
}

function Frame98() {
  return (
    <div className="content-stretch flex font-['Noto_Sans_JP:Regular',sans-serif] font-normal gap-[24px] items-start relative shrink-0 text-[#6a7282] text-[18px] w-full">
      <p className="relative shrink-0">サイズ: 並盛</p>
      <p className="relative shrink-0">味の種類: 並盛</p>
    </div>
  );
}

function Frame24() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start leading-[1.5] relative shrink-0 w-full">
      <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] not-italic relative shrink-0 text-[#3a3a3a] text-[20px] w-full whitespace-pre-wrap">しょうが焼定食</p>
      <Frame98 />
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative">
      <Frame24 />
    </div>
  );
}

function Frame37() {
  return (
    <div className="bg-white content-stretch flex gap-[16px] items-start relative rounded-[16px] shrink-0 w-full">
      <div className="relative rounded-[8px] shrink-0 size-[70px]">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
          <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
          <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
        </div>
      </div>
      <Frame14 />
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

function Frame38() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <MinusSquare3 />
      <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center w-[40px] whitespace-pre-wrap">1</p>
      <PlusSquare3 />
    </div>
  );
}

function Frame25() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Noto_Sans_JP:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#4361ee] text-[24px] whitespace-pre-wrap">￥450</p>
      <Frame38 />
    </div>
  );
}

function Frame69() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start opacity-0 relative shrink-0 w-full">
      <Frame37 />
      <Frame25 />
    </div>
  );
}

function Frame33() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px min-w-px overflow-x-clip overflow-y-auto relative w-full">
      <Frame62 />
      <div className="h-0 relative shrink-0 w-full">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
          <path d="M0 0H430" id="Vector 2" opacity="0" stroke="var(--stroke-0, #E2E2E2)" />
        </svg>
      </div>
      <Frame70 />
      <div className="h-0 relative shrink-0 w-full">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
          <path d="M0 0H430" id="Vector 2" opacity="0" stroke="var(--stroke-0, #E2E2E2)" />
        </svg>
      </div>
      <Frame68 />
      <div className="h-0 relative shrink-0 w-full">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
          <path d="M0 0H430" id="Vector 2" opacity="0" stroke="var(--stroke-0, #E2E2E2)" />
        </svg>
      </div>
      <Frame69 />
    </div>
  );
}

function Frame41() {
  return (
    <div className="content-stretch flex font-['Noto_Sans_JP:SemiBold',sans-serif] items-center justify-between leading-[1.5] not-italic relative shrink-0 text-[#3a3a3a] text-[28px] w-full">
      <p className="relative shrink-0">合計</p>
      <p className="relative shrink-0">0円</p>
    </div>
  );
}

function Frame40() {
  return (
    <div className="bg-[#f8f9f9] relative rounded-[16px] shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start p-[16px] relative w-full">
        <Frame41 />
      </div>
    </div>
  );
}

function Frame43() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center px-[24px] py-[8px] relative rounded-[8px] self-stretch shrink-0">
      <div aria-hidden="true" className="absolute border-2 border-[#ccc] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[28px]">取消</p>
    </div>
  );
}

function Frame100() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[500px] shrink-0 size-[42px]">
      <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#4361ee] text-[28px] text-center w-full whitespace-pre-wrap">0</p>
    </div>
  );
}

function Frame44() {
  return (
    <div className="bg-[#4361ee] flex-[1_0_0] h-[80px] min-h-px min-w-px opacity-65 relative rounded-[8px]">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[16px] items-center justify-center px-[16px] py-[8px] relative size-full">
          <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[28px] text-white">支払いへ</p>
          <Frame100 />
        </div>
      </div>
    </div>
  );
}

function Frame51() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full">
      <Frame43 />
      <Frame44 />
    </div>
  );
}

function Frame39() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
      <Frame40 />
      <Frame51 />
    </div>
  );
}

function Frame80() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[32px] items-start min-h-px min-w-px relative w-full">
      <Frame33 />
      <Frame39 />
    </div>
  );
}

function Frame61() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[32px] h-[1080px] items-start left-[calc(75%+2px)] px-[24px] py-[32px] shadow-[0px_2px_12px_0px_rgba(24,24,24,0.1)] top-0 w-[478px]">
      <Frame31 />
      <Frame80 />
    </div>
  );
}

function Package() {
  return (
    <div className="relative shrink-0 size-[30px]" data-name="package">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        <g id="package">
          <path clipRule="evenodd" d={svgPaths.pf092c00} fill="var(--fill-0, #4361EE)" fillRule="evenodd" id="Vector" />
          <path d={svgPaths.p25626400} fill="var(--fill-0, #4361EE)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Frame15() {
  return (
    <div className="bg-[#eaf1ff] content-stretch flex gap-[16px] h-full items-center justify-center px-[24px] py-[8px] relative rounded-[8px] shrink-0">
      <div aria-hidden="true" className="absolute border-2 border-[#4361ee] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Package />
      <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#4361ee] text-[20px] text-center">弁当</p>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute inset-[7.69%_3.1%_3.12%_3.66%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.9714 26.7552">
        <g id="Group">
          <path d={svgPaths.p357ce00} fill="var(--fill-0, #3A3A3A)" id="Vector" />
          <path d={svgPaths.p1a0814e0} fill="var(--fill-0, #3A3A3A)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Onigiri() {
  return (
    <div className="overflow-clip relative shrink-0 size-[30px]" data-name="onigiri">
      <Group />
    </div>
  );
}

function Frame2() {
  return (
    <div className="bg-[#e9e9e9] content-stretch flex gap-[16px] h-full items-center justify-center px-[24px] py-[8px] relative rounded-[8px] shrink-0">
      <Onigiri />
      <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center">おにぎり</p>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute inset-[6.25%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26.2494 26.2494">
        <g id="Group">
          <path d={svgPaths.p188062f0} fill="var(--fill-0, #3A3A3A)" id="Vector" />
          <path d={svgPaths.p2de89280} fill="var(--fill-0, #3A3A3A)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Outline() {
  return (
    <div className="absolute contents inset-[6.25%]" data-name="OUTLINE">
      <Group2 />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents inset-[6.25%]" data-name="Group">
      <Outline />
    </div>
  );
}

function FastFoodCombo() {
  return (
    <div className="overflow-clip relative shrink-0 size-[30px]" data-name="fast-food-combo">
      <Group1 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="bg-[#e9e9e9] content-stretch flex gap-[16px] h-full items-center justify-center px-[24px] py-[8px] relative rounded-[8px] shrink-0">
      <FastFoodCombo />
      <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center">定食</p>
    </div>
  );
}

function RiceBowl() {
  return (
    <div className="relative shrink-0 size-[30px]" data-name="rice-bowl">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        <g id="rice-bowl">
          <path d={svgPaths.p327cf500} fill="var(--fill-0, #3A3A3A)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame4() {
  return (
    <div className="bg-[#e9e9e9] content-stretch flex gap-[16px] h-full items-center justify-center px-[24px] py-[8px] relative rounded-[8px] shrink-0">
      <RiceBowl />
      <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center">丼もの</p>
    </div>
  );
}

function Noodle() {
  return (
    <div className="relative shrink-0 size-[30px]" data-name="noodle">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        <g id="noodle">
          <path d={svgPaths.p33f2b300} fill="var(--fill-0, #3A3A3A)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame5() {
  return (
    <div className="bg-[#e9e9e9] content-stretch flex gap-[16px] h-full items-center justify-center px-[24px] py-[8px] relative rounded-[8px] shrink-0">
      <Noodle />
      <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center">麵種</p>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute inset-[6.25%_12.5%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.5002 26.25">
        <g id="Group">
          <path d={svgPaths.pc899e00} fill="var(--fill-0, #3A3A3A)" id="Vector" />
          <path d={svgPaths.p1d6cb400} fill="var(--fill-0, #3A3A3A)" id="Vector_2" />
          <path d={svgPaths.p15c92600} fill="var(--fill-0, #3A3A3A)" id="Vector_3" />
          <path d={svgPaths.p1b233600} fill="var(--fill-0, #3A3A3A)" id="Vector_4" />
          <path d={svgPaths.p156a4780} fill="var(--fill-0, #3A3A3A)" id="Vector_5" />
          <path d={svgPaths.p2df62080} fill="var(--fill-0, #3A3A3A)" id="Vector_6" />
        </g>
      </svg>
    </div>
  );
}

function FrozenFood() {
  return (
    <div className="overflow-clip relative shrink-0 size-[30px]" data-name="frozen-food">
      <Group3 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="bg-[#e9e9e9] content-stretch flex gap-[8px] h-full items-center justify-center px-[24px] py-[8px] relative rounded-[8px] shrink-0">
      <FrozenFood />
      <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center">冷凍食品</p>
    </div>
  );
}

function Seasonal() {
  return (
    <div className="relative shrink-0 size-[30px]" data-name="seasonal">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        <g clipPath="url(#clip0_2_502)" id="seasonal">
          <path d={svgPaths.pa6c2080} fill="var(--fill-0, black)" id="Vector" />
          <path d={svgPaths.p2a100f80} fill="var(--fill-0, black)" id="Vector_2" />
          <path d={svgPaths.p24d14e00} fill="var(--fill-0, black)" id="Vector_3" />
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

function Frame7() {
  return (
    <div className="bg-[#e9e9e9] content-stretch flex gap-[16px] h-full items-center justify-center px-[24px] py-[8px] relative rounded-[8px] shrink-0">
      <Seasonal />
      <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center">季節限定メニュー</p>
    </div>
  );
}

function Dessert() {
  return (
    <div className="relative shrink-0 size-[30px]" data-name="dessert">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        <g id="dessert">
          <path d={svgPaths.p27b10b00} fill="var(--fill-0, #3A3A3A)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame8() {
  return (
    <div className="bg-[#e9e9e9] content-stretch flex gap-[16px] h-full items-center justify-center px-[24px] py-[8px] relative rounded-[8px] shrink-0">
      <Dessert />
      <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center">デザート</p>
    </div>
  );
}

function FrenchFries() {
  return (
    <div className="relative shrink-0 size-[30px]" data-name="french-fries">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        <g id="french-fries">
          <path d={svgPaths.p25decb00} fill="var(--fill-0, #3A3A3A)" id="Vector" />
          <path d={svgPaths.p2a00d730} fill="var(--fill-0, #3A3A3A)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Frame9() {
  return (
    <div className="bg-[#e9e9e9] content-stretch flex gap-[16px] h-full items-center justify-center px-[24px] py-[8px] relative rounded-[8px] shrink-0">
      <FrenchFries />
      <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center">スナック</p>
    </div>
  );
}

function OrangeJuice() {
  return (
    <div className="relative shrink-0 size-[30px]" data-name="orange-juice">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        <g id="orange-juice">
          <path d={svgPaths.p22901600} fill="var(--fill-0, #3A3A3A)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame10() {
  return (
    <div className="bg-[#e9e9e9] content-stretch flex gap-[8px] h-full items-center justify-center px-[24px] py-[8px] relative rounded-[8px] shrink-0">
      <OrangeJuice />
      <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center">飲み物</p>
    </div>
  );
}

function Frame58() {
  return (
    <div className="content-stretch flex gap-[12px] h-[64px] items-center relative shrink-0 w-[1386px]">
      <Frame15 />
      <Frame2 />
      <Frame3 />
      <Frame4 />
      <Frame5 />
      <Frame6 />
      <Frame7 />
      <Frame8 />
      <Frame9 />
      <Frame10 />
    </div>
  );
}

function Frame57() {
  return (
    <div className="content-stretch flex gap-[24px] items-center leading-[1.5] relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Noto_Sans_JP:SemiBold',sans-serif] min-h-px min-w-px not-italic relative text-[#3a3a3a] text-[28px] whitespace-pre-wrap">弁当</p>
      <p className="font-['Noto_Sans_JP:Regular',sans-serif] font-normal relative shrink-0 text-[#6a7282] text-[24px] text-center">商品50件</p>
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex flex-col font-['Noto_Sans_JP:SemiBold',sans-serif] gap-[12px] items-start leading-[1.5] not-italic relative shrink-0 w-full whitespace-pre-wrap">
      <p className="relative shrink-0 text-[#3a3a3a] text-[24px] w-full">しょうが焼定食</p>
      <p className="relative shrink-0 text-[#4361ee] text-[28px] text-right w-full">￥450</p>
    </div>
  );
}

function Frame46() {
  return (
    <div className="bg-white flex-[1_0_0] h-[338px] min-h-px min-w-px relative rounded-[12px] shadow-[0px_2px_12px_0px_rgba(24,24,24,0.1)]">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative size-full">
        <div className="h-[200px] relative rounded-[8px] shrink-0 w-full">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
            <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
            <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
          </div>
        </div>
        <Frame17 />
      </div>
    </div>
  );
}

function Frame27() {
  return (
    <div className="content-stretch flex flex-col font-['Noto_Sans_JP:SemiBold',sans-serif] gap-[12px] items-start leading-[1.5] not-italic relative shrink-0 w-full whitespace-pre-wrap">
      <p className="relative shrink-0 text-[#3a3a3a] text-[24px] w-full">しょうが焼定食</p>
      <p className="relative shrink-0 text-[#4361ee] text-[28px] text-right w-full">￥450</p>
    </div>
  );
}

function Frame47() {
  return (
    <div className="bg-white flex-[1_0_0] h-[338px] min-h-px min-w-px relative rounded-[12px] shadow-[0px_2px_12px_0px_rgba(24,24,24,0.1)]">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative size-full">
        <div className="h-[200px] relative rounded-[8px] shrink-0 w-full">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
            <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
            <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
          </div>
        </div>
        <Frame27 />
      </div>
    </div>
  );
}

function Frame28() {
  return (
    <div className="content-stretch flex flex-col font-['Noto_Sans_JP:SemiBold',sans-serif] gap-[12px] items-start leading-[1.5] not-italic relative shrink-0 w-full whitespace-pre-wrap">
      <p className="relative shrink-0 text-[#3a3a3a] text-[24px] w-full">しょうが焼定食</p>
      <p className="relative shrink-0 text-[#4361ee] text-[28px] text-right w-full">￥450</p>
    </div>
  );
}

function Frame48() {
  return (
    <div className="bg-[#eaf1ff] flex-[1_0_0] h-[338px] min-h-px min-w-px relative rounded-[12px]">
      <div aria-hidden="true" className="absolute border-2 border-[#4361ee] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_2px_12px_0px_rgba(24,24,24,0.1)]" />
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative size-full">
        <div className="h-[200px] relative rounded-[8px] shrink-0 w-full">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
            <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
            <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
          </div>
        </div>
        <Frame28 />
      </div>
    </div>
  );
}

function Frame50() {
  return (
    <div className="content-stretch flex flex-col font-['Noto_Sans_JP:SemiBold',sans-serif] gap-[12px] items-start leading-[1.5] not-italic relative shrink-0 w-full whitespace-pre-wrap">
      <p className="relative shrink-0 text-[#3a3a3a] text-[24px] w-full">しょうが焼定食</p>
      <p className="relative shrink-0 text-[#4361ee] text-[28px] text-right w-full">￥450</p>
    </div>
  );
}

function Frame49() {
  return (
    <div className="bg-white flex-[1_0_0] h-[338px] min-h-px min-w-px relative rounded-[12px] shadow-[0px_2px_12px_0px_rgba(24,24,24,0.1)]">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative size-full">
        <div className="h-[200px] relative rounded-[8px] shrink-0 w-full">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
            <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
            <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
          </div>
        </div>
        <Frame50 />
      </div>
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex gap-[21px] items-center relative shrink-0 w-full">
      <Frame46 />
      <Frame47 />
      <Frame48 />
      <Frame49 />
    </div>
  );
}

function Frame54() {
  return (
    <div className="content-stretch flex flex-col font-['Noto_Sans_JP:SemiBold',sans-serif] gap-[12px] items-start leading-[1.5] not-italic relative shrink-0 w-full whitespace-pre-wrap">
      <p className="relative shrink-0 text-[#3a3a3a] text-[24px] w-full">しょうが焼定食</p>
      <p className="relative shrink-0 text-[#4361ee] text-[28px] text-right w-full">￥450</p>
    </div>
  );
}

function Frame53() {
  return (
    <div className="bg-white flex-[1_0_0] h-[338px] min-h-px min-w-px relative rounded-[12px] shadow-[0px_2px_12px_0px_rgba(24,24,24,0.1)]">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative size-full">
        <div className="h-[200px] relative rounded-[8px] shrink-0 w-full">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
            <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
            <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
          </div>
        </div>
        <Frame54 />
      </div>
    </div>
  );
}

function Frame59() {
  return (
    <div className="content-stretch flex flex-col font-['Noto_Sans_JP:SemiBold',sans-serif] gap-[12px] items-start leading-[1.5] not-italic relative shrink-0 w-full whitespace-pre-wrap">
      <p className="relative shrink-0 text-[#3a3a3a] text-[24px] w-full">しょうが焼定食</p>
      <p className="relative shrink-0 text-[#4361ee] text-[28px] text-right w-full">￥450</p>
    </div>
  );
}

function Frame55() {
  return (
    <div className="bg-white flex-[1_0_0] h-[338px] min-h-px min-w-px relative rounded-[12px] shadow-[0px_2px_12px_0px_rgba(24,24,24,0.1)]">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative size-full">
        <div className="h-[200px] relative rounded-[8px] shrink-0 w-full">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
            <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
            <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
          </div>
        </div>
        <Frame59 />
      </div>
    </div>
  );
}

function Frame63() {
  return (
    <div className="content-stretch flex flex-col font-['Noto_Sans_JP:SemiBold',sans-serif] gap-[12px] items-start leading-[1.5] not-italic relative shrink-0 w-full whitespace-pre-wrap">
      <p className="relative shrink-0 text-[#3a3a3a] text-[24px] w-full">しょうが焼定食</p>
      <p className="relative shrink-0 text-[#4361ee] text-[28px] text-right w-full">￥450</p>
    </div>
  );
}

function Frame60() {
  return (
    <div className="bg-white flex-[1_0_0] h-[338px] min-h-px min-w-px relative rounded-[12px] shadow-[0px_2px_12px_0px_rgba(24,24,24,0.1)]">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative size-full">
        <div className="h-[200px] relative rounded-[8px] shrink-0 w-full">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
            <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
            <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
          </div>
        </div>
        <Frame63 />
      </div>
    </div>
  );
}

function Frame65() {
  return (
    <div className="content-stretch flex flex-col font-['Noto_Sans_JP:SemiBold',sans-serif] gap-[12px] items-start leading-[1.5] not-italic relative shrink-0 w-full whitespace-pre-wrap">
      <p className="relative shrink-0 text-[#3a3a3a] text-[24px] w-full">しょうが焼定食</p>
      <p className="relative shrink-0 text-[#4361ee] text-[28px] text-right w-full">￥450</p>
    </div>
  );
}

function Frame64() {
  return (
    <div className="bg-white flex-[1_0_0] h-[338px] min-h-px min-w-px relative rounded-[12px] shadow-[0px_2px_12px_0px_rgba(24,24,24,0.1)]">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative size-full">
        <div className="h-[200px] relative rounded-[8px] shrink-0 w-full">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
            <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
            <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
          </div>
        </div>
        <Frame65 />
      </div>
    </div>
  );
}

function Frame52() {
  return (
    <div className="content-stretch flex gap-[21px] items-center relative shrink-0 w-full">
      <Frame53 />
      <Frame55 />
      <Frame60 />
      <Frame64 />
    </div>
  );
}

function Frame71() {
  return (
    <div className="content-stretch flex flex-col font-['Noto_Sans_JP:SemiBold',sans-serif] gap-[12px] items-start leading-[1.5] not-italic relative shrink-0 w-full whitespace-pre-wrap">
      <p className="relative shrink-0 text-[#3a3a3a] text-[24px] w-full">しょうが焼定食</p>
      <p className="relative shrink-0 text-[#4361ee] text-[28px] text-right w-full">￥450</p>
    </div>
  );
}

function Frame67() {
  return (
    <div className="bg-white flex-[1_0_0] h-[338px] min-h-px min-w-px relative rounded-[12px] shadow-[0px_2px_12px_0px_rgba(24,24,24,0.1)]">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative size-full">
        <div className="h-[200px] relative rounded-[8px] shrink-0 w-full">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
            <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
            <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
          </div>
        </div>
        <Frame71 />
      </div>
    </div>
  );
}

function Frame73() {
  return (
    <div className="content-stretch flex flex-col font-['Noto_Sans_JP:SemiBold',sans-serif] gap-[12px] items-start leading-[1.5] not-italic relative shrink-0 w-full whitespace-pre-wrap">
      <p className="relative shrink-0 text-[#3a3a3a] text-[24px] w-full">しょうが焼定食</p>
      <p className="relative shrink-0 text-[#4361ee] text-[28px] text-right w-full">￥450</p>
    </div>
  );
}

function Frame72() {
  return (
    <div className="bg-white flex-[1_0_0] h-[338px] min-h-px min-w-px relative rounded-[12px] shadow-[0px_2px_12px_0px_rgba(24,24,24,0.1)]">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative size-full">
        <div className="h-[200px] relative rounded-[8px] shrink-0 w-full">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
            <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
            <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
          </div>
        </div>
        <Frame73 />
      </div>
    </div>
  );
}

function Frame75() {
  return (
    <div className="content-stretch flex flex-col font-['Noto_Sans_JP:SemiBold',sans-serif] gap-[12px] items-start leading-[1.5] not-italic relative shrink-0 w-full whitespace-pre-wrap">
      <p className="relative shrink-0 text-[#3a3a3a] text-[24px] w-full">しょうが焼定食</p>
      <p className="relative shrink-0 text-[#4361ee] text-[28px] text-right w-full">￥450</p>
    </div>
  );
}

function Frame74() {
  return (
    <div className="bg-white flex-[1_0_0] h-[338px] min-h-px min-w-px relative rounded-[12px] shadow-[0px_2px_12px_0px_rgba(24,24,24,0.1)]">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative size-full">
        <div className="h-[200px] relative rounded-[8px] shrink-0 w-full">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
            <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
            <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
          </div>
        </div>
        <Frame75 />
      </div>
    </div>
  );
}

function Frame77() {
  return (
    <div className="content-stretch flex flex-col font-['Noto_Sans_JP:SemiBold',sans-serif] gap-[12px] items-start leading-[1.5] not-italic relative shrink-0 w-full whitespace-pre-wrap">
      <p className="relative shrink-0 text-[#3a3a3a] text-[24px] w-full">しょうが焼定食</p>
      <p className="relative shrink-0 text-[#4361ee] text-[28px] text-right w-full">￥450</p>
    </div>
  );
}

function Frame76() {
  return (
    <div className="bg-white flex-[1_0_0] h-[338px] min-h-px min-w-px relative rounded-[12px] shadow-[0px_2px_12px_0px_rgba(24,24,24,0.1)]">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative size-full">
        <div className="h-[200px] relative rounded-[8px] shrink-0 w-full">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
            <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
            <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
          </div>
        </div>
        <Frame77 />
      </div>
    </div>
  );
}

function Frame66() {
  return (
    <div className="content-stretch flex gap-[21px] items-center relative shrink-0 w-full">
      <Frame67 />
      <Frame72 />
      <Frame74 />
      <Frame76 />
    </div>
  );
}

function Frame26() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[808px] items-start relative shrink-0 w-full">
      <Frame16 />
      <Frame52 />
      <Frame66 />
    </div>
  );
}

function Frame45() {
  return (
    <div className="content-stretch flex flex-col h-[1094px] items-start overflow-clip relative shrink-0 w-full">
      <Frame26 />
    </div>
  );
}

function Frame56() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame57 />
      <Frame45 />
    </div>
  );
}

function Frame42() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[24px] items-start left-[32px] overflow-clip top-[128px] w-[1386px]">
      <Frame58 />
      <Frame56 />
    </div>
  );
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

function Frame79() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center px-[24px] py-[8px] relative rounded-[8px] shrink-0 size-[64px]">
      <div aria-hidden="true" className="absolute border-2 border-[#ccc] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <ArrowLeft />
    </div>
  );
}

function Frame78() {
  return (
    <div className="absolute content-stretch flex gap-[16px] items-center left-0 px-[32px] py-[16px] top-0 w-[1442px]">
      <div aria-hidden="true" className="absolute border-[#ccc] border-b border-solid inset-0 pointer-events-none" />
      <Frame79 />
      <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[32px] text-center">商品選択</p>
    </div>
  );
}

function VuesaxLinearCancel() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="vuesax/linear/cancel">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="vuesax/linear/cancel">
          <path d={svgPaths.p1f17a2e0} id="Vector" stroke="var(--stroke-0, #4D4D4D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Frame() {
  return (
    <div className="relative shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-[#ccc] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[32px] py-[24px] relative w-full">
          <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[32px] text-center">料理を追加</p>
          <VuesaxLinearCancel />
        </div>
      </div>
    </div>
  );
}

function Frame83() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] self-stretch">
      <div aria-hidden="true" className="absolute border-2 border-[#ccc] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[24px] py-[8px] relative size-full">
          <div className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center whitespace-nowrap">
            <p className="mb-0">餃子</p>
            <p>200円</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame84() {
  return (
    <div className="flex-[1_0_0] h-[76px] min-h-px min-w-px relative rounded-[8px]">
      <div aria-hidden="true" className="absolute border-2 border-[#ccc] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[24px] py-[8px] relative size-full">
          <div className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center whitespace-nowrap">
            <p className="mb-0">煮卵</p>
            <p>100円</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame86() {
  return (
    <div className="bg-[#eaf1ff] flex-[1_0_0] h-[76px] min-h-px min-w-px relative rounded-[8px]">
      <div aria-hidden="true" className="absolute border-2 border-[#4361ee] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[24px] py-[8px] relative size-full">
          <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#4361ee] text-[20px] text-center">
            のり
            <br aria-hidden="true" />
            50円
          </p>
        </div>
      </div>
    </div>
  );
}

function Frame87() {
  return (
    <div className="flex-[1_0_0] h-[76px] min-h-px min-w-px relative rounded-[8px]">
      <div aria-hidden="true" className="absolute border-2 border-[#ccc] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[24px] py-[8px] relative size-full">
          <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center">
            ほうれん草
            <br aria-hidden="true" />
            50円
          </p>
        </div>
      </div>
    </div>
  );
}

function Frame85() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full">
      <Frame83 />
      <Frame84 />
      <Frame86 />
      <Frame87 />
    </div>
  );
}

function Frame88() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] self-stretch">
      <div aria-hidden="true" className="absolute border-2 border-[#ccc] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[24px] py-[8px] relative size-full">
          <div className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center whitespace-nowrap">
            <p className="mb-0">餃子</p>
            <p>200円</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame91() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] self-stretch">
      <div aria-hidden="true" className="absolute border-2 border-[#ccc] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[24px] py-[8px] relative size-full">
          <div className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center whitespace-nowrap">
            <p className="mb-0">煮卵</p>
            <p>100円</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame92() {
  return (
    <div className="flex-[1_0_0] h-[76px] min-h-px min-w-px relative rounded-[8px]">
      <div aria-hidden="true" className="absolute border-2 border-[#ccc] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[24px] py-[8px] relative size-full">
          <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center">
            のり
            <br aria-hidden="true" />
            50円
          </p>
        </div>
      </div>
    </div>
  );
}

function Frame93() {
  return (
    <div className="flex-[1_0_0] h-[76px] min-h-px min-w-px relative rounded-[8px]">
      <div aria-hidden="true" className="absolute border-2 border-[#ccc] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[24px] py-[8px] relative size-full">
          <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center">
            ほうれん草
            <br aria-hidden="true" />
            50円
          </p>
        </div>
      </div>
    </div>
  );
}

function Frame89() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full">
      <Frame88 />
      <Frame91 />
      <Frame92 />
      <Frame93 />
    </div>
  );
}

function Frame99() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] self-stretch">
      <div aria-hidden="true" className="absolute border-2 border-[#ccc] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[24px] py-[8px] relative size-full">
          <div className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center whitespace-nowrap">
            <p className="mb-0">餃子</p>
            <p>200円</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame101() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] self-stretch">
      <div aria-hidden="true" className="absolute border-2 border-[#ccc] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[24px] py-[8px] relative size-full">
          <div className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center whitespace-nowrap">
            <p className="mb-0">煮卵</p>
            <p>100円</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame102() {
  return (
    <div className="flex-[1_0_0] h-[76px] min-h-px min-w-px relative rounded-[8px]">
      <div aria-hidden="true" className="absolute border-2 border-[#ccc] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[24px] py-[8px] relative size-full">
          <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center">
            のり
            <br aria-hidden="true" />
            50円
          </p>
        </div>
      </div>
    </div>
  );
}

function Frame103() {
  return (
    <div className="flex-[1_0_0] h-[76px] min-h-px min-w-px relative rounded-[8px]">
      <div aria-hidden="true" className="absolute border-2 border-[#ccc] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[24px] py-[8px] relative size-full">
          <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center">
            ほうれん草
            <br aria-hidden="true" />
            50円
          </p>
        </div>
      </div>
    </div>
  );
}

function Frame94() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full">
      <Frame99 />
      <Frame101 />
      <Frame102 />
      <Frame103 />
    </div>
  );
}

function Frame105() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] self-stretch">
      <div aria-hidden="true" className="absolute border-2 border-[#ccc] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[24px] py-[8px] relative size-full">
          <div className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center whitespace-nowrap">
            <p className="mb-0">餃子</p>
            <p>200円</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame106() {
  return (
    <div className="flex-[1_0_0] h-[76px] min-h-px min-w-px relative rounded-[8px]">
      <div aria-hidden="true" className="absolute border-2 border-[#ccc] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[24px] py-[8px] relative size-full">
          <div className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center whitespace-nowrap">
            <p className="mb-0">煮卵</p>
            <p>100円</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame107() {
  return (
    <div className="flex-[1_0_0] min-h-px min-w-px relative rounded-[8px] self-stretch">
      <div aria-hidden="true" className="absolute border-2 border-[#ccc] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[24px] py-[8px] relative size-full">
          <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center">
            のり
            <br aria-hidden="true" />
            50円
          </p>
        </div>
      </div>
    </div>
  );
}

function Frame108() {
  return (
    <div className="flex-[1_0_0] h-[76px] min-h-px min-w-px relative rounded-[8px]">
      <div aria-hidden="true" className="absolute border-2 border-[#ccc] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[24px] py-[8px] relative size-full">
          <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center">
            ほうれん草
            <br aria-hidden="true" />
            50円
          </p>
        </div>
      </div>
    </div>
  );
}

function Frame104() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full">
      <Frame105 />
      <Frame106 />
      <Frame107 />
      <Frame108 />
    </div>
  );
}

function Frame82() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
      <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[32px]">ご一緒に​いかがでしょうか？​</p>
      <Frame85 />
      <Frame89 />
      <Frame94 />
      <Frame104 />
    </div>
  );
}

function Frame110() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-end leading-[1.5] relative shrink-0 w-full">
      <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] not-italic relative shrink-0 text-[#4361ee] text-[48px]">￥500円</p>
      <p className="font-['Noto_Sans_JP:Regular',sans-serif] font-normal relative shrink-0 text-[#6a7282] text-[32px]">(税込)</p>
    </div>
  );
}

function Frame111() {
  return (
    <div className="bg-[#4361ee] h-[80px] relative rounded-[8px] shrink-0 w-full">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[16px] py-[8px] relative size-full">
          <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[28px] text-white">支払いへ</p>
        </div>
      </div>
    </div>
  );
}

function Frame109() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start justify-center relative shrink-0 w-full">
      <Frame110 />
      <Frame111 />
    </div>
  );
}

function Frame81() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[48px] items-start min-h-px min-w-px relative">
      <Frame82 />
      <Frame109 />
    </div>
  );
}

function Frame90() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex gap-[32px] items-start p-[32px] relative w-full">
        <div className="relative rounded-[8px] self-stretch shrink-0 w-[600px]">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
            <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
            <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
          </div>
        </div>
        <Frame81 />
      </div>
    </div>
  );
}

function Modal() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative rounded-[16px] shrink-0 w-[1600px]" data-name="Modal">
      <Frame />
      <Frame90 />
    </div>
  );
}

function Popup() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[rgba(0,0,0,0.5)] content-stretch flex h-[1080px] items-center justify-center left-1/2 p-[10px] top-1/2 w-[1920px]" data-name="Popup">
      <Modal />
    </div>
  );
}

export default function Component() {
  return (
    <div className="bg-[#f6f6f6] overflow-clip relative rounded-[16px] size-full" data-name="商品選択">
      <Frame61 />
      <Frame42 />
      <Frame78 />
      <Popup />
    </div>
  );
}