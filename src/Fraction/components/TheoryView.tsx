import type { Dispatch, SetStateAction } from "react";
import { BookOpen, Minus, Plus, Rocket } from "lucide-react";
import FractionPie from "./FractionPie";

type TheoryViewProps = {
	demoNum: number;
	demoDen: number;
	setDemoNum: Dispatch<SetStateAction<number>>;
	setDemoDen: Dispatch<SetStateAction<number>>;
	onBack: () => void;
	onStart: () => void;
};

export default function TheoryView({ demoNum, demoDen, setDemoNum, setDemoDen, onBack, onStart }: TheoryViewProps) {
	return (
		<div className="bg-white rounded-3xl shadow-xl overflow-hidden max-w-2xl w-full border-b-8 border-indigo-600 animate-in slide-in-from-right duration-300">
			<div className="bg-indigo-600 p-6 text-white flex justify-between items-center">
				<h2 className="text-2xl font-bold flex items-center gap-2">
					<BookOpen /> Лабораторія Дробів
				</h2>
				<button
					onClick={onBack}
					className="bg-white/20 px-4 py-2 rounded-xl hover:bg-white/30 font-bold transition"
				>
					Назад
				</button>
			</div>

			<div className="p-6 md:p-8 space-y-8 overflow-y-auto max-h-[75vh]">
				{/* Interactive Sandbox with Fraction Line */}
				<section className="bg-indigo-50 p-6 rounded-3xl border-2 border-indigo-100 shadow-inner">
					<h3 className="text-xl font-black text-indigo-900 mb-4 flex items-center gap-2">
						🛰️ Конструктор Дробу
					</h3>
					<div className="flex flex-col md:flex-row items-center justify-around gap-8">
						<div className="flex flex-col items-center gap-4">
							<div className="flex items-center gap-4">
								<div className="flex flex-col gap-1">
									<button
										onClick={() => setDemoNum((prev) => prev + 1)}
										className="p-1 bg-white rounded shadow hover:bg-indigo-100 text-indigo-600"
									>
										<Plus size={16} />
									</button>
									<button
										onClick={() => setDemoNum((prev) => Math.max(0, prev - 1))}
										className="p-1 bg-white rounded shadow hover:bg-indigo-100 text-indigo-600"
									>
										<Minus size={16} />
									</button>
								</div>

								<div className="flex flex-col items-center min-w-[70px]">
									<span className="text-5xl font-black text-indigo-600 mb-1 leading-none">
										{demoNum}
									</span>
									<div className="w-full h-1.5 bg-indigo-900 rounded-full my-1 shadow-sm"></div>
									<span className="text-5xl font-black text-slate-700 mt-1 leading-none">
										{demoDen}
									</span>
								</div>

								<div className="flex flex-col gap-1">
									<button
										onClick={() => setDemoDen((prev) => Math.min(prev + 1, 32))}
										className="p-1 bg-slate-200 rounded shadow hover:bg-slate-300 text-slate-700"
									>
										<Plus size={16} />
									</button>
									<button
										onClick={() => setDemoDen((prev) => Math.max(1, prev - 1))}
										className="p-1 bg-slate-200 rounded shadow hover:bg-slate-300 text-slate-700"
									>
										<Minus size={16} />
									</button>
								</div>
							</div>
							<div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2 bg-white px-2 py-1 rounded border">
								Керуй чисельником та знаменником
							</div>
						</div>

						<div className="flex flex-col items-center">
							<div className="p-4 bg-white rounded-full shadow-lg border-4 border-indigo-100">
								<FractionPie
									numerator={demoNum}
									denominator={demoDen}
									size={130}
									color={demoNum > demoDen ? "text-orange-500" : "text-emerald-500"}
								/>
							</div>
							<div
								className={`mt-4 px-4 py-1.5 rounded-xl font-black text-sm shadow-sm border-2 ${demoNum > demoDen ? "bg-orange-50 text-orange-700 border-orange-200" : demoNum === demoDen ? "bg-indigo-50 text-indigo-700 border-indigo-200" : "bg-emerald-50 text-emerald-700 border-emerald-200"}`}
							>
								{demoNum > demoDen ? "НЕПРАВИЛЬНИЙ" : demoNum === demoDen ? "ДОРІВНЮЄ 1" : "ПРАВИЛЬНИЙ"}
							</div>
						</div>
					</div>
				</section>

				{/* Text Theory */}
				<section className="space-y-6 text-slate-700 leading-relaxed">
					<div>
						<h3 className="text-xl font-bold text-indigo-900 border-b-2 border-indigo-100 pb-2 mb-4">
							1. Поняття звичайного дробу
						</h3>
						<p className="mb-2">
							Записи виду <span className="font-bold text-indigo-600">a/b</span> називають звичайними
							дробами.
						</p>
						<ul className="space-y-3 list-none pl-0">
							<li className="flex items-start gap-2">
								<div className="mt-1.5 w-2 h-2 rounded-full bg-indigo-400 shrink-0"></div>
								<p>
									<span className="font-bold text-indigo-900">Чисельник (a)</span> — пишеться над
									рискою. Показує, скільки рівних частин взяли.
								</p>
							</li>
							<li className="flex items-start gap-2">
								<div className="mt-1.5 w-2 h-2 rounded-full bg-indigo-400 shrink-0"></div>
								<p>
									<span className="font-bold text-indigo-900">Знаменник (b)</span> — пишеться під
									рискою. Показує, на скільки рівних частин поділили ціле.
								</p>
							</li>
							<li className="flex items-start gap-2 border-l-4 border-indigo-200 pl-4 py-1 bg-indigo-50/50 rounded-r-lg">
								<p className="font-medium italic text-indigo-800">«Риска дробу — це знак ділення».</p>
							</li>
						</ul>
					</div>

					<div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 shadow-sm">
						<h3 className="text-xl font-bold text-indigo-900 mb-4">2. Правильні та неправильні дроби</h3>
						<div className="grid md:grid-cols-2 gap-4 text-sm">
							<div className="bg-white p-5 rounded-2xl shadow-sm border-t-4 border-emerald-500">
								<p className="font-black text-emerald-700 mb-2 uppercase tracking-tight text-xs">
									Правильний (a &lt; b)
								</p>
								<p className="leading-relaxed">
									Чисельник менший за знаменник. Дріб <span className="underline">менший за 1</span>.
								</p>
							</div>
							<div className="bg-white p-5 rounded-2xl shadow-sm border-t-4 border-orange-500">
								<p className="font-black text-orange-700 mb-2 uppercase tracking-tight text-xs">
									Неправильний (a ≥ b)
								</p>
								<p className="leading-relaxed">
									Чисельник більший або рівний знаменнику. Дріб{" "}
									<span className="underline">не менший за 1</span>.
								</p>
							</div>
						</div>
					</div>

					<div>
						<h3 className="text-xl font-bold text-indigo-900 border-b-2 border-indigo-100 pb-2 mb-4">
							3. Дії з однаковими знаменниками
						</h3>
						<div className="p-6 bg-gradient-to-r from-indigo-600 to-indigo-800 text-white rounded-3xl shadow-lg relative overflow-hidden">
							<div className="relative z-10 font-bold text-lg italic text-center">
								«Знаменник залишаємо той самий, а чисельники додаємо або віднімаємо».
							</div>
							<Rocket className="absolute -right-4 -bottom-4 text-white/10 w-24 h-24" />
						</div>
					</div>
				</section>
			</div>

			<div className="p-6 bg-slate-50 text-center border-t">
				<button
					onClick={onStart}
					className="bg-indigo-600 text-white py-4 px-12 rounded-2xl font-black text-xl hover:bg-indigo-700 transition shadow-md active:scale-95"
				>
					Приступити до випробувань
				</button>
			</div>
		</div>
	);
}
