import imgGeminiGeneratedImageQk82Qdqk82Qdqk821 from "figma:asset/a3839e676d7b42c2dc13e7c771046b59db5cf2a9.png";

function Frame() {
  return (
    <div className="bg-[#e8ebff] flex-[1_0_0] min-h-px min-w-px overflow-clip relative rounded-[8px] w-full">
      <div className="absolute h-[308px] left-[97px] top-[117px] w-[365px]" data-name="Gemini_Generated_Image_qk82qdqk82qdqk82 1">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[140.44%] left-[-8.76%] max-w-none top-[-20.22%] w-[118.43%]" src={imgGeminiGeneratedImageQk82Qdqk82Qdqk821} />
        </div>
      </div>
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
    <div className="bg-[#f8f9f9] relative rounded-[8px] shrink-0 w-full">
      <div className="content-stretch flex flex-col items-start p-[16px] relative w-full">
        <Frame3 />
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
      <Frame2 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[32px] items-center justify-end min-h-px min-w-px relative w-full">
      <Frame />
      <Frame4 />
    </div>
  );
}

export default function Frame1() {
  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full">
      <Frame5 />
    </div>
  );
}