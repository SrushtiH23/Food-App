"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Activity, Apple, Zap, Camera, Home } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockData = [
  { name: 'Mon', calories: 2100 },
  { name: 'Tue', calories: 1950 },
  { name: 'Wed', calories: 2050 },
  { name: 'Thu', calories: 2300 },
  { name: 'Fri', calories: 1800 },
  { name: 'Sat', calories: 2400 },
  { name: 'Sun', calories: 2200 },
];

export default function Dashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
    } else {
      setLoading(false);
    }
  }, [router]);

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 p-6 flex flex-col gap-8">
        <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-blue-500">CraveShift</div>
        <nav className="flex flex-col gap-4 flex-1">

          <button
            onClick={() => router.push("/dashboard")}
            className="flex items-center gap-3 text-gray-600 dark:text-gray-300 hover:text-green-500 transition-colors"
          >
            <Home size={20} /> Dashboard
          </button>

          <button
            onClick={() => router.push("/meals")}
            className="flex items-center gap-3 text-gray-600 dark:text-gray-300 hover:text-green-500 transition-colors"
          >
            <Apple size={20} /> Meals
          </button>

          <button
            onClick={() => router.push("/habits")}
            className="flex items-center gap-3 text-gray-600 dark:text-gray-300 hover:text-green-500 transition-colors"
          >
            <Activity size={20} /> Habits
          </button>

        </nav>
        <button onClick={() => { localStorage.removeItem("token"); router.push("/"); }} className="text-red-500 text-left">Logout</button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Welcome back!</h1>
          <button className="flex items-center gap-2 bg-gradient-to-r from-green-400 to-blue-500 text-white px-4 py-2 rounded-full shadow-lg hover:opacity-90 transition-opacity">
            <Camera size={18} /> Log Meal
          </button>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-green-100 text-green-600 rounded-xl"><Zap size={24} /></div>
              <div>
                <div className="text-sm text-gray-500">Daily Calories</div>
                <div className="text-2xl font-bold">1,850 <span className="text-sm font-normal text-gray-400">/ 2,000</span></div>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 text-blue-600 rounded-xl"><Apple size={24} /></div>
              <div>
                <div className="text-sm text-gray-500">Protein</div>
                <div className="text-2xl font-bold">120g <span className="text-sm font-normal text-gray-400">/ 150g</span></div>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-100 text-purple-600 rounded-xl"><Activity size={24} /></div>
              <div>
                <div className="text-sm text-gray-500">Habit Streak</div>
                <div className="text-2xl font-bold">12 Days</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
            <h2 className="text-xl font-bold mb-6 text-gray-800 dark:text-white">Calorie Trend</h2>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mockData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Line type="monotone" dataKey="calories" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
            <h2 className="text-xl font-bold mb-6 text-gray-800 dark:text-white">AI Recommendations</h2>
            <div className="flex flex-col gap-4">
              <div className="p-4 bg-gradient-to-r from-blue-50 to-green-50 dark:from-gray-700 dark:to-gray-700 rounded-xl border border-blue-100 dark:border-gray-600">
                <h3 className="font-semibold text-gray-800 dark:text-white mb-1">Salmon Avocado Bowl</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">High in Omega-3s to reduce stress.</p>
                <div className="mt-3 flex gap-3 text-xs text-gray-500">
                  <span>600 kcal</span>
                  <span>35g protein</span>
                </div>
              </div>
              <div className="p-4 bg-gradient-to-r from-blue-50 to-green-50 dark:from-gray-700 dark:to-gray-700 rounded-xl border border-blue-100 dark:border-gray-600">
                <h3 className="font-semibold text-gray-800 dark:text-white mb-1">Protein Oat Smoothie</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Quick post-workout recovery.</p>
                <div className="mt-3 flex gap-3 text-xs text-gray-500">
                  <span>350 kcal</span>
                  <span>30g protein</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
