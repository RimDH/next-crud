import EditTopicForm from "@/components/EditTopicForm";

const getTopicById = async (id) => {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/topics/${id}`, {
            cache: "no-store",
        });

        if (!res.ok) throw new Error("Failed to fetch topic");

        const data = await res.json();
        return data;
    } catch (err) {
        console.error(err);
        return null;
    }
};

export default async function EditTopic(props) {
    const { id } = await props.params; // <-- FIX
    const { topic } = await getTopicById(id);



    const { title, description } = await topic;

    return <EditTopicForm id={id} title={title} description={description} />;
}
