import svgPaths from "./svg-bpd9d8qmou";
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

function Frame18() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full">
      <Frame />
      <p className="flex-[1_0_0] font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[1.5] min-h-px min-w-px relative text-[#3a3a3a] text-[28px] whitespace-pre-wrap">注文リスト</p>
    </div>
  );
}

function Frame44() {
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
      <Frame44 />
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

function Frame17() {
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

function Frame16() {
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
      <Frame16 />
    </div>
  );
}

function Frame39() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start opacity-0 relative shrink-0 w-full">
      <Frame17 />
      <Frame6 />
    </div>
  );
}

function Frame45() {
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
      <Frame45 />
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

function Frame19() {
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

function Frame21() {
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
      <Frame21 />
    </div>
  );
}

function Frame42() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start opacity-0 relative shrink-0 w-full">
      <Frame19 />
      <Frame8 />
    </div>
  );
}

function Frame46() {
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
      <Frame46 />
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

function Frame22() {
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

function Frame23() {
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
      <Frame23 />
    </div>
  );
}

function Frame40() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start opacity-0 relative shrink-0 w-full">
      <Frame22 />
      <Frame10 />
    </div>
  );
}

function Frame47() {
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
      <Frame47 />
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

function Frame24() {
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

function Frame25() {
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
      <Frame25 />
    </div>
  );
}

function Frame41() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start opacity-0 relative shrink-0 w-full">
      <Frame24 />
      <Frame12 />
    </div>
  );
}

function Frame20() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px min-w-px overflow-x-clip overflow-y-auto relative w-full">
      <Frame39 />
      <div className="h-0 relative shrink-0 w-full">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
          <path d="M0 0H430" id="Vector 2" opacity="0" stroke="var(--stroke-0, #E2E2E2)" />
        </svg>
      </div>
      <Frame42 />
      <div className="h-0 relative shrink-0 w-full">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
          <path d="M0 0H430" id="Vector 2" opacity="0" stroke="var(--stroke-0, #E2E2E2)" />
        </svg>
      </div>
      <Frame40 />
      <div className="h-0 relative shrink-0 w-full">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
          <path d="M0 0H430" id="Vector 2" opacity="0" stroke="var(--stroke-0, #E2E2E2)" />
        </svg>
      </div>
      <Frame41 />
    </div>
  );
}

function Frame28() {
  return (
    <div className="content-stretch flex font-['Noto_Sans_JP:SemiBold',sans-serif] items-center justify-between leading-[1.5] not-italic relative shrink-0 text-[#3a3a3a] text-[28px] w-full">
      <p className="relative shrink-0">合計</p>
      <p className="relative shrink-0">0円</p>
    </div>
  );
}

function Frame27() {
  return (
    <div className="bg-[#f8f9f9] relative rounded-[16px] shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start p-[16px] relative w-full">
        <Frame28 />
      </div>
    </div>
  );
}

function Frame30() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center px-[24px] py-[8px] relative rounded-[8px] self-stretch shrink-0">
      <div aria-hidden="true" className="absolute border-2 border-[#ccc] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[28px]">取消</p>
    </div>
  );
}

function Frame48() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[500px] shrink-0 size-[42px]">
      <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#4361ee] text-[28px] text-center w-full whitespace-pre-wrap">0</p>
    </div>
  );
}

function Frame31() {
  return (
    <div className="bg-[#4361ee] flex-[1_0_0] h-[80px] min-h-px min-w-px opacity-65 relative rounded-[8px]">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[16px] items-center justify-center px-[16px] py-[8px] relative size-full">
          <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[28px] text-white">支払いへ</p>
          <Frame48 />
        </div>
      </div>
    </div>
  );
}

function Frame36() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full">
      <Frame30 />
      <Frame31 />
    </div>
  );
}

function Frame26() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
      <Frame27 />
      <Frame36 />
    </div>
  );
}

function Frame43() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[32px] items-start min-h-px min-w-px relative w-full">
      <Frame20 />
      <Frame26 />
    </div>
  );
}

function Frame37() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[32px] h-[1080px] items-start left-[calc(75%+2px)] px-[24px] py-[32px] shadow-[0px_2px_12px_0px_rgba(24,24,24,0.1)] top-0 w-[478px]">
      <Frame18 />
      <Frame43 />
    </div>
  );
}

function Popup() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[rgba(0,0,0,0.3)] content-stretch flex h-[291px] items-end left-[calc(50%+0.75px)] px-[24px] py-[16px] rounded-[12px] top-[calc(50%+0.17px)] w-[328px]" data-name="Popup">
      <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[69px] relative shrink-0 text-[46px] text-white">弁当</p>
    </div>
  );
}

function Frame49() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[21px] h-full items-center min-h-px min-w-px relative">
      <div className="flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[12px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle20} />
      </div>
      <Popup />
    </div>
  );
}

