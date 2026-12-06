import type { ReactNode } from "react";
import ContentsLink from "./ContentsLink";

const themes = {
    indigo: { accent: "bg-indigo-600", badge: "bg-indigo-50 text-indigo-600", link: "text-indigo-700" },
    sky: { accent: "bg-sky-600", badge: "bg-sky-50 text-sky-600", link: "text-sky-800" },
};

type LessonHeaderProps = {
    title: string;
    icon: ReactNode;
    awardIcon: string;
    theme: keyof typeof themes;
    stages: string[];
    activeStage: number;
    onStageChange: (stage: number) => void;
    score: number;
};

export default function LessonHeader({
    title, icon, awardIcon, theme, stages, activeStage, onStageChange, score,
}: LessonHeaderProps) {
    const colors = themes[theme];

    return (
        <header className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
            <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-3">
                <div className="flex items-center gap-3">
                    <div aria-hidden="true" className={`flex size-10 items-center justify-center rounded-xl text-xl font-extrabold text-white shadow-md ${colors.accent}`}>
                        {icon}
                    </div>
                    <div>
                        <span className={`rounded-md px-2 py-0.5 text-xs font-bold uppercase tracking-wider ${colors.badge}`}>Математика • 5 клас НУШ</span>
                        <h1 className="text-lg font-extrabold leading-tight text-slate-800 sm:text-xl">{title}</h1>
                    </div>
                </div>
                <ContentsLink color={colors.link} />
                <div className="flex items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-1.5">
                    <span aria-hidden="true" className="text-xl">{awardIcon}</span>
                    <div>
                        <div className="text-xs font-medium text-amber-800">Твої бали</div>
                        <div className="font-extrabold text-amber-600" aria-live="polite">{score} / 100</div>
                    </div>
                </div>
            </div>
            <nav aria-label="Етапи уроку" className="mx-auto flex max-w-5xl gap-2 overflow-x-auto px-4 py-2">
                {stages.map((stage, index) => (
                    <button key={stage} type="button" onClick={() => onStageChange(index)}
                        aria-current={activeStage === index ? "step" : undefined}
                        className={`whitespace-nowrap rounded-xl px-4 py-2 text-sm font-semibold transition ${activeStage === index ? `${colors.accent} text-white` : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>
                        {stage}
                    </button>
                ))}
            </nav>
        </header>
    );
}
