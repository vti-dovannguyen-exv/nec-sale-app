import svgPaths from "./svg-slar6sclyv";
import imgRectangle19 from "figma:asset/8cf4a17d89ffeec80f2bdc6307a703c91f9ec036.png";
import imgGeminiGeneratedImageQk82Qdqk82Qdqk821 from "figma:asset/a3839e676d7b42c2dc13e7c771046b59db5cf2a9.png";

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

function Frame2() {
  return (
    <div className="bg-[#e8ebff] content-stretch flex items-center justify-center px-[16px] py-[9px] relative rounded-[8px] shrink-0 w-[50px]">
      <ShoppingCart />
    </div>
  );
}

function Frame32() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
      <Frame2 />
      <p className="flex-[1_0_0] font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[1.5] min-h-px min-w-px relative text-[#3a3a3a] text-[28px] whitespace-pre-wrap">注文リスト</p>
    </div>
  );
}

function LinearEssentionalUiTrashBinMinimalistic() {
  return (
    <div className="relative shrink-0 size-[30px]" data-name="Linear / Essentional, UI / Trash Bin Minimalistic">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        <g id="Linear / Essentional, UI / Trash Bin Minimalistic">
          <path d={svgPaths.p29444d80} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
          <path d="M25.625 7.5H4.3749" id="Vector_2" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
          <path d={svgPaths.p20865680} id="Vector_3" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
          <path d="M11.875 13.75L12.5 20" id="Vector_4" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
          <path d="M18.125 13.75L17.5 20" id="Vector_5" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Frame132() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <LinearEssentionalUiTrashBinMinimalistic />
    </div>
  );
}

function Frame113() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Noto_Sans_JP:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#3a3a3a] text-[20px] whitespace-pre-wrap">しょうが焼定食</p>
      <Frame132 />
    </div>
  );
}

function Frame133() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0 text-[#6a7282]">
      <p className="relative shrink-0">サイズ: 並盛</p>
      <p className="relative shrink-0">味の種類: 並盛</p>
    </div>
  );
}

function Frame109() {
  return (
    <div className="content-stretch flex font-['Noto_Sans_JP:Regular',sans-serif] font-normal items-start justify-between leading-[1.5] relative shrink-0 text-[18px] w-full">
      <Frame133 />
      <p className="decoration-solid relative shrink-0 text-[#4361ee] underline">変更</p>
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative self-stretch shrink-0 w-[344px]">
      <Frame113 />
      <Frame109 />
    </div>
  );
}

function Frame31() {
  return (
    <div className="bg-white content-stretch flex gap-[16px] items-start relative rounded-[16px] shrink-0 w-full">
      <div className="relative rounded-[6px] shrink-0 size-[65px]">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[6px]">
          <div className="absolute bg-[#d9d9d9] inset-0 rounded-[6px]" />
          <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgRectangle19} />
        </div>
      </div>
      <Frame19 />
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

function Frame30() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <MinusSquare />
      <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center w-[40px] whitespace-pre-wrap">1</p>
      <PlusSquare />
    </div>
  );
}

function Frame20() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Noto_Sans_JP:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#4361ee] text-[24px] whitespace-pre-wrap">￥450</p>
      <Frame30 />
    </div>
  );
}

function Frame62() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
      <Frame31 />
      <Frame20 />
    </div>
  );
}

function LinearEssentionalUiTrashBinMinimalistic1() {
  return (
    <div className="relative shrink-0 size-[30px]" data-name="Linear / Essentional, UI / Trash Bin Minimalistic">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        <g id="Linear / Essentional, UI / Trash Bin Minimalistic">
          <path d={svgPaths.p29444d80} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
          <path d="M25.625 7.5H4.3749" id="Vector_2" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
          <path d={svgPaths.p20865680} id="Vector_3" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
          <path d="M11.875 13.75L12.5 20" id="Vector_4" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
          <path d="M18.125 13.75L17.5 20" id="Vector_5" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Frame134() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <LinearEssentionalUiTrashBinMinimalistic1 />
    </div>
  );
}

function Frame114() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Noto_Sans_JP:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#3a3a3a] text-[20px] whitespace-pre-wrap">しょうが焼定食</p>
      <Frame134 />
    </div>
  );
}

function Frame135() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0 text-[#6a7282]">
      <p className="relative shrink-0">サイズ: 並盛</p>
      <p className="relative shrink-0">味の種類: 並盛</p>
    </div>
  );
}

function Frame115() {
  return (
    <div className="content-stretch flex font-['Noto_Sans_JP:Regular',sans-serif] font-normal items-start justify-between leading-[1.5] relative shrink-0 text-[18px] w-full">
      <Frame135 />
      <p className="decoration-solid relative shrink-0 text-[#4361ee] underline">変更</p>
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[344px]">
      <Frame114 />
      <Frame115 />
    </div>
  );
}

function Frame33() {
  return (
    <div className="bg-white content-stretch flex gap-[16px] items-start relative rounded-[16px] shrink-0 w-full">
      <div className="relative rounded-[6px] shrink-0 size-[65px]">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[6px]">
          <div className="absolute bg-[#d9d9d9] inset-0 rounded-[6px]" />
          <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgRectangle19} />
        </div>
      </div>
      <Frame21 />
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

function Frame35() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <MinusSquare1 />
      <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center w-[40px] whitespace-pre-wrap">1</p>
      <PlusSquare1 />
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

function Frame81() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
      <Frame33 />
      <Frame22 />
    </div>
  );
}

