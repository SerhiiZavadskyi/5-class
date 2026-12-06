import { useState, type ReactNode } from "react";
import Feedback from "./Feedback";

type Question = {
    id: string;
    q: string;
    options: string[];
    correct: number;
};

export default function LessonQuiz({ questions, award, children }: {
    questions: Question[];
    award: (id: string) => void;
    children: ReactNode;
}) {
    const [answers, setAnswers] = useState<Partial<Record<string, number>>>({});
    const complete = questions.every(({ id }) => answers[id] !== undefined);

    return (
        <>
            <div className="space-y-6">
                {questions.map((question) => (
                    <QuizQuestion key={question.id} question={question} selected={answers[question.id]}
                        onAnswer={(option) => {
                            setAnswers((previous) => ({ ...previous, [question.id]: option }));
                            if (option === question.correct) award(question.id);
                        }} />
                ))}
            </div>
            {complete && children}
        </>
    );
}

function QuizQuestion({ question, selected, onAnswer }: {
    question: Question;
    selected?: number;
    onAnswer: (option: number) => void;
}) {
    const correct = selected === question.correct;

    return (
        <fieldset className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <legend className="px-1 font-bold">{question.q}</legend>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {question.options.map((option, index) => {
                    let color = "border-slate-300 bg-white enabled:hover:border-slate-500";
                    if (selected !== undefined && index === question.correct) {
                        color = "border-emerald-500 bg-emerald-100 text-emerald-800";
                    } else if (selected === index) {
                        color = "border-rose-500 bg-rose-100 text-rose-800";
                    }
                    return (
                        <button type="button" key={option} disabled={selected !== undefined} aria-pressed={selected === index}
                            className={`rounded-xl border px-3 py-2.5 font-bold ${color}`} onClick={() => onAnswer(index)}>
                            {option}
                        </button>
                    );
                })}
            </div>
            <Feedback result={selected === undefined ? undefined : {
                correct,
                message: correct ? "✅ Точно в ціль! (+10 балів)" : `❌ Неправильно. Правильна відповідь: ${question.options[question.correct]}.`,
            }} />
        </fieldset>
    );
}
