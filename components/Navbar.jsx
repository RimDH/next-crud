import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="flex justify-between items-center bg-slate-900 p-4 rounded-b-xl shadow-md mb-10">
            <Link
                href="/"
                className="text-white text-lg font-semibold tracking-wide hover:text-blue-400 transition-colors"
            >
                Main List
            </Link>
            <Link
                href="/addTopic"
                className="bg-blue-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-600 transition-colors"
            >
                + Add Topic
            </Link>
        </nav>

    );
}