function LinearEssentionalUiTrashBinMinimalistic2() {
  return (
    <div className="relative shrink-0 size-[30px]" data-name="Linear / Essentional, UI / Trash Bin Minimalistic">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        <g id="Linear / Essentional, UI / Trash Bin Minimalistic">
          <path d={svgPaths.p29444d80} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
          <path d="M25.625 7.5H4.3749" id="Vector_2" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
          <path d={svgPaths.p20865680} id="Vector_3" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
          <path d="M11.875 13.75L12.5 20" id="Vector_4" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
          <path d="M18.125 13.75L17.5 20" id="Vector_5" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Frame136() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <LinearEssentionalUiTrashBinMinimalistic2 />
    </div>
  );
}

function Frame116() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Noto_Sans_JP:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#3a3a3a] text-[20px] whitespace-pre-wrap">しょうが焼定食</p>
      <Frame136 />
    </div>
  );
}

function Frame137() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0 text-[#6a7282]">
      <p className="relative shrink-0">サイズ: 並盛</p>
      <p className="relative shrink-0">味の種類: 並盛</p>
    </div>
  );
}

function Frame117() {
  return (
    <div className="content-stretch flex font-['Noto_Sans_JP:Regular',sans-serif] font-normal items-start justify-between leading-[1.5] relative shrink-0 text-[18px] w-full">
      <Frame137 />
      <p className="decoration-solid relative shrink-0 text-[#4361ee] underline">変更</p>
    </div>
  );
}

function Frame23() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[344px]">
      <Frame116 />
      <Frame117 />
    </div>
  );
}

function Frame36() {
  return (
    <div className="bg-white content-stretch flex gap-[16px] items-start relative rounded-[16px] shrink-0 w-full">
      <div className="relative rounded-[6px] shrink-0 size-[65px]">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[6px]">
          <div className="absolute bg-[#d9d9d9] inset-0 rounded-[6px]" />
          <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgRectangle19} />
        </div>
      </div>
      <Frame23 />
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

function Frame37() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <MinusSquare2 />
      <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center w-[40px] whitespace-pre-wrap">1</p>
      <PlusSquare2 />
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

function Frame82() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
      <Frame36 />
      <Frame24 />
    </div>
  );
}

function LinearEssentionalUiTrashBinMinimalistic3() {
  return (
    <div className="relative shrink-0 size-[30px]" data-name="Linear / Essentional, UI / Trash Bin Minimalistic">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        <g id="Linear / Essentional, UI / Trash Bin Minimalistic">
          <path d={svgPaths.p29444d80} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
          <path d="M25.625 7.5H4.3749" id="Vector_2" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
          <path d={svgPaths.p20865680} id="Vector_3" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
          <path d="M11.875 13.75L12.5 20" id="Vector_4" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
          <path d="M18.125 13.75L17.5 20" id="Vector_5" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Frame138() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <LinearEssentionalUiTrashBinMinimalistic3 />
    </div>
  );
}

function Frame118() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Noto_Sans_JP:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#3a3a3a] text-[20px] whitespace-pre-wrap">しょうが焼定食</p>
      <Frame138 />
    </div>
  );
}

function Frame139() {
  return (
    <div className="content-stretch flex gap-[24px] items-center relative shrink-0 text-[#6a7282]">
      <p className="relative shrink-0">サイズ: 並盛</p>
      <p className="relative shrink-0">味の種類: 並盛</p>
    </div>
  );
}

function Frame119() {
  return (
    <div className="content-stretch flex font-['Noto_Sans_JP:Regular',sans-serif] font-normal items-start justify-between leading-[1.5] relative shrink-0 text-[18px] w-full">
      <Frame139 />
      <p className="decoration-solid relative shrink-0 text-[#4361ee] underline">変更</p>
    </div>
  );
}

function Frame25() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[344px]">
      <Frame118 />
      <Frame119 />
    </div>
  );
}

function Frame38() {
  return (
    <div className="bg-white content-stretch flex gap-[16px] items-start relative rounded-[16px] shrink-0 w-full">
      <div className="relative rounded-[6px] shrink-0 size-[65px]">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[6px]">
          <div className="absolute bg-[#d9d9d9] inset-0 rounded-[6px]" />
          <img alt="" className="absolute max-w-none object-cover rounded-[6px] size-full" src={imgRectangle19} />
        </div>
      </div>
      <Frame25 />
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

function Frame39() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <MinusSquare3 />
      <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center w-[40px] whitespace-pre-wrap">1</p>
      <PlusSquare3 />
    </div>
  );
}

function Frame26() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Noto_Sans_JP:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#4361ee] text-[24px] whitespace-pre-wrap">￥450</p>
      <Frame39 />
    </div>
  );
}

function Frame83() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full">
      <Frame38 />
      <Frame26 />
    </div>
  );
}

function Frame34() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-h-px min-w-px overflow-x-clip overflow-y-auto relative w-full">
      <Frame62 />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 430 1">
            <path d="M0 0.5H430" id="Vector 2" stroke="var(--stroke-0, #E2E2E2)" />
          </svg>
        </div>
      </div>
      <Frame81 />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 430 1">
            <path d="M0 0.5H430" id="Vector 2" stroke="var(--stroke-0, #E2E2E2)" />
          </svg>
        </div>
      </div>
      <Frame82 />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 430 1">
            <path d="M0 0.5H430" id="Vector 2" stroke="var(--stroke-0, #E2E2E2)" />
          </svg>
        </div>
      </div>
      <Frame83 />
    </div>
  );
}

