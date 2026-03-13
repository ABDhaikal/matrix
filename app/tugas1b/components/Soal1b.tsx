const Soal1b = () => {
  return (
    <section className="flex flex-col items-center justify-center">
      <h2 className="text-2xl font-bold mb-4">
        TUGAS 1A: PROGRAM SISTEM PERSAMAAN LINIER
      </h2>

      <div className="flex flex-col items-start w-full bg-[#dfa100] border-5 border-[#413014] shadow-black/30  shadow-[-8px_8px_0px_0px] p-8 rounded-4xl text-black">
        <p className="font-bold">
          1. Membaca Input Dalam Bentuk Matriks (dari File csv atau TXT)
        </p>
        <p className="ml-5">Terbatas 2 atau 3 variabel saja</p>
        <p className="ml-5">Asumsi One Unique Solution</p>
        <p className="ml-5">Dapat menyimpan 2 Buah Matriks: A dan B</p>
        <p className="ml-5">Hint: Array 2 Dimensi</p>
        <p className="font-bold">2. Mampu menampilkan kedua Matriks A dan B</p>
        <p className="font-bold">
          3. Mampu melakukan proses penjumlahan, pengurangan, perkalian scalar
          dengan suatu input, dan perkalian Matriks
        </p>
        <p className="font-bold">
          4. Mampu melakukan operasi di atas baik A ke B ataupun B ke A
        </p>
        <p className="font-bold">
          5. Menampilkan pesan Error yang terjadi jika operasi tidak dapat
          dilakukan
        </p>
      </div>
    </section>
  );
};

export default Soal1b;
