import { BookOpen, Rocket } from "lucide-react";

export default function MainMenu({ onStart, onTheory }: { onStart: () => void; onTheory: () => void }) {
	return (
		<div className="text-center p-8 bg-white rounded-3xl shadow-xl border-4 border-indigo-100 max-w-md w-full animate-in zoom-in duration-300">
			<div className="bg-indigo-600 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl ring-8 ring-indigo-50">
				<Rocket className="text-white w-12 h-12" />
			</div>
			<h1 className="text-4xl font-black text-indigo-900 mb-2">Космічна Академія</h1>
			<p className="text-slate-500 mb-10 text-lg">Стань майстром дробів та врятуй галактику!</p>
			<div className="flex flex-col gap-4">
				<button
					onClick={onStart}
					className="py-5 px-6 bg-indigo-600 text-white rounded-2xl font-bold text-2xl hover:bg-indigo-700 transition transform hover:scale-105 active:scale-95 shadow-lg flex items-center justify-center gap-3"
				>
					🚀 Почати квест (10 місій)
				</button>
				<button
					onClick={onTheory}
					className="py-5 px-6 bg-white text-indigo-600 border-2 border-indigo-600 rounded-2xl font-bold text-xl hover:bg-indigo-50 transition flex items-center justify-center gap-3"
				>
					<BookOpen size={24} /> Довідник з теорією
				</button>
			</div>
		</div>
	);
}