function Frame42() {
  return (
    <div className="content-stretch flex items-center justify-between leading-[1.5] relative shrink-0 text-[24px] w-full">
      <p className="font-['Noto_Sans_JP:Regular',sans-serif] font-normal relative shrink-0 text-[#6a7282]">小計</p>
      <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] not-italic relative shrink-0 text-[#3a3a3a]">1,800円</p>
    </div>
  );
}

function Frame43() {
  return (
    <div className="content-stretch flex items-center justify-between leading-[1.5] relative shrink-0 text-[24px] w-full">
      <p className="font-['Noto_Sans_JP:Regular',sans-serif] font-normal relative shrink-0 text-[#6a7282]">消費税(10%)</p>
      <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] not-italic relative shrink-0 text-[#3a3a3a]">180円</p>
    </div>
  );
}

function Frame44() {
  return (
    <div className="content-stretch flex items-center justify-between leading-[1.5] relative shrink-0 text-[24px] w-full">
      <p className="font-['Noto_Sans_JP:Regular',sans-serif] font-normal relative shrink-0 text-[#6a7282]">割引</p>
      <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] not-italic relative shrink-0 text-[#3a3a3a]">100円</p>
    </div>
  );
}

function Frame45() {
  return (
    <div className="content-stretch flex font-['Noto_Sans_JP:SemiBold',sans-serif] items-center justify-between leading-[1.5] not-italic relative shrink-0 text-[#3a3a3a] text-[28px] w-full">
      <p className="relative shrink-0">合計</p>
      <p className="relative shrink-0">1,880円</p>
    </div>
  );
}

function Frame41() {
  return (
    <div className="bg-[#f8f9f9] relative rounded-[16px] shrink-0 w-full">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative w-full">
        <Frame42 />
        <Frame43 />
        <Frame44 />
        <div className="h-0 relative shrink-0 w-full">
          <div className="absolute inset-[-1px_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 398 2">
              <path d="M0 1H398" id="Vector 2" stroke="var(--stroke-0, #CCCCCC)" strokeDasharray="2 2" strokeWidth="2" />
            </svg>
          </div>
        </div>
        <Frame45 />
      </div>
    </div>
  );
}

function Frame46() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center px-[24px] py-[8px] relative rounded-[8px] self-stretch shrink-0">
      <div aria-hidden="true" className="absolute border-2 border-[#ccc] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[28px]">取消</p>
    </div>
  );
}

function Frame120() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[500px] shrink-0 size-[42px]">
      <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#4361ee] text-[28px] text-center w-full whitespace-pre-wrap">4</p>
    </div>
  );
}

function Frame47() {
  return (
    <div className="bg-[#4361ee] flex-[1_0_0] h-[80px] min-h-px min-w-px relative rounded-[8px]">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[16px] items-center justify-center px-[16px] py-[8px] relative size-full">
          <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[28px] text-white">支払いへ</p>
          <Frame120 />
        </div>
      </div>
    </div>
  );
}

function Frame52() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full">
      <Frame46 />
      <Frame47 />
    </div>
  );
}

function Frame40() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
      <Frame41 />
      <Frame52 />
    </div>
  );
}

function Frame106() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[32px] items-start min-h-px min-w-px relative w-full">
      <Frame34 />
      <Frame40 />
    </div>
  );
}

function Frame61() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[32px] h-[1080px] items-start left-[calc(75%+2px)] px-[24px] py-[32px] shadow-[0px_2px_12px_0px_rgba(24,24,24,0.1)] top-0 w-[478px]">
      <Frame32 />
      <Frame106 />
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

