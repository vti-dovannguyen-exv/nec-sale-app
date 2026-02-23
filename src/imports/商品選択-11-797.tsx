import svgPaths from "./svg-lx94six3hu";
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

function Frame30() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
      <Frame />
      <p className="flex-[1_0_0] font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[1.5] min-h-px min-w-px relative text-[#3a3a3a] text-[28px] whitespace-pre-wrap">注文リスト</p>
    </div>
  );
}

function Frame80() {
  return (
    <div className="content-stretch flex font-['Noto_Sans_JP:Regular',sans-serif] font-normal gap-[24px] items-start relative shrink-0 text-[#6a7282] text-[18px] w-full">
      <p className="relative shrink-0">サイズ: 並盛</p>
      <p className="relative shrink-0">味の種類: 並盛</p>
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start leading-[1.5] relative shrink-0 w-full">
      <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] not-italic relative shrink-0 text-[#3a3a3a] text-[20px] w-full whitespace-pre-wrap">しょうが焼定食</p>
      <Frame80 />
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative">
      <Frame17 />
    </div>
  );
}

function Frame29() {
  return (
    <div className="bg-white content-stretch flex gap-[16px] items-start relative rounded-[16px] shrink-0 w-full">
      <div className="relative rounded-[8px] shrink-0 size-[70px]">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
          <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
          <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
        </div>
      </div>
      <Frame10 />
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

function Frame28() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <MinusSquare />
      <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center w-[40px] whitespace-pre-wrap">1</p>
      <PlusSquare />
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Noto_Sans_JP:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#4361ee] text-[24px] whitespace-pre-wrap">￥450</p>
      <Frame28 />
    </div>
  );
}

function Frame60() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start opacity-0 relative shrink-0 w-full">
      <Frame29 />
      <Frame18 />
    </div>
  );
}

function Frame81() {
  return (
    <div className="content-stretch flex font-['Noto_Sans_JP:Regular',sans-serif] font-normal gap-[24px] items-start relative shrink-0 text-[#6a7282] text-[18px] w-full">
      <p className="relative shrink-0">サイズ: 並盛</p>
      <p className="relative shrink-0">味の種類: 並盛</p>
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start leading-[1.5] relative shrink-0 w-full">
      <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] not-italic relative shrink-0 text-[#3a3a3a] text-[20px] w-full whitespace-pre-wrap">しょうが焼定食</p>
      <Frame81 />
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative">
      <Frame19 />
    </div>
  );
}

function Frame31() {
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

function Frame33() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <MinusSquare1 />
      <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center w-[40px] whitespace-pre-wrap">1</p>
      <PlusSquare1 />
    </div>
  );
}

function Frame20() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Noto_Sans_JP:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#4361ee] text-[24px] whitespace-pre-wrap">￥450</p>
      <Frame33 />
    </div>
  );
}

function Frame69() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start opacity-0 relative shrink-0 w-full">
      <Frame31 />
      <Frame20 />
    </div>
  );
}

function Frame82() {
  return (
    <div className="content-stretch flex font-['Noto_Sans_JP:Regular',sans-serif] font-normal gap-[24px] items-start relative shrink-0 text-[#6a7282] text-[18px] w-full">
      <p className="relative shrink-0">サイズ: 並盛</p>
      <p className="relative shrink-0">味の種類: 並盛</p>
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start leading-[1.5] relative shrink-0 w-full">
      <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] not-italic relative shrink-0 text-[#3a3a3a] text-[20px] w-full whitespace-pre-wrap">しょうが焼定食</p>
      <Frame82 />
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative">
      <Frame21 />
    </div>
  );
}

function Frame34() {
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

function Frame35() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <MinusSquare2 />
      <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center w-[40px] whitespace-pre-wrap">1</p>
      <PlusSquare2 />
    </div>
  );
}

function Frame22() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Noto_Sans_JP:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#4361ee] text-[24px] whitespace-pre-wrap">￥450</p>
      <Frame35 />
    </div>
  );
}

