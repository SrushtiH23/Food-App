"use client";

import { useState } from "react";

export default function HabitsPage() {
    const [habits, setHabits] = useState(["Workout", "Drink Water"]);

    return (
        <div className="min-h-screen bg-gray-900 text-white p-8">
            <h1 className="text-3xl font-bold mb-6">Habits</h1>

            <div className="space-y-4">
                {habits.map((habit, i) => (
                    <div key={i} className="bg-gray-800 p-4 rounded-xl">
                        {habit}
                    </div>
                ))}
            </div>
        </div>
    );
}