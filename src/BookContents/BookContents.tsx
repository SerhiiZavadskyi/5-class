import { Link } from "react-router-dom";

type LessonLink = { path: string; title: string };

export default function BookContents({ lessons }: { lessons: LessonLink[] }) {
	return (
		<main className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
			<h1 className="text-4xl font-bold mb-8">Зміст</h1>
			<ul className="w-full max-w-md bg-white rounded-lg shadow-md p-6 space-y-4">
				{lessons.map(({ path, title }) => (
					<li key={path}>
						<Link to={path} className="block p-4 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
							{title}
						</Link>
					</li>
				))}
			</ul>
		</main>
	);
}
