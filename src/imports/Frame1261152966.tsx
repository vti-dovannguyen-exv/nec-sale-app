function Frame5() {
  return (
    <div className="content-stretch flex items-center justify-between leading-[1.5] relative shrink-0 text-[24px] w-full">
      <p className="font-['Noto_Sans_JP:Regular',sans-serif] font-normal relative shrink-0 text-[#6a7282]">小計</p>
      <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] not-italic relative shrink-0 text-[#3a3a3a]">1,800円</p>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex items-center justify-between leading-[1.5] relative shrink-0 text-[24px] w-full">
      <p className="font-['Noto_Sans_JP:Regular',sans-serif] font-normal relative shrink-0 text-[#6a7282]">消費税(10%)</p>
      <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] not-italic relative shrink-0 text-[#3a3a3a]">180円</p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex items-center justify-between leading-[1.5] relative shrink-0 text-[24px] w-full">
      <p className="font-['Noto_Sans_JP:Regular',sans-serif] font-normal relative shrink-0 text-[#6a7282]">割引</p>
      <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] not-italic relative shrink-0 text-[#3a3a3a]">100円</p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex font-['Noto_Sans_JP:SemiBold',sans-serif] items-center justify-between leading-[1.5] not-italic relative shrink-0 text-[#3a3a3a] text-[28px] w-full">
      <p className="relative shrink-0">合計</p>
      <p className="relative shrink-0">1,880円</p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="bg-[#f8f9f9] relative rounded-[16px] shrink-0 w-full">
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[16px] relative w-full">
        <Frame5 />
        <Frame />
        <Frame1 />
        <div className="h-0 relative shrink-0 w-full">
          <div className="absolute inset-[-1px_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 398 2">
              <path d="M0 1H398" id="Vector 2" stroke="var(--stroke-0, #CCCCCC)" strokeDasharray="2 2" strokeWidth="2" />
            </svg>
          </div>
        </div>
        <Frame3 />
      </div>
    </div>
  );
}

function Frame7() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center px-[24px] py-[8px] relative rounded-[8px] self-stretch shrink-0">
      <div aria-hidden="true" className="absolute border-2 border-[#ccc] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[#3a3a3a] text-[28px]">取消</p>
    </div>
  );
}

function Frame9() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[500px] shrink-0 size-[42px]">
      <p className="font-['Noto_Sans_JP:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#4361ee] text-[28px] text-center w-full whitespace-pre-wrap">4</p>
    </div>
  );
}

function Frame6() {
  return (
    <div className="bg-[#4361ee] flex-[1_0_0] h-[80px] min-h-px min-w-px relative rounded-[8px]">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[16px] items-center justify-center px-[16px] py-[8px] relative size-full">
          <p className="font-['Noto_Sans_JP:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[28px] text-white">支払いへ</p>
          <Frame9 />
        </div>
      </div>
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full">
      <Frame7 />
      <Frame6 />
    </div>
  );
}

export default function Frame4() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative size-full">
      <Frame2 />
      <Frame8 />
    </div>
  );
}