
"use client";
import { HiOutlineTrash } from "react-icons/hi";
import { useRouter } from "next/navigation";
export default function RemoveBtn({ id }) {
    const router = useRouter();
    const handleDelete = async () => {
        const confirmDelete = confirm("Are you sure you want to delete this topic?");
        if (!confirmDelete) return;
        try {
            const res = await fetch(
                `${process.env.NEXT_PUBLIC_BASE_URL}/api/topics?id=${id}`,
                {
                    method: "DELETE",
                }
            );

            if (!res.ok) {
                throw new Error("Failed to delete topic");
            }
            router.refresh();

            // Optionally, you can add some UI feedback here, like removing the topic from the list
            // or showing a success message.
        } catch (error) {
            console.error("Error deleting topic:", error);
            // Optionally, show an error message to the user
        }
    };
    return (
        <button onClick={handleDelete} className="text-red-500 ">
            <HiOutlineTrash size={24} />
        </button>
    );
}