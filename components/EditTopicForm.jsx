"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
export default function EditTopicForm({ id, title, description }) {
    const [newTitle, setNewTitle] = useState(title);
    const [newDescription, setNewDescription] = useState(description);
    const router = useRouter();
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/topics/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    title: newTitle, description: newDescription,
                }),
            });

            if (!res.ok) {
                throw new Error("Failed to update topic");
            }

            const data = await res.json();
            console.log(data.message);
            // router.refresh();
            router.push('/');
            // Optionally, redirect or show a success message here
        } catch (err) {
            console.error(err);
            // Optionally, show an error message here
        }
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4 border rounded border-slate-300">
            <h1 className="text-2xl font-bold mb-4">Edit Topic</h1>
            <div className="mb-4">
                <label className="block mb-2 font-semibold" htmlFor="title">
                    Title
                </label>
                <input
                    onChange={(e) => setNewTitle(e.target.value)}
                    value={newTitle}
                    className="w-full p-2 border rounded border-slate-300"
                    type="text"
                    id="title"
                    name="title"
                    required
                />
            </div>
            <div className="mb-4">
                <label className="block mb-2 font-semibold" htmlFor="description">
                    Description
                </label>
                <textarea
                    onChange={(e) => setNewDescription(e.target.value)}
                    value={newDescription}
                    className="w-full p-2 border rounded border-slate-300"
                    id="description"
                    name="description"
                    rows="4"
                    required
                ></textarea>
            </div>
            <button
                className="bg-blue-500 text-white px-4 py-2 rounded"
                type="submit" >
                Edit Topic
            </button>
        </form>
    );
}
