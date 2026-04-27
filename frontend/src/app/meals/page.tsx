"use client";

import { useState } from "react";

export default function MealsPage() {
    const [title, setTitle] = useState("");

    const addMeal = async () => {
        const token = localStorage.getItem("token");

        await fetch("http://localhost:8000/meals/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
                title,
                calories: 400,
                protein: 25,
                carbs: 30,
                fat: 10
            }),
        });

        alert("Meal Added");
        setTitle("");
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white p-8">
            <h1 className="text-3xl font-bold mb-6">Meals</h1>

            <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Meal name"
                className="p-3 text-black rounded mr-3"
            />

            <button
                onClick={addMeal}
                className="bg-green-500 px-4 py-3 rounded"
            >
                Add Meal
            </button>
        </div>
    );
}