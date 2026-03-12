"use client";
import Link from "next/link";
import DisplayMatrix from "./components/DisplayMatrix";
import InputMatrix from "./components/InputMatrix";
import { useState } from "react";

export default function Home() {
  const matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ];
  const [newMatrix, setNewMatrix] = useState(matrix);
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-center">
        <h1 className="text-2xl font-bold mb-4">TUGAS 1</h1>
        <DisplayMatrix matrix={newMatrix} />
        <InputMatrix matrix={newMatrix} onChange={(newMatrix) => setNewMatrix(newMatrix)} numCols={3} numRows={3} />
        <button className="mt-4 p-2 bg-blue-500 text-white rounded hover:bg-blue-600">
          <Link href="/tugas1a">tugas 1a</Link>
        </button>
      </main>
    </div>
  );
}