function Popup1() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[rgba(0,0,0,0.3)] content-stretch flex h-[291px] items-end left-[calc(50%+0.25px)] px-[24px] py-[16px] rounded-[12px] top-[calc(50%+0.17px)] w-[328px]" data-name="Popup">
      <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[69px] relative shrink-0 text-[46px] text-white">丼もの</p>
    </div>
  );
}

function Frame52() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[21px] h-full items-center min-h-px min-w-px relative">
      <div className="flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[12px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle21} />
      </div>
      <Popup1 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex gap-[24px] h-[290.667px] items-start justify-end relative shrink-0 w-full">
      <Frame49 />
      <Frame52 />
    </div>
  );
}

function Frame50() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-h-px min-w-px relative">
      <div className="flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[12px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle22} />
      </div>
    </div>
  );
}

function Popup2() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[rgba(0,0,0,0.3)] content-stretch flex h-[291px] items-end left-[calc(50%+1.25px)] px-[24px] py-[16px] rounded-[12px] top-[calc(50%+0.5px)] w-[328px]" data-name="Popup">
      <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[69px] relative shrink-0 text-[46px] text-white">冷凍食品</p>
    </div>
  );
}

function Frame51() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[21px] h-full items-center min-h-px min-w-px relative">
      <div className="flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[12px]">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[12px]">
          <img alt="" className="absolute max-w-none object-cover rounded-[12px] size-full" src={imgRectangle20} />
          <img alt="" className="absolute max-w-none object-cover rounded-[12px] size-full" src={imgRectangle23} />
        </div>
      </div>
      <Popup2 />
    </div>
  );
}

function Popup3() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[rgba(0,0,0,0.3)] content-stretch flex h-[291px] items-end left-[calc(50%-175.5px)] px-[24px] py-[16px] rounded-[12px] top-[calc(50%+0.5px)] w-[328px]" data-name="Popup">
      <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[69px] relative shrink-0 text-[46px] text-white">麵種</p>
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex gap-[24px] h-[290.667px] items-center justify-end relative shrink-0 w-full">
      <Frame50 />
      <Frame51 />
      <Popup3 />
    </div>
  );
}

function Frame57() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-h-px min-w-px relative">
      <Frame13 />
      <Frame14 />
    </div>
  );
}

function Popup4() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[rgba(0,0,0,0.3)] content-stretch flex h-[291px] items-end left-[calc(50%+0.75px)] px-[24px] py-[16px] rounded-[12px] top-[calc(50%+0.17px)] w-[328px]" data-name="Popup">
      <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[69px] relative shrink-0 text-[46px] text-white">おにぎり</p>
    </div>
  );
}

function Frame53() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[21px] h-full items-center min-h-px min-w-px relative">
      <div className="flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[12px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle24} />
      </div>
      <Popup4 />
    </div>
  );
}

function Popup5() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[rgba(0,0,0,0.3)] content-stretch flex h-[291px] items-end left-[calc(50%+1.25px)] px-[24px] py-[16px] rounded-[12px] top-[calc(50%+0.17px)] w-[328px]" data-name="Popup">
      <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[69px] relative shrink-0 text-[46px] text-white">定食</p>
    </div>
  );
}

function Frame55() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[21px] h-full items-center min-h-px min-w-px relative">
      <div className="flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[12px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle25} />
      </div>
      <Popup5 />
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex gap-[24px] h-[290.667px] items-start justify-end relative shrink-0 w-full">
      <Frame53 />
      <Frame55 />
    </div>
  );
}

function Frame58() {
  return (
    <div className="content-stretch flex flex-[1_0_0] h-full items-center min-h-px min-w-px relative">
      <div className="flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[12px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle22} />
      </div>
    </div>
  );
}

function Popup6() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[rgba(0,0,0,0.3)] content-stretch flex h-[291px] items-end left-[calc(50%+0.25px)] px-[24px] py-[16px] rounded-[12px] top-[calc(50%-0.17px)] w-[328px]" data-name="Popup">
      <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[69px] relative shrink-0 text-[46px] text-white">デザート</p>
    </div>
  );
}

function Frame59() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[21px] h-full items-center min-h-px min-w-px relative">
      <div className="flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[12px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle26} />
      </div>
      <Popup6 />
    </div>
  );
}

function Popup7() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[rgba(0,0,0,0.3)] content-stretch flex h-[291px] items-end left-[calc(50%+0.75px)] px-[24px] py-[16px] rounded-[12px] top-[calc(50%-0.17px)] w-[328px]" data-name="Popup">
      <p className="flex-[1_0_0] font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[69px] min-h-px min-w-px relative text-[46px] text-white whitespace-pre-wrap">季節限定メニュー</p>
    </div>
  );
}

