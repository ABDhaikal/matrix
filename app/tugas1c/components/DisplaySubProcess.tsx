import DisplayMatrix from "@/app/components/DisplayMatrix";

const dummyMatrix = [
  [1, 2, 3],
  [0, 1, 4],
  [5, 6, 0],
];

const dummySubMatrix = [
  [1, 4],
  [6, 0],
];

const DisplaySubProcess = () => {
  return (
    <section className="flex flex-col items-start w-full space-y-4 bg-[#fae894] border-5 rounded-4xl border-[#413014] shadow-black/30  shadow-[-8px_8px_0px_0px] p-8  text-black">
      <h2 className="font-bold text-2xl ">Result :</h2>
      <div className="flex gap-2">
        <p className=" text-xl"> Matrix :</p>
        <DisplayMatrix matrix={dummyMatrix} />
      </div>

      <div className=" space-y-2">
        <p className=" text-xl">Calculation :</p>
        <div className="pl-4">
          <div className="flex gap-2 items-center">
            1 × <DisplayMatrix matrix={dummySubMatrix} />
            <span className="font-bold text-2xl">+</span>
            2 × <DisplayMatrix matrix={dummySubMatrix} />
            <span className="font-bold text-2xl">+</span>
            3 × <DisplayMatrix matrix={dummySubMatrix} />
          </div>
          <p> result = 1 X 4 = 4</p>
        </div>
      </div>
      <div className=" space-y-2 w-full">
        <p className=" text-xl">Subresult :</p>
        {/* accordion for each subresult */}
        <div className="pl-4 w-full flex">
          <div className="flex flex-col items-start  space-y-4 bg-white/20 border-2 rounded-xl border-[#413014] shadow-black/30 w-full p-4  text-black"></div>
        </div>
      </div>
      <div className=" space-y-2">
        <p className=" text-xl">Result :</p>
        <div className="pl-4">
          <p> Determinan = 4</p>
        </div>
      </div>
    </section>
  );
};

export default DisplaySubProcess;