function Frame67() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start opacity-0 relative shrink-0 w-full">
      <Frame34 />
      <Frame22 />
    </div>
  );
}

function Frame83() {
  return (
    <div className="content-stretch flex font-['Noto_Sans_JP:Regular',sans-serif] font-normal gap-[24px] items-start relative shrink-0 text-[#6a7282] text-[18px] w-full">
      <p className="relative shrink-0">サイズ: 並盛</p>
      <p className="relative shrink-0">味の種類: 並盛</p>
    </div>
  );
}

function Frame23() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start leading-[1.5] relative shrink-0 w-full">
      <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] not-italic relative shrink-0 text-[#3a3a3a] text-[20px] w-full whitespace-pre-wrap">しょうが焼定食</p>
      <Frame83 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative">
      <Frame23 />
    </div>
  );
}

function Frame36() {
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

function Frame37() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <MinusSquare3 />
      <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center w-[40px] whitespace-pre-wrap">1</p>
      <PlusSquare3 />
    </div>
  );
}

function Frame24() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Noto_Sans_JP:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#4361ee] text-[24px] whitespace-pre-wrap">￥450</p>
      <Frame37 />
    </div>
  );
}

function Frame68() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start opacity-0 relative shrink-0 w-full">
      <Frame36 />
      <Frame24 />
    </div>
  );
}

function Frame32() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px min-w-px overflow-x-clip overflow-y-auto relative w-full">
      <Frame60 />
      <div className="h-0 relative shrink-0 w-full">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
          <path d="M0 0H430" id="Vector 2" opacity="0" stroke="var(--stroke-0, #E2E2E2)" />
        </svg>
      </div>
      <Frame69 />
      <div className="h-0 relative shrink-0 w-full">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
          <path d="M0 0H430" id="Vector 2" opacity="0" stroke="var(--stroke-0, #E2E2E2)" />
        </svg>
      </div>
      <Frame67 />
      <div className="h-0 relative shrink-0 w-full">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
          <path d="M0 0H430" id="Vector 2" opacity="0" stroke="var(--stroke-0, #E2E2E2)" />
        </svg>
      </div>
      <Frame68 />
    </div>
  );
}

function Frame40() {
  return (
    <div className="content-stretch flex font-['Noto_Sans_JP:SemiBold',sans-serif] items-center justify-between leading-[1.5] not-italic relative shrink-0 text-[#3a3a3a] text-[28px] w-full">
      <p className="relative shrink-0">合計</p>
      <p className="relative shrink-0">0円</p>
    </div>
  );
}

function Frame39() {
  return (
    <div className="bg-[#f8f9f9] relative rounded-[16px] shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start p-[16px] relative w-full">
        <Frame40 />
      </div>
    </div>
  );
}

function Frame42() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center px-[24px] py-[8px] relative rounded-[8px] self-stretch shrink-0">
      <div aria-hidden="true" className="absolute border-2 border-[#ccc] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[28px]">取消</p>
    </div>
  );
}

function Frame84() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[500px] shrink-0 size-[42px]">
      <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#4361ee] text-[28px] text-center w-full whitespace-pre-wrap">0</p>
    </div>
  );
}

function Frame43() {
  return (
    <div className="bg-[#4361ee] flex-[1_0_0] h-[80px] min-h-px min-w-px opacity-65 relative rounded-[8px]">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[16px] items-center justify-center px-[16px] py-[8px] relative size-full">
          <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[28px] text-white">支払いへ</p>
          <Frame84 />
        </div>
      </div>
    </div>
  );
}

function Frame50() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full">
      <Frame42 />
      <Frame43 />
    </div>
  );
}

function Frame38() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
      <Frame39 />
      <Frame50 />
    </div>
  );
}

function Frame79() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[32px] items-start min-h-px min-w-px relative w-full">
      <Frame32 />
      <Frame38 />
    </div>
  );
}

