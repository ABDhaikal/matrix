const Soal1c = () => {
  return (
    <section className="flex flex-col items-center justify-center">
      <h2 className="text-2xl font-bold mb-4">TUGAS 1C: PROGRAM DETERMINAN MATRIKS</h2>
      <div className="flex flex-col items-start w-full bg-[#dfa100] border-5 border-[#413014] shadow-black/30  shadow-[-8px_8px_0px_0px] p-8 rounded-4xl text-black">
        <p className="font-bold">
          1. Membaca Input Dalam Bentuk Matriks (dari File csv atau TXT)
        </p>
        <p className="ml-5">Sampai 10 variabel</p>
        <p className="font-bold">
          2. Mampu menghitung Determinan dari suatu Matriks
        </p>

        <p className="font-bold">Hint:</p>
        <p className="ml-5">Laplace Expansion</p>
        <p className="ml-5">Recursive Function</p>
      </div>
    </section>
  );
};

export default Soal1c;