function Frame12() {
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

function Frame3() {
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

function Frame4() {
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

function Frame5() {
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

function Frame6() {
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

function Frame7() {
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

function Frame8() {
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

function Frame9() {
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

function Frame10() {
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

function Frame11() {
  return (
    <div className="bg-[#e9e9e9] content-stretch flex gap-[8px] h-full items-center justify-center px-[24px] py-[8px] relative rounded-[8px] shrink-0">
      <OrangeJuice />
      <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center">飲み物</p>
    </div>
  );
}

function Frame59() {
  return (
    <div className="content-stretch flex gap-[12px] h-[64px] items-center relative shrink-0 w-[1386px]">
      <Frame12 />
      <Frame3 />
      <Frame4 />
      <Frame5 />
      <Frame6 />
      <Frame7 />
      <Frame8 />
      <Frame9 />
      <Frame10 />
      <Frame11 />
    </div>
  );
}

function Frame58() {
  return (
    <div className="content-stretch flex gap-[24px] items-center leading-[1.5] relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Noto_Sans_JP:SemiBold',sans-serif] min-h-px min-w-px not-italic relative text-[#3a3a3a] text-[28px] whitespace-pre-wrap">弁当</p>
      <p className="font-['Noto_Sans_JP:Regular',sans-serif] font-normal relative shrink-0 text-[#6a7282] text-[24px] text-center">商品50件</p>
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex flex-col font-['Noto_Sans_JP:SemiBold',sans-serif] gap-[12px] items-start leading-[1.5] not-italic relative shrink-0 w-full whitespace-pre-wrap">
      <p className="relative shrink-0 text-[#3a3a3a] text-[24px] w-full">しょうが焼定食</p>
      <p className="relative shrink-0 text-[#4361ee] text-[28px] text-right w-full">￥450</p>
    </div>
  );
}

function Frame50() {
  return (
    <div className="bg-white flex-[1_0_0] h-[338px] min-h-px min-w-px relative rounded-[12px] shadow-[0px_2px_12px_0px_rgba(24,24,24,0.1)]">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative size-full">
        <div className="h-[200px] relative rounded-[8px] shrink-0 w-full">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
            <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
            <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
          </div>
        </div>
        <Frame13 />
      </div>
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex flex-col font-['Noto_Sans_JP:SemiBold',sans-serif] gap-[12px] items-start leading-[1.5] not-italic relative shrink-0 w-full whitespace-pre-wrap">
      <p className="relative shrink-0 text-[#3a3a3a] text-[24px] w-full">しょうが焼定食</p>
      <p className="relative shrink-0 text-[#4361ee] text-[28px] text-right w-full">￥450</p>
    </div>
  );
}

function Frame51() {
  return (
    <div className="bg-white flex-[1_0_0] h-[338px] min-h-px min-w-px relative rounded-[12px] shadow-[0px_2px_12px_0px_rgba(24,24,24,0.1)]">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative size-full">
        <div className="h-[200px] relative rounded-[8px] shrink-0 w-full">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
            <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
            <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
          </div>
        </div>
        <Frame14 />
      </div>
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

function Frame53() {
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
        <Frame16 />
      </div>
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
        <Frame17 />
      </div>
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex gap-[21px] items-center relative shrink-0 w-full">
      <Frame50 />
      <Frame51 />
      <Frame53 />
      <Frame54 />
    </div>
  );
}

function Frame18() {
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
        <Frame18 />
      </div>
    </div>
  );
}

function Frame29() {
  return (
    <div className="content-stretch flex flex-col font-['Noto_Sans_JP:SemiBold',sans-serif] gap-[12px] items-start leading-[1.5] not-italic relative shrink-0 w-full whitespace-pre-wrap">
      <p className="relative shrink-0 text-[#3a3a3a] text-[24px] w-full">しょうが焼定食</p>
      <p className="relative shrink-0 text-[#4361ee] text-[28px] text-right w-full">￥450</p>
    </div>
  );
}

function Frame56() {
  return (
    <div className="bg-white flex-[1_0_0] h-[338px] min-h-px min-w-px relative rounded-[12px] shadow-[0px_2px_12px_0px_rgba(24,24,24,0.1)]">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative size-full">
        <div className="h-[200px] relative rounded-[8px] shrink-0 w-full">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
            <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
            <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
          </div>
        </div>
        <Frame29 />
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

function Frame28() {
  return (
    <div className="content-stretch flex gap-[21px] items-center relative shrink-0 w-full">
      <Frame55 />
      <Frame56 />
      <Frame60 />
      <Frame64 />
    </div>
  );
}

function Frame68() {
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
        <Frame68 />
      </div>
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

function Frame69() {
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

function Frame66() {
  return (
    <div className="content-stretch flex gap-[21px] items-center relative shrink-0 w-full">
      <Frame67 />
      <Frame69 />
      <Frame71 />
      <Frame73 />
    </div>
  );
}

function Frame27() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[808px] items-start relative shrink-0 w-full">
      <Frame15 />
      <Frame28 />
      <Frame66 />
    </div>
  );
}

function Frame49() {
  return (
    <div className="content-stretch flex flex-col h-[1094px] items-start overflow-clip relative shrink-0 w-full">
      <Frame27 />
    </div>
  );
}

function Frame57() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame58 />
      <Frame49 />
    </div>
  );
}

function Frame48() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[24px] items-start left-[32px] overflow-clip top-[128px] w-[1386px]">
      <Frame59 />
      <Frame57 />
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

function Frame76() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center px-[24px] py-[8px] relative rounded-[8px] shrink-0 size-[64px]">
      <div aria-hidden="true" className="absolute border-2 border-[#ccc] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <ArrowLeft />
    </div>
  );
}

function Frame75() {
  return (
    <div className="absolute content-stretch flex gap-[16px] items-center left-0 px-[32px] py-[16px] top-0 w-[1442px]">
      <div aria-hidden="true" className="absolute border-[#ccc] border-b border-solid inset-0 pointer-events-none" />
      <Frame76 />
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
          <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[32px] text-center">注文を確定</p>
          <VuesaxLinearCancel />
        </div>
      </div>
    </div>
  );
}

function LinearEssentionalUiTrashBinMinimalistic4() {
  return (
    <div className="relative shrink-0 size-[30px]" data-name="Linear / Essentional, UI / Trash Bin Minimalistic">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        <g id="Linear / Essentional, UI / Trash Bin Minimalistic">
          <path d={svgPaths.p29444d80} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
          <path d="M25.625 7.5H4.3749" id="Vector_2" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
          <path d={svgPaths.p20865680} id="Vector_3" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
          <path d="M11.875 13.75L12.5 20" id="Vector_4" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
          <path d="M18.125 13.75L17.5 20" id="Vector_5" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Frame123() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Noto_Sans_JP:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#3a3a3a] text-[24px] whitespace-pre-wrap">しょうが焼定食</p>
      <LinearEssentionalUiTrashBinMinimalistic4 />
    </div>
  );
}

function Frame110() {
  return (
    <div className="content-stretch flex font-['Noto_Sans_JP:Regular',sans-serif] font-normal gap-[24px] items-start leading-[1.5] relative shrink-0 text-[#6a7282] text-[20px] w-full">
      <p className="relative shrink-0">サイズ: 並盛</p>
      <p className="relative shrink-0">味の種類: 並盛</p>
    </div>
  );
}

function Frame122() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <Frame123 />
      <Frame110 />
    </div>
  );
}

function MinusSquare4() {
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

function PlusSquare4() {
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

function Frame85() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <MinusSquare4 />
      <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center w-[40px] whitespace-pre-wrap">1</p>
      <PlusSquare4 />
    </div>
  );
}

function Frame84() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Noto_Sans_JP:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#4361ee] text-[24px] whitespace-pre-wrap">￥450</p>
      <Frame85 />
    </div>
  );
}

function Frame80() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-h-px min-w-px relative">
      <Frame122 />
      <Frame84 />
    </div>
  );
}

function Frame79() {
  return (
    <div className="bg-white content-stretch flex gap-[16px] items-start relative rounded-[16px] shrink-0 w-full">
      <div className="relative rounded-[8px] shrink-0 size-[138px]">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
          <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
          <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
        </div>
      </div>
      <Frame80 />
    </div>
  );
}

function Frame78() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame79 />
    </div>
  );
}

