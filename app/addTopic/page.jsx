"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";


export default function AddTopic() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const router = useRouter();     
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title || !description) {
            alert("Please fill in all fields");
            return;
        }
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/topics`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ title, description }),
            });

            if (!res.ok) {
                throw new Error("Failed to add topic");
            }

            // Clear form fields after successful submission
            setTitle("");
            setDescription("");
           router.push("/"); // Navigate back to home or topics list
        } catch (error) {
            console.error("Error adding topic:", error);
            alert("Error adding topic");
        }
    };
    return (
        <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4 border rounded border-slate-300">
            <h1 className="text-2xl font-bold mb-4">Add New Topic</h1>
            <div className="mb-4">
                <label className="block mb-2 font-semibold" htmlFor="title">
                    Title
                </label>
                <input
                    onChange={(e) => setTitle(e.target.value)}
                    value={title}
                    className="w-full p-2 border rounded border-slate-300"
                    type="text"
                    id="title"
                    name="title"
                    required />
            </div>
            <div className="mb-4">
                <label className="block mb-2 font-semibold" htmlFor="description">
                    Description
                </label>
                <textarea
                    onChange={(e) => setDescription(e.target.value)}
                    value={description}
                    className="w-full p-2 border rounded border-slate-300"
                    id="description"
                    name="description"
                    rows="4"
                    required
                ></textarea>
            </div>
            <button
                className="bg-blue-500 text-white px-4 py-2 rounded"
                type="submit"
            >
                Add Topic
            </button>
        </form>
    );
}