function Frame58() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[32px] h-[1080px] items-start left-[calc(75%+2px)] px-[24px] py-[32px] shadow-[0px_2px_12px_0px_rgba(24,24,24,0.1)] top-0 w-[478px]">
      <Frame30 />
      <Frame79 />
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

function Frame14() {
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

function Frame1() {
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

function Frame2() {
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

function Frame3() {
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

function Frame4() {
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

function Frame5() {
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

function Frame6() {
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

function Frame7() {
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

function Frame8() {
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

function Frame9() {
  return (
    <div className="bg-[#e9e9e9] content-stretch flex gap-[8px] h-full items-center justify-center px-[24px] py-[8px] relative rounded-[8px] shrink-0">
      <OrangeJuice />
      <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center">飲み物</p>
    </div>
  );
}

function Frame56() {
  return (
    <div className="content-stretch flex gap-[12px] h-[64px] items-center relative shrink-0 w-[1386px]">
      <Frame14 />
      <Frame1 />
      <Frame2 />
      <Frame3 />
      <Frame4 />
      <Frame5 />
      <Frame6 />
      <Frame7 />
      <Frame8 />
      <Frame9 />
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

function Frame16() {
  return (
    <div className="content-stretch flex flex-col font-['Noto_Sans_JP:SemiBold',sans-serif] gap-[12px] items-start leading-[1.5] not-italic relative shrink-0 w-full whitespace-pre-wrap">
      <p className="relative shrink-0 text-[#3a3a3a] text-[24px] w-full">しょうが焼定食</p>
      <p className="relative shrink-0 text-[#4361ee] text-[28px] text-right w-full">￥450</p>
    </div>
  );
}

function Frame45() {
  return (
    <div className="bg-white flex-[1_0_0] h-[338px] min-h-px min-w-px relative rounded-[12px] shadow-[0px_2px_12px_0px_rgba(24,24,24,0.1)]">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative size-full">
        <div className="h-[200px] relative rounded-[8px] shrink-0 w-full">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
            <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
            <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
          </div>
        </div>
        <Frame16 />
      </div>
    </div>
  );
}

function Frame26() {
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
        <Frame26 />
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
    <div className="bg-[#eaf1ff] flex-[1_0_0] h-[338px] min-h-px min-w-px relative rounded-[12px]">
      <div aria-hidden="true" className="absolute border-2 border-[#4361ee] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_2px_12px_0px_rgba(24,24,24,0.1)]" />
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

function Frame49() {
  return (
    <div className="content-stretch flex flex-col font-['Noto_Sans_JP:SemiBold',sans-serif] gap-[12px] items-start leading-[1.5] not-italic relative shrink-0 w-full whitespace-pre-wrap">
      <p className="relative shrink-0 text-[#3a3a3a] text-[24px] w-full">しょうが焼定食</p>
      <p className="relative shrink-0 text-[#4361ee] text-[28px] text-right w-full">￥450</p>
    </div>
  );
}

function Frame48() {
  return (
    <div className="bg-white flex-[1_0_0] h-[338px] min-h-px min-w-px relative rounded-[12px] shadow-[0px_2px_12px_0px_rgba(24,24,24,0.1)]">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative size-full">
        <div className="h-[200px] relative rounded-[8px] shrink-0 w-full">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
            <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
            <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
          </div>
        </div>
        <Frame49 />
      </div>
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex gap-[21px] items-center relative shrink-0 w-full">
      <Frame45 />
      <Frame46 />
      <Frame47 />
      <Frame48 />
    </div>
  );
}

function Frame53() {
  return (
    <div className="content-stretch flex flex-col font-['Noto_Sans_JP:SemiBold',sans-serif] gap-[12px] items-start leading-[1.5] not-italic relative shrink-0 w-full whitespace-pre-wrap">
      <p className="relative shrink-0 text-[#3a3a3a] text-[24px] w-full">しょうが焼定食</p>
      <p className="relative shrink-0 text-[#4361ee] text-[28px] text-right w-full">￥450</p>
    </div>
  );
}

function Frame52() {
  return (
    <div className="bg-white flex-[1_0_0] h-[338px] min-h-px min-w-px relative rounded-[12px] shadow-[0px_2px_12px_0px_rgba(24,24,24,0.1)]">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative size-full">
        <div className="h-[200px] relative rounded-[8px] shrink-0 w-full">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
            <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
            <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
          </div>
        </div>
        <Frame53 />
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

function Frame54() {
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

function Frame62() {
  return (
    <div className="content-stretch flex flex-col font-['Noto_Sans_JP:SemiBold',sans-serif] gap-[12px] items-start leading-[1.5] not-italic relative shrink-0 w-full whitespace-pre-wrap">
      <p className="relative shrink-0 text-[#3a3a3a] text-[24px] w-full">しょうが焼定食</p>
      <p className="relative shrink-0 text-[#4361ee] text-[28px] text-right w-full">￥450</p>
    </div>
  );
}

function Frame61() {
  return (
    <div className="bg-white flex-[1_0_0] h-[338px] min-h-px min-w-px relative rounded-[12px] shadow-[0px_2px_12px_0px_rgba(24,24,24,0.1)]">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative size-full">
        <div className="h-[200px] relative rounded-[8px] shrink-0 w-full">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
            <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
            <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
          </div>
        </div>
        <Frame62 />
      </div>
    </div>
  );
}

function Frame64() {
  return (
    <div className="content-stretch flex flex-col font-['Noto_Sans_JP:SemiBold',sans-serif] gap-[12px] items-start leading-[1.5] not-italic relative shrink-0 w-full whitespace-pre-wrap">
      <p className="relative shrink-0 text-[#3a3a3a] text-[24px] w-full">しょうが焼定食</p>
      <p className="relative shrink-0 text-[#4361ee] text-[28px] text-right w-full">￥450</p>
    </div>
  );
}

function Frame63() {
  return (
    <div className="bg-white flex-[1_0_0] h-[338px] min-h-px min-w-px relative rounded-[12px] shadow-[0px_2px_12px_0px_rgba(24,24,24,0.1)]">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative size-full">
        <div className="h-[200px] relative rounded-[8px] shrink-0 w-full">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
            <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
            <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
          </div>
        </div>
        <Frame64 />
      </div>
    </div>
  );
}

function Frame51() {
  return (
    <div className="content-stretch flex gap-[21px] items-center relative shrink-0 w-full">
      <Frame52 />
      <Frame54 />
      <Frame61 />
      <Frame63 />
    </div>
  );
}

function Frame70() {
  return (
    <div className="content-stretch flex flex-col font-['Noto_Sans_JP:SemiBold',sans-serif] gap-[12px] items-start leading-[1.5] not-italic relative shrink-0 w-full whitespace-pre-wrap">
      <p className="relative shrink-0 text-[#3a3a3a] text-[24px] w-full">しょうが焼定食</p>
      <p className="relative shrink-0 text-[#4361ee] text-[28px] text-right w-full">￥450</p>
    </div>
  );
}

function Frame66() {
  return (
    <div className="bg-white flex-[1_0_0] h-[338px] min-h-px min-w-px relative rounded-[12px] shadow-[0px_2px_12px_0px_rgba(24,24,24,0.1)]">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative size-full">
        <div className="h-[200px] relative rounded-[8px] shrink-0 w-full">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
            <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
            <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
          </div>
        </div>
        <Frame70 />
      </div>
    </div>
  );
}

function Frame72() {
  return (
    <div className="content-stretch flex flex-col font-['Noto_Sans_JP:SemiBold',sans-serif] gap-[12px] items-start leading-[1.5] not-italic relative shrink-0 w-full whitespace-pre-wrap">
      <p className="relative shrink-0 text-[#3a3a3a] text-[24px] w-full">しょうが焼定食</p>
      <p className="relative shrink-0 text-[#4361ee] text-[28px] text-right w-full">￥450</p>
    </div>
  );
}

function Frame71() {
  return (
    <div className="bg-white flex-[1_0_0] h-[338px] min-h-px min-w-px relative rounded-[12px] shadow-[0px_2px_12px_0px_rgba(24,24,24,0.1)]">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative size-full">
        <div className="h-[200px] relative rounded-[8px] shrink-0 w-full">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
            <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
            <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
          </div>
        </div>
        <Frame72 />
      </div>
    </div>
  );
}

function Frame74() {
  return (
    <div className="content-stretch flex flex-col font-['Noto_Sans_JP:SemiBold',sans-serif] gap-[12px] items-start leading-[1.5] not-italic relative shrink-0 w-full whitespace-pre-wrap">
      <p className="relative shrink-0 text-[#3a3a3a] text-[24px] w-full">しょうが焼定食</p>
      <p className="relative shrink-0 text-[#4361ee] text-[28px] text-right w-full">￥450</p>
    </div>
  );
}

function Frame73() {
  return (
    <div className="bg-white flex-[1_0_0] h-[338px] min-h-px min-w-px relative rounded-[12px] shadow-[0px_2px_12px_0px_rgba(24,24,24,0.1)]">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative size-full">
        <div className="h-[200px] relative rounded-[8px] shrink-0 w-full">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
            <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
            <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
          </div>
        </div>
        <Frame74 />
      </div>
    </div>
  );
}

function Frame76() {
  return (
    <div className="content-stretch flex flex-col font-['Noto_Sans_JP:SemiBold',sans-serif] gap-[12px] items-start leading-[1.5] not-italic relative shrink-0 w-full whitespace-pre-wrap">
      <p className="relative shrink-0 text-[#3a3a3a] text-[24px] w-full">しょうが焼定食</p>
      <p className="relative shrink-0 text-[#4361ee] text-[28px] text-right w-full">￥450</p>
    </div>
  );
}

function Frame75() {
  return (
    <div className="bg-white flex-[1_0_0] h-[338px] min-h-px min-w-px relative rounded-[12px] shadow-[0px_2px_12px_0px_rgba(24,24,24,0.1)]">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative size-full">
        <div className="h-[200px] relative rounded-[8px] shrink-0 w-full">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
            <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
            <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
          </div>
        </div>
        <Frame76 />
      </div>
    </div>
  );
}

function Frame65() {
  return (
    <div className="content-stretch flex gap-[21px] items-center relative shrink-0 w-full">
      <Frame66 />
      <Frame71 />
      <Frame73 />
      <Frame75 />
    </div>
  );
}

function Frame25() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[808px] items-start relative shrink-0 w-full">
      <Frame15 />
      <Frame51 />
      <Frame65 />
    </div>
  );
}

function Frame44() {
  return (
    <div className="content-stretch flex flex-col h-[1094px] items-start overflow-clip relative shrink-0 w-full">
      <Frame25 />
    </div>
  );
}

function Frame55() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame57 />
      <Frame44 />
    </div>
  );
}

function Frame41() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[24px] items-start left-[32px] overflow-clip top-[128px] w-[1386px]">
      <Frame56 />
      <Frame55 />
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

function Frame78() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center px-[24px] py-[8px] relative rounded-[8px] shrink-0 size-[64px]">
      <div aria-hidden="true" className="absolute border-2 border-[#ccc] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <ArrowLeft />
    </div>
  );
}

function Frame77() {
  return (
    <div className="absolute content-stretch flex gap-[16px] items-center left-0 px-[32px] py-[16px] top-0 w-[1442px]">
      <div aria-hidden="true" className="absolute border-[#ccc] border-b border-solid inset-0 pointer-events-none" />
      <Frame78 />
      <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[32px] text-center">商品選択</p>
    </div>
  );
}

export default function Component() {
  return (
    <div className="bg-[#f6f6f6] overflow-clip relative rounded-[16px] size-full" data-name="商品選択">
      <Frame58 />
      <Frame41 />
      <Frame77 />
    </div>
  );
}