function LinearEssentionalUiTrashBinMinimalistic5() {
  return (
    <div className="relative shrink-0 size-[30px]" data-name="Linear / Essentional, UI / Trash Bin Minimalistic">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        <g id="Linear / Essentional, UI / Trash Bin Minimalistic">
          <path d={svgPaths.p29444d80} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
          <path d="M25.625 7.5H4.3749" id="Vector_2" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
          <path d={svgPaths.p20865680} id="Vector_3" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
          <path d="M11.875 13.75L12.5 20" id="Vector_4" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
          <path d="M18.125 13.75L17.5 20" id="Vector_5" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Frame125() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Noto_Sans_JP:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#3a3a3a] text-[24px] whitespace-pre-wrap">しょうが焼定食</p>
      <LinearEssentionalUiTrashBinMinimalistic5 />
    </div>
  );
}

function Frame111() {
  return (
    <div className="content-stretch flex font-['Noto_Sans_JP:Regular',sans-serif] font-normal gap-[24px] items-start leading-[1.5] relative shrink-0 text-[#6a7282] text-[20px] w-full">
      <p className="relative shrink-0">サイズ: 並盛</p>
      <p className="relative shrink-0">味の種類: 並盛</p>
    </div>
  );
}

function Frame124() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <Frame125 />
      <Frame111 />
    </div>
  );
}

function MinusSquare5() {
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

function PlusSquare5() {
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

function Frame90() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <MinusSquare5 />
      <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center w-[40px] whitespace-pre-wrap">1</p>
      <PlusSquare5 />
    </div>
  );
}

function Frame89() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Noto_Sans_JP:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#4361ee] text-[24px] whitespace-pre-wrap">￥450</p>
      <Frame90 />
    </div>
  );
}

function Frame88() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-h-px min-w-px relative">
      <Frame124 />
      <Frame89 />
    </div>
  );
}

function Frame87() {
  return (
    <div className="bg-white content-stretch flex gap-[16px] items-start relative rounded-[16px] shrink-0 w-full">
      <div className="relative rounded-[8px] shrink-0 size-[138px]">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
          <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
          <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
        </div>
      </div>
      <Frame88 />
    </div>
  );
}

function Frame86() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame87 />
    </div>
  );
}

function LinearEssentionalUiTrashBinMinimalistic6() {
  return (
    <div className="relative shrink-0 size-[30px]" data-name="Linear / Essentional, UI / Trash Bin Minimalistic">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        <g id="Linear / Essentional, UI / Trash Bin Minimalistic">
          <path d={svgPaths.p29444d80} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
          <path d="M25.625 7.5H4.3749" id="Vector_2" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
          <path d={svgPaths.p20865680} id="Vector_3" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
          <path d="M11.875 13.75L12.5 20" id="Vector_4" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
          <path d="M18.125 13.75L17.5 20" id="Vector_5" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Frame127() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Noto_Sans_JP:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#3a3a3a] text-[24px] whitespace-pre-wrap">しょうが焼定食</p>
      <LinearEssentionalUiTrashBinMinimalistic6 />
    </div>
  );
}

function Frame112() {
  return (
    <div className="content-stretch flex font-['Noto_Sans_JP:Regular',sans-serif] font-normal gap-[24px] items-start leading-[1.5] relative shrink-0 text-[#6a7282] text-[20px] w-full">
      <p className="relative shrink-0">サイズ: 並盛</p>
      <p className="relative shrink-0">味の種類: 並盛</p>
    </div>
  );
}

function Frame126() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <Frame127 />
      <Frame112 />
    </div>
  );
}

function MinusSquare6() {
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

function PlusSquare6() {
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

function Frame95() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <MinusSquare6 />
      <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center w-[40px] whitespace-pre-wrap">1</p>
      <PlusSquare6 />
    </div>
  );
}

function Frame94() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Noto_Sans_JP:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#4361ee] text-[24px] whitespace-pre-wrap">￥450</p>
      <Frame95 />
    </div>
  );
}

function Frame93() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-h-px min-w-px relative">
      <Frame126 />
      <Frame94 />
    </div>
  );
}

function Frame92() {
  return (
    <div className="bg-white content-stretch flex gap-[16px] items-start relative rounded-[16px] shrink-0 w-full">
      <div className="relative rounded-[8px] shrink-0 size-[138px]">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
          <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
          <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
        </div>
      </div>
      <Frame93 />
    </div>
  );
}

function Frame91() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame92 />
    </div>
  );
}

