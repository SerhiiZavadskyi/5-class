import { useState } from "react";
import { Trophy, ArrowRight, Check, X, Star, AlertTriangle } from "lucide-react";
import MainMenu from "./components/MainMenu";
import TheoryView from "./components/TheoryView";
import { quests } from "./quests";
import ContentsLink from "../lessons/ContentsLink";

export default function Fraction() {
	return (
		<>
			<nav aria-label="Навігація уроку" className="sticky top-0 z-50 border-b border-slate-200 bg-white">
				<div className="mx-auto max-w-2xl px-4 py-3">
					<ContentsLink />
				</div>
			</nav>
			<FractionQuest />
		</>
	);
}

function FractionQuest() {
	const [view, setView] = useState<"menu" | "theory" | "quiz">("menu");
	const [currentLevel, setCurrentLevel] = useState(0);
	const [answers, setAnswers] = useState<Partial<Record<number, string>>>({});
	const [gameCompleted, setGameCompleted] = useState(false);
	const [demoNum, setDemoNum] = useState(3);
	const [demoDen, setDemoDen] = useState(8);

	const currentQuest = quests[currentLevel];
	const selectedOption = answers[currentQuest.id];
	const showFeedback = selectedOption !== undefined;
	const isCorrect = selectedOption === currentQuest.correct;
	const score = quests.filter((quest) => answers[quest.id] === quest.correct).length;

	function handleAnswer(optionId: string) {
		setAnswers((previous) => previous[currentQuest.id] === undefined
			? { ...previous, [currentQuest.id]: optionId }
			: previous);
	}

	function nextLevel() {
		if (currentLevel < quests.length - 1) {
			setCurrentLevel(currentLevel + 1);
		} else {
			setGameCompleted(true);
		}
	}

	if (view === "menu")
		return (
			<div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
				<MainMenu onStart={() => setView("quiz")} onTheory={() => setView("theory")} />
			</div>
		);
	if (view === "theory")
		return (
			<div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
				<TheoryView demoNum={demoNum} demoDen={demoDen} setDemoNum={setDemoNum} setDemoDen={setDemoDen}
					onBack={() => setView("menu")} onStart={() => setView("quiz")} />
			</div>
		);

	if (gameCompleted) {
		return (
			<div className="min-h-screen bg-indigo-50 flex items-center justify-center p-4 font-sans animate-in zoom-in duration-500">
				<div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-10 text-center border-t-8 border-yellow-400">
					<Trophy className="w-28 h-28 mx-auto text-yellow-400 mb-6 drop-shadow-md" />
					<h2 className="text-4xl font-black text-indigo-900 mb-2">ГЕРОЙ ГАЛАКТИКИ!</h2>
					<p className="text-slate-500 mb-8 text-xl">
						Курс кадета завершено на {Math.round((score / quests.length) * 100)}%
					</p>
					<div className="bg-slate-50 rounded-2xl p-4 mb-8 text-indigo-900 font-black text-2xl border-2 border-indigo-100">
						{score} / {quests.length} ПРАВИЛЬНО
					</div>
					<button
						onClick={() => {
							setView("menu");
							setGameCompleted(false);
							setCurrentLevel(0);
							setAnswers({});
						}}
						className="w-full py-5 bg-indigo-600 text-white rounded-2xl hover:bg-indigo-700 transition font-black text-xl shadow-lg"
					>
						Повернутись на базу
					</button>
				</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-slate-100 py-8 px-4 font-sans text-slate-800">
			<div className="max-w-2xl mx-auto">
				<div className="bg-white rounded-2xl shadow-sm p-4 mb-6 flex justify-between items-center border border-slate-200">
					<button
						onClick={() => setView("menu")}
						className="text-indigo-600 font-bold hover:bg-indigo-50 px-3 py-1 rounded-lg transition flex items-center gap-1"
					>
						← Меню
					</button>
					<div className="flex flex-col items-center">
						<span className="font-black text-indigo-900 tracking-wider uppercase text-xs">
							Місія {currentLevel + 1} з {quests.length}
						</span>
						<div className="flex gap-1 mt-1">
							{quests.map((quest, i) => (
								<div
									key={quest.id}
									className={`w-2.5 h-1.5 rounded-full transition-colors ${i <= currentLevel ? "bg-indigo-500" : "bg-slate-200"}`}
								></div>
							))}
						</div>
					</div>
					<div className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full font-black flex items-center gap-1 shadow-sm border border-yellow-200">
						<Star size={14} fill="currentColor" /> {score}
					</div>
				</div>

				<div className="bg-white rounded-3xl shadow-xl overflow-hidden border-b-8 border-indigo-200 animate-in slide-in-from-bottom-8 duration-500">
					<div className="p-8 md:p-12">
						<div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-2xl mb-8">
							<p className="text-slate-700 italic text-lg leading-relaxed">"{currentQuest.context}"</p>
						</div>

						<div className="flex flex-col items-center mb-10">
							{currentQuest.visual && (
								<div className="mb-8 p-8 bg-slate-50 rounded-3xl border border-slate-200 w-full flex justify-center transform hover:scale-105 transition-transform duration-300">
									{currentQuest.visual}
								</div>
							)}
							<h3 className="text-2xl md:text-3xl font-black text-center text-slate-800 leading-tight">
								{currentQuest.question}
							</h3>
						</div>

						<div className="grid gap-4">
							{currentQuest.options.map((option) => (
								<button
									key={option.id}
									onClick={() => !showFeedback && handleAnswer(option.id)}
									disabled={showFeedback}
									className={`p-5 rounded-2xl border-2 text-left transition-all flex items-center justify-between group
                    ${
						showFeedback && option.id === currentQuest.correct
							? "bg-green-100 border-green-500 text-green-900 shadow-inner"
							: showFeedback && option.id === selectedOption
								? "bg-red-100 border-red-500 text-red-900"
								: "bg-white border-slate-200 hover:border-indigo-400 hover:bg-indigo-50 shadow-sm active:scale-95"
					}`}
								>
									<span className="font-black text-2xl">{option.label}</span>
									{showFeedback && option.id === currentQuest.correct && (
										<Check className="text-green-600 w-8 h-8 animate-in zoom-in" />
									)}
									{showFeedback &&
										option.id === selectedOption &&
										option.id !== currentQuest.correct && (
											<X className="text-red-600 w-8 h-8 animate-in shake" />
										)}
									{!showFeedback && (
										<ArrowRight className="text-slate-200 group-hover:text-indigo-400 transition-colors" />
									)}
								</button>
							))}
						</div>
					</div>

					{showFeedback && (
						<div
							className={`p-8 border-t-4 animate-in fade-in slide-in-from-bottom-4 duration-300 ${isCorrect ? "bg-green-50 border-green-200" : "bg-red-50 border-red-200"}`}
						>
							<div className="flex items-start gap-5 mb-6">
								<div
									className={`p-3 rounded-2xl ${isCorrect ? "bg-green-200 text-green-700" : "bg-red-200 text-red-700"}`}
								>
									{isCorrect ? <Check size={32} /> : <AlertTriangle size={32} />}
								</div>
								<div className="flex-1">
									<h4
										className={`font-black text-2xl mb-2 ${isCorrect ? "text-green-900" : "text-red-900"}`}
									>
										{isCorrect ? "ВІРНО!" : "МАЙЖЕ ВДАЛО..."}
									</h4>
									<p className="text-slate-700 text-lg leading-relaxed">{currentQuest.explanation}</p>
								</div>
							</div>
							<button
								onClick={nextLevel}
								className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-black text-2xl hover:bg-indigo-700 transition flex items-center justify-center gap-3 shadow-lg"
							>
								{currentLevel < quests.length - 1 ? "Далі" : "Фінал місії"} <ArrowRight size={28} />
							</button>
						</div>
					)}
				</div>
			</div>
		</div>
	);
};
