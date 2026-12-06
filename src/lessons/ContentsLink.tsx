import { Link } from "react-router-dom";

export default function ContentsLink({ color = "text-indigo-700" }: { color?: string }) {
    return <Link to="/" className={`text-sm font-semibold hover:underline ${color}`}>← До змісту</Link>;
}