function LinearEssentionalUiTrashBinMinimalistic7() {
  return (
    <div className="relative shrink-0 size-[30px]" data-name="Linear / Essentional, UI / Trash Bin Minimalistic">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        <g id="Linear / Essentional, UI / Trash Bin Minimalistic">
          <path d={svgPaths.p29444d80} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
          <path d="M25.625 7.5H4.3749" id="Vector_2" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
          <path d={svgPaths.p20865680} id="Vector_3" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
          <path d="M11.875 13.75L12.5 20" id="Vector_4" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
          <path d="M18.125 13.75L17.5 20" id="Vector_5" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Frame129() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Noto_Sans_JP:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#3a3a3a] text-[24px] whitespace-pre-wrap">しょうが焼定食</p>
      <LinearEssentionalUiTrashBinMinimalistic7 />
    </div>
  );
}

function Frame130() {
  return (
    <div className="content-stretch flex font-['Noto_Sans_JP:Regular',sans-serif] font-normal gap-[24px] items-start leading-[1.5] relative shrink-0 text-[#6a7282] text-[20px] w-full">
      <p className="relative shrink-0">サイズ: 並盛</p>
      <p className="relative shrink-0">味の種類: 並盛</p>
    </div>
  );
}

function Frame128() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <Frame129 />
      <Frame130 />
    </div>
  );
}

function MinusSquare7() {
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

function PlusSquare7() {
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

function Frame100() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0">
      <MinusSquare7 />
      <p className="font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[20px] text-center w-[40px] whitespace-pre-wrap">1</p>
      <PlusSquare7 />
    </div>
  );
}

function Frame99() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full">
      <p className="flex-[1_0_0] font-['Noto_Sans_JP:SemiBold',sans-serif] leading-[1.5] min-h-px min-w-px not-italic relative text-[#4361ee] text-[24px] whitespace-pre-wrap">￥450</p>
      <Frame100 />
    </div>
  );
}

function Frame98() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-h-px min-w-px relative">
      <Frame128 />
      <Frame99 />
    </div>
  );
}

function Frame97() {
  return (
    <div className="bg-white content-stretch flex gap-[16px] items-start relative rounded-[16px] shrink-0 w-full">
      <div className="relative rounded-[8px] shrink-0 size-[138px]">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
          <div className="absolute bg-[#d9d9d9] inset-0 rounded-[8px]" />
          <img alt="" className="absolute max-w-none object-cover rounded-[8px] size-full" src={imgRectangle19} />
        </div>
      </div>
      <Frame98 />
    </div>
  );
}

function Frame96() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame97 />
    </div>
  );
}

function Frame77() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px min-w-px overflow-x-clip overflow-y-auto relative">
      <Frame78 />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 631 1">
            <path d="M0 0.5H631" id="Vector 2" stroke="var(--stroke-0, #E2E2E2)" />
          </svg>
        </div>
      </div>
      <Frame86 />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 631 1">
            <path d="M0 0.5H631" id="Vector 2" stroke="var(--stroke-0, #E2E2E2)" />
          </svg>
        </div>
      </div>
      <Frame91 />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute inset-[-0.5px_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 631 1">
            <path d="M0 0.5H631" id="Vector 2" stroke="var(--stroke-0, #E2E2E2)" />
          </svg>
        </div>
      </div>
      <Frame96 />
    </div>
  );
}

