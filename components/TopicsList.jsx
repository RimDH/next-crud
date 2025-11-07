import Link from "next/link";
import RemoveBtn from "./RemoveBtn";
import { HiPencilAlt } from "react-icons/hi";

const getTopics = async () => {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/topics`, {
            cache: "no-store",
        });

        if (!res.ok) {
            throw new Error("Failed to fetch topics");
        }

        const data = await res.json();
        return data.topics;
    } catch (error) {
        console.error("Error fetching topics:", error);
        return [];
    }
}

export default async function TopicsList() {
    const topics = await getTopics();
    return (
        <>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {topics.map((topic) => (
                    <div
                        key={topic._id}
                        className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-200 flex justify-between items-start"
                    >
                        <div>
                            <h2 className="font-semibold text-xl text-slate-800">{topic.title}</h2>
                            <p className="text-slate-600 mt-2 text-sm leading-relaxed">
                                {topic.description}
                            </p>
                        </div>
                        <div className="flex gap-3 items-center">
                            <RemoveBtn id={topic._id} />
                            <Link
                                href={`/editTopic/${topic._id}`}
                                className="text-blue-500 hover:text-blue-600 transition-colors"
                            >
                                <HiPencilAlt size={22} />
                            </Link>
                        </div>
                    </div>
                ))}
            </div>


        </>
    );
}