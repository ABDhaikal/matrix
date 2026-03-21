import Link from "next/link";
import BasicButon from "./components/BasicButon";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-center py-32 px-16  dark:bg-black sm:items-center">
        <h1 className="text-5xl font-bold mb-4 text-center">TUGAS 1 <br /> Haikal Abdurrahman</h1>
        <div className=" flex gap-4 ">
        <BasicButon>
          <Link href="/tugas1a">tugas 1a</Link>
        </BasicButon>
        <BasicButon>
          <Link href="/tugas1b">tugas 1b</Link>
        </BasicButon>
        <BasicButon>
          <Link href="/tugas1c">tugas 1c</Link>
        </BasicButon>
        <BasicButon>
          <Link href="/tugas1d">tugas 1d</Link>
        </BasicButon>
        <BasicButon>
          <Link href="/tugas1e">tugas 1e</Link>
        </BasicButon>
        </div>
      </main>
    </div>
  );
}
