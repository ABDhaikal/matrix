const Soal1a = () => {
  return (
    <section className="flex flex-col items-center justify-center">
      <h2 className="text-2xl font-bold mb-4">TUGAS 1A: PROGRAM SISTEM PERSAMAAN LINIER</h2>

      <div className="flex flex-col items-start w-full bg-[#dfa100] border-5 border-[#413014] shadow-black/30  shadow-[-8px_8px_0px_0px] p-8 rounded-4xl text-black">
        <p className="font-bold">
          1. Membaca Input Dalam Bentuk Matriks (dari File csv atau TXT)
        </p>
        <p className="ml-5">Terbatas 2 atau 3 variabel saja</p>
        <p className="ml-5">Asumsi One Unique Solution</p>
        <p className="font-bold">
          2. Menampilkan langkah-langkah proses Substitusi atau Eliminasi
        </p>
        <p className="font-bold">
          3. Persamaan ditampilkan dalam bentuk yang mudah dibaca:
        </p>
        <p className="ml-5">-1x ditulis –x saja</p>
        <p className="ml-5">1x ditulis x saja</p>
        <p className="ml-5">X + -Y ditulis X – Y saja</p>
      </div>
    </section>
  );
};

export default Soal1a;