function Frame60() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex gap-[21px] h-[290.667px] items-center left-[calc(50%-175.5px)] top-[calc(50%+0.5px)] w-[328.5px]">
      <div className="flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[12px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle27} />
      </div>
      <Popup7 />
    </div>
  );
}

function Frame33() {
  return (
    <div className="content-stretch flex gap-[24px] h-[290.667px] items-center justify-end relative shrink-0 w-full">
      <Frame58 />
      <Frame59 />
      <Frame60 />
    </div>
  );
}

function Frame54() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-h-px min-w-px relative">
      <Frame15 />
      <Frame33 />
    </div>
  );
}

function Frame56() {
  return (
    <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full">
      <Frame57 />
      <Frame54 />
    </div>
  );
}

function Popup8() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[rgba(0,0,0,0.3)] content-stretch flex h-[291px] items-end left-[calc(50%+0.75px)] px-[24px] py-[16px] rounded-[12px] top-[calc(50%-0.17px)] w-[328px]" data-name="Popup">
      <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[69px] relative shrink-0 text-[46px] text-white">スナック</p>
    </div>
  );
}

function Frame61() {
  return (
    <div className="content-stretch flex gap-[21px] h-[290.667px] items-center relative shrink-0 w-[328.5px]">
      <div className="flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[12px]">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle28} />
      </div>
      <Popup8 />
    </div>
  );
}

function Popup9() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[rgba(0,0,0,0.3)] content-stretch flex h-[291px] items-end left-[calc(50%+1.25px)] px-[24px] py-[16px] rounded-[12px] top-[calc(50%-0.17px)] w-[328px]" data-name="Popup">
      <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[69px] relative shrink-0 text-[46px] text-white">飲み物</p>
    </div>
  );
}

function Frame62() {
  return (
    <div className="content-stretch flex gap-[21px] h-[290.667px] items-center relative shrink-0 w-[328.5px]">
      <div className="flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[12px]">
        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[12px]">
          <img alt="" className="absolute h-[109.2%] left-[-11.12%] max-w-none top-0 w-[133.48%]" src={imgRectangle29} />
        </div>
      </div>
      <Popup9 />
    </div>
  );
}

function Frame34() {
  return (
    <div className="content-stretch flex gap-[24px] h-[290.667px] items-center relative shrink-0 w-full">
      <Frame61 />
      <Frame62 />
    </div>
  );
}

function Frame32() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start overflow-clip relative shrink-0 w-full">
      <Frame56 />
      <Frame34 />
    </div>
  );
}

function Frame29() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[32px] overflow-clip top-[128px] w-[1386px]">
      <Frame32 />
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

function Frame35() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center px-[24px] py-[8px] relative rounded-[8px] shrink-0 size-[64px]">
      <div aria-hidden="true" className="absolute border-2 border-[#ccc] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <ArrowLeft />
    </div>
  );
}

function Frame63() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0">
      <Frame35 />
      <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[32px] text-center">商品選択</p>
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

function DatePickerInputBasic() {
  return (
    <div className="bg-white h-[64px] relative rounded-[8px] shrink-0 w-full" data-name="DatePicker Input / Basic">
      <div aria-hidden="true" className="absolute border-2 border-[#ccc] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[16px] items-center px-[16px] py-[12px] relative size-full">
          <div className="pointer-events-none relative rounded-[4px] shrink-0 size-[42px]" data-name="image 18">
            <img alt="" className="absolute inset-0 max-w-none object-cover rounded-[4px] size-full" src={imgImage18} />
            <div aria-hidden="true" className="absolute border border-[#ccc] border-solid inset-0 rounded-[4px]" />
          </div>
          <p className="flex-[1_0_0] font-['Noto_Sans_JP:Medium',sans-serif] font-medium leading-[1.7] min-h-px min-w-px relative text-[#3a3a3a] text-[18px] whitespace-pre-wrap">Japanese</p>
          <CaretDown />
        </div>
      </div>
    </div>
  );
}

function Input() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[64px] items-start relative shrink-0 w-[239px]" data-name="Input">
      <DatePickerInputBasic />
    </div>
  );
}

function Frame38() {
  return (
    <div className="absolute content-stretch flex items-center justify-between left-0 px-[32px] py-[16px] top-0 w-[1442px]">
      <div aria-hidden="true" className="absolute border-[#ccc] border-b border-solid inset-0 pointer-events-none" />
      <Frame63 />
      <Input />
    </div>
  );
}

export default function Option() {
  return (
    <div className="bg-[#f6f6f6] overflow-clip relative rounded-[16px] size-full" data-name="商品選択 - option 1">
      <Frame37 />
      <Frame29 />
      <Frame38 />
    </div>
  );
}