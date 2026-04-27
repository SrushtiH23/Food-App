import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      <div className="z-10 max-w-5xl w-full items-center justify-center font-mono text-sm flex flex-col gap-8">
        <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">CraveShift</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 text-center max-w-2xl">
          The AI that predicts your cravings and intercepts them before you slip. Achieve your nutrition goals with smart recommendations and effortless tracking.
        </p>
        <div className="flex gap-4">
          <Link href="/login" className="px-6 py-3 rounded-full bg-white text-green-600 font-semibold shadow-lg hover:shadow-xl transition-all">Login</Link>
          <Link href="/signup" className="px-6 py-3 rounded-full bg-gradient-to-r from-green-400 to-blue-500 text-white font-semibold shadow-lg hover:shadow-xl transition-all">Sign Up</Link>
        </div>
      </div>
    </main>
  );
}
