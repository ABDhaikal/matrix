const Tugas1a = () => {
  return (
    <div className="flex flex-col items-center justify-center container mx-auto space-y-4">
      <section className="flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mb-4">display soal</h2>
        <div className="flex flex-col items-start w-full bg-red-300 p-10 rounded rounded-4xl text-black">
          <p className="font-bold">
            1. Membaca Input Dalam Bentuk Matriks (dari File csv atau TXT)
          </p>
          <p className="ml-5">Terbatas 2 atau 3 variabel saja</p>
          <p className="ml-5">Asumsi One Unique Solution</p>
          <p className="font-bold">
            2. Menampilkan langkah-langkah proses Substitusi atau Eliminas
          </p>
          <p className="font-bold">
            3. Persamaan ditampilkan dalam bentuk yang mudah dibaca:
          </p>
          <p className="ml-5">-1x ditulis –x saja</p>
          <p className="ml-5">1x ditulis x saja</p>
          <p className="ml-5">X + -Y ditulis X – Y saja</p>
        </div>
      </section>

      <section className="flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mb-4">bagian input matriks</h2>
      
        <p>kalau manual memilih berapa variabel</p>
        <div className="grid grid-cols-3 gap-4">
          <button className="bg-blue-500 text-white py-2 px-4 rounded">2 Variabel</button>
          <button className="bg-blue-500 text-white py-2 px-4 rounded">3 Variabel</button>
          <button className="bg-blue-500 text-white py-2 px-4 rounded">input file</button>
        </div>
        <div>
          display matriks yang sudah diinput, bisa edit juga kalau salah input, nanti ada tombol submit untuk proses langkah-langkahnya
        </div>

        <div className="grid grid-cols-3 gap-4">
          <h3 className=" text-2xl">submit :</h3>
          <div className="bg-blue-500 text-white py-2 px-4 rounded">subtitusi</div>
          <div className="bg-blue-500 text-white py-2 px-4 rounded">eliminasi</div>
        </div>
      </section>

      <section className="flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mb-4">bagian langkah</h2>
      </section>
    </div>
  );
};

export default Tugas1a;