function Group4() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute contents left-[calc(50%-113.96px)] top-[calc(50%-77.06px)]">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[107.232px] left-[calc(50%-113.56px)] top-[calc(50%-58.73px)] w-[96.179px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 96.1791 107.232">
          <path d={svgPaths.p10902570} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[35.993px] left-[calc(50%-146.92px)] top-[calc(50%-44.33px)] w-[31.075px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 31.0745 35.9934">
          <path d={svgPaths.p3873e900} fill="var(--fill-0, #645D5C)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[41.38px] left-[calc(50%-147.29px)] top-[calc(50%-44.34px)] w-[35.75px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 35.75 41.3799">
          <path d={svgPaths.p5b4ab80} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[30.357px] left-[calc(50%-70.84px)] top-[calc(50%-71.18px)] w-[16.18px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.1796 30.357">
          <path d={svgPaths.p3fb4c800} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[34.67px] left-[calc(50%-87.95px)] top-[calc(50%-48.26px)] w-[28.775px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28.7753 34.6698">
          <path d={svgPaths.p3cff3080} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[30.353px] left-[calc(50%-156.3px)] top-[calc(50%-71.19px)] w-[16.18px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.18 30.3527">
          <path d={svgPaths.p2dc83b80} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[36.868px] left-[calc(50%-136.7px)] top-[calc(50%-48.29px)] w-[33.364px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 33.3641 36.8684">
          <path d={svgPaths.p25a434c0} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[62.726px] left-[calc(50%-114.16px)] top-[calc(50%-114.92px)] w-[95.249px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 95.2488 62.7262">
          <path d={svgPaths.p2d098e} fill="var(--fill-0, #3E2723)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[62.894px] left-[calc(50%-114.18px)] top-[calc(50%-117.55px)] w-[100.602px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 100.602 62.8943">
          <path d={svgPaths.p384da280} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[18.027px] left-[calc(50%-115.82px)] top-[calc(50%-95.78px)] w-[82.547px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 82.5465 18.0272">
          <path d={svgPaths.p249e7e80} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[14.405px] left-[calc(50%-111.26px)] top-[calc(50%-88.12px)] w-[91.318px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 91.3183 14.405">
          <path d={svgPaths.p25078400} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[10.599px] left-[calc(50%-89.34px)] top-[calc(50%-122.28px)] w-[23.798px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23.7977 10.5988">
          <path d={svgPaths.p3988b680} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[7.049px] left-[calc(50%-113.1px)] top-[calc(50%-52.18px)] w-[18.041px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.0406 7.0491">
          <path d={svgPaths.p32354000} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[10.534px] left-[calc(50%-112.26px)] top-[calc(50%-66.67px)] w-[7.481px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.48092 10.5342">
          <path d={svgPaths.p28db4c00} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[10.205px] left-[calc(50%-129.8px)] top-[calc(50%-77.32px)] w-[8.503px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.50319 10.2051">
          <path d={svgPaths.p18ca3e60} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[10.205px] left-[calc(50%-96.89px)] top-[calc(50%-77.32px)] w-[8.503px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8.50262 10.2051">
          <path d={svgPaths.p25583200} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function D() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute contents left-[calc(50%-115.51px)] top-[calc(50%+211.19px)]" data-name="d">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[173.855px] left-[calc(50%-115.52px)] top-[calc(50%+72.51px)] w-[153.532px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 153.532 173.855">
          <path d={svgPaths.p395cbe40} fill="var(--fill-0, #FF4A00)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[13.147px] left-[calc(50%-92.03px)] top-[calc(50%+405.46px)] w-[27.172px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.1719 13.1473">
          <path d={svgPaths.p2bdeb600} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[12.99px] left-[calc(50%-134.32px)] top-[calc(50%+405.54px)] w-[27.172px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.1719 12.9899">
          <path d={svgPaths.p3804f200} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[23.504px] left-[calc(50%-147.23px)] top-[calc(50%+402.73px)] w-[9.883px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.88348 23.5037">
          <path d={svgPaths.p36deb500} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[21.612px] left-[calc(50%-120.75px)] top-[calc(50%+403.13px)] w-[5.537px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.53734 21.6123">
          <path d={svgPaths.p13bd9b80} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[23.501px] left-[calc(50%-79.12px)] top-[calc(50%+402.73px)] w-[9.887px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.88683 23.5012">
          <path d={svgPaths.p2e1dd200} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[21.612px] left-[calc(50%-105.6px)] top-[calc(50%+403.13px)] w-[5.537px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.53731 21.6121">
          <path d={svgPaths.p217016c0} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[284.548px] left-[calc(50%-114.3px)] top-[calc(50%+257.26px)] w-[106.359px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 106.359 284.548">
          <path d={svgPaths.p239dae80} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[14.903px] left-[calc(50%-114.13px)] top-[calc(50%-9.76px)] w-[70.599px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 70.5994 14.9031">
          <path d={svgPaths.p3e48980} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[23.635px] left-[calc(50%-138.1px)] top-[calc(50%-23.24px)] w-[19.328px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.3281 23.6347">
          <path d={svgPaths.pca9e500} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[22.168px] left-[calc(50%-92.46px)] top-[calc(50%-23.97px)] w-[15.142px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.1422 22.1676">
          <path d={svgPaths.p16035cf0} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[5.426px] left-[calc(50%-114.58px)] top-[calc(50%+114.72px)] w-[92.902px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 92.9021 5.42597">
          <path d={svgPaths.p22f218f0} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[209.908px] left-[calc(50%-113.47px)] top-[calc(50%+295.59px)] w-[6.041px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.04069 209.908">
          <path d={svgPaths.p3d1880c0} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[289.83px] left-[calc(50%-141.87px)] top-[calc(50%+257.27px)] w-[56.657px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 56.6565 289.83">
          <path d={svgPaths.p3a9ecb00} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[289.827px] left-[calc(50%-86.75px)] top-[calc(50%+257.27px)] w-[56.657px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 56.6569 289.827">
          <path d={svgPaths.pf82500} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[320.455px] left-[calc(50%-113.83px)] top-[calc(50%+142.45px)] w-[128.929px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 128.929 320.455">
          <path d={svgPaths.p13969600} fill="var(--fill-0, #3E2723)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[15.423px] left-[calc(50%-95.22px)] top-[calc(50%+38.5px)] w-[28.638px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28.6376 15.4226">
          <path d={svgPaths.p349a3280} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[20.853px] left-[calc(50%-95.21px)] top-[calc(50%+38.5px)] w-[34.097px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34.0968 20.8531">
          <path d={svgPaths.p32301100} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[164.808px] left-[calc(50%-113.83px)] top-[calc(50%+223.14px)] w-[134.357px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 134.357 164.808">
          <path d={svgPaths.pafb0500} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[134.291px] left-[calc(50%-69.6px)] top-[calc(50%+91.88px)] w-[61.712px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 61.7123 134.291">
          <path d={svgPaths.p264f140} fill="var(--fill-0, #FF4A00)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[133.278px] left-[calc(50%-162.48px)] top-[calc(50%+91.37px)] w-[59.595px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 59.5946 133.278">
          <path d={svgPaths.p126be400} fill="var(--fill-0, #FF4A00)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[48.965px] left-[calc(50%-104.4px)] top-[calc(50%+165.88px)] w-[53.674px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 53.6738 48.9652">
          <path d={svgPaths.pa1a1ef1} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[34.777px] left-[calc(50%-133.32px)] top-[calc(50%+158.99px)] w-[34.769px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34.769 34.7768">
          <path d={svgPaths.p1421aa00} fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[22.436px] left-[calc(50%-109.98px)] top-[calc(50%+150.89px)] w-[28.387px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28.3869 22.4356">
          <path d={svgPaths.p394d2780} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[39.641px] left-[calc(50%-105.51px)] top-[calc(50%+173.21px)] w-[56.853px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 56.8532 39.6407">
          <path d={svgPaths.p12cf4400} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[19.272px] left-[calc(50%-113.65px)] top-[calc(50%+170.63px)] w-[18.828px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.8283 19.2718">
          <path d={svgPaths.p26f53580} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[18.551px] left-[calc(50%-106.57px)] top-[calc(50%+174.98px)] w-[18.268px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.2684 18.5511">
          <path d={svgPaths.p1ac3dc00} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[13.313px] left-[calc(50%-125.69px)] top-[calc(50%+145.56px)] w-[22.404px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.4035 13.313">
          <path d={svgPaths.p32c22380} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[24.13px] left-[calc(50%-143.27px)] top-[calc(50%+165.71px)] w-[20.241px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.2409 24.1295">
          <path d={svgPaths.p3f639d40} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[7.174px] left-[calc(50%-124.98px)] top-[calc(50%+155.91px)] w-[9.643px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.64339 7.17399">
          <path d={svgPaths.p25732900} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[171.364px] left-[calc(50%-69.61px)] top-[calc(50%+76.09px)] w-[67.194px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 67.1944 171.364">
          <path d={svgPaths.p31e3d330} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[51.274px] left-[calc(50%-78.9px)] top-[calc(50%+429.07px)] w-[57.58px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 57.5805 51.2745">
          <path d={svgPaths.p37a32500} fill="var(--fill-0, #645D5C)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[51.274px] left-[calc(50%-147.45px)] top-[calc(50%+429.07px)] w-[57.58px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 57.5805 51.2745">
          <path d={svgPaths.p35bc3700} fill="var(--fill-0, #645D5C)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[56.629px] left-[calc(50%-78.87px)] top-[calc(50%+429.08px)] w-[63.189px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 63.1894 56.6289">
          <path d={svgPaths.p20ac0740} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[56.668px] left-[calc(50%-147.48px)] top-[calc(50%+429.1px)] w-[63.201px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 63.2013 56.6679">
          <path d={svgPaths.p24c39f80} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[169.955px] left-[calc(50%-162.49px)] top-[calc(50%+75.75px)] w-[65.021px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 65.0213 169.955">
          <path d={svgPaths.p3ae7e200} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[47.899px] left-[calc(50%-115.55px)] top-[calc(50%+3.41px)] w-[103.167px]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 103.167 47.8993">
          <path d={svgPaths.p5ca3a80} fill="var(--fill-0, #211715)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Group5() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute contents left-[calc(50%-115.51px)] top-[calc(50%+154.21px)]">
      <Group4 />
      <D />
    </div>
  );
}

function Frame1() {
  return (
    <div className="bg-[#e8ebff] flex-[1_0_0] min-h-px min-w-px overflow-clip relative rounded-[8px] w-full">
      <div className="absolute h-[265px] left-[186px] top-[26px] w-[314px]" data-name="Gemini_Generated_Image_qk82qdqk82qdqk82 1">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[140.44%] left-[-8.76%] max-w-none top-[-20.22%] w-[118.43%]" src={imgGeminiGeneratedImageQk82Qdqk82Qdqk821} />
        </div>
      </div>
      <Group5 />
    </div>
  );
}

function Frame104() {
  return (
    <div className="content-stretch flex font-['Noto_Sans_JP:SemiBold',sans-serif] items-center justify-between leading-[1.5] not-italic relative shrink-0 text-[#3a3a3a] text-[28px] w-full">
      <p className="relative shrink-0">合計</p>
      <p className="relative shrink-0">1,880円</p>
    </div>
  );
}

function Frame103() {
  return (
    <div className="bg-[#f8f9f9] relative rounded-[8px] shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start p-[16px] relative w-full">
        <Frame104 />
      </div>
    </div>
  );
}

function Frame102() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame103 />
    </div>
  );
}

function Frame107() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[32px] items-center justify-end min-h-px min-w-px relative w-full">
      <Frame1 />
      <Frame102 />
    </div>
  );
}

function Frame101() {
  return (
    <div className="bg-white content-stretch flex flex-col h-[648px] items-start relative shrink-0 w-[560px]">
      <Frame107 />
    </div>
  );
}

function Frame121() {
  return (
    <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-full">
      <Frame77 />
      <Frame101 />
    </div>
  );
}

function Frame131() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[500px] shrink-0 size-[42px]">
      <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#4361ee] text-[28px] text-center w-full whitespace-pre-wrap">4</p>
    </div>
  );
}

function Frame105() {
  return (
    <div className="bg-[#4361ee] h-[80px] relative rounded-[8px] shrink-0 w-full">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[16px] items-center justify-center px-[16px] py-[8px] relative size-full">
          <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[28px] text-white">支払いへ</p>
          <Frame131 />
        </div>
      </div>
    </div>
  );
}

function Frame108() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="content-stretch flex flex-col gap-[48px] items-start p-[32px] relative w-full">
        <Frame121 />
        <Frame105 />
      </div>
    </div>
  );
}

function Modal() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start overflow-clip relative rounded-[16px] shrink-0 w-[1287px]" data-name="Modal">
      <Frame />
      <Frame108 />
    </div>
  );
}

function Popup() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[rgba(0,0,0,0.5)] content-stretch flex h-[1080px] items-center justify-center left-[calc(50%+0.5px)] p-[10px] top-1/2 w-[1920px]" data-name="Popup">
      <Modal />
    </div>
  );
}

export default function Component() {
  return (
    <div className="bg-[#f6f6f6] overflow-clip relative rounded-[16px] size-full" data-name="商品選択">
      <Frame61 />
      <Frame48 />
      <Frame75 />
      <Popup />
    </div>
  );
}