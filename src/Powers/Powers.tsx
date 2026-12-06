import { Fragment, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";

const stages = [
    "1. Досліджуємо (Лабораторія)",
    "2. Правила та Секрети",
    "3. Тренажер обчислень",
    "4. Порядок дій та Задачі",
    "5. Фінальний бліц",
];

const trainerTasks = [
    {
        id: 'tr1',
        expr: <>7<sup>2</sup></>,
        ans: 49,
        hint: '7 у квадраті — це 7 · 7.'
    },
    {
        id: 'tr2',
        expr: <>4<sup>3</sup></>,
        ans: 64,
        hint: '4 у кубі — це 4 · 4 · 4 = 16 · 4.'
    },
    {
        id: 'tr3',
        expr: <>10<sup>4</sup></>,
        ans: 10000,
        hint: '10 у 4-му степені — це одиниця і 4 нулі!'
    },
    {
        id: 'tr4',
        expr: <>1<sup>25</sup> + 0<sup>10</sup></>,
        ans: 1,
        hint: 'Одиниця в будь-якому степені дорівнює 1, а нуль у натуральному степені — 0.'
    }
];

const quizQuestions = [
    {
        id: 'q1',
        q: '1. Як правильно записати добуток 6 · 6 · 6 · 6 · 6 у вигляді степеня?',
        options: ['5⁶', '6⁵', '6 · 5', '30'],
        correct: 1
    },
    {
        id: 'q2',
        q: '2. Чому дорівнює значення виразу 2 · 5²?',
        options: ['100', '20', '50', '25'],
        correct: 2
    }
];

const stepTasks = [
    {
        id: "step1",
        title: "🧮 Завдання 1 (Порядок дій)",
        color: "text-xs font-bold text-sky-600 uppercase",
        prompt: <>Обчисли значення виразу: <span className="text-lg font-black text-sky-700 bg-white px-2.5 py-0.5 rounded-lg border border-slate-200">4<sup>2</sup> + 3<sup>3</sup></span></>,
        label: "Введи відповідь",
        answer: 43,
        explanation: "4² = 16, а 3³ = 27. Додаємо: 16 + 27 = 43.",
    },
    {
        id: "step2",
        title: "🎯 Завдання 2 (Увага на дужки!)",
        color: "text-xs font-bold text-indigo-600 uppercase",
        prompt: <>Обчисли значення виразу: <span className="text-lg font-black text-indigo-700 bg-white px-2.5 py-0.5 rounded-lg border border-slate-200">(10 − 6)<sup>3</sup> : 8</span></>,
        label: "Введи відповідь",
        answer: 8,
        explanation: "Спочатку дія в дужках: 10 − 6 = 4. Далі підносимо до куба: 4³ = 64. І ділимо: 64 : 8 = 8.",
    },
    {
        id: "step3",
        title: "🧊 Завдання 3 (Життєва задача НУШ)",
        color: "text-xs font-bold text-emerald-600 uppercase",
        prompt: <>Сашко складає великий куб із маленьких кубиків зі стороною 1 см. Ребро великого куба дорівнює <b>5 см</b>. Скільки всього маленьких кубиків використав Сашко?</>,
        label: "Кількість кубиків",
        answer: 125,
        explanation: "Кількість кубиків дорівнює об’єму куба: 5³ = 5 · 5 · 5 = 125 кубиків.",
    },
];

type Result = { correct: boolean; message: string };

export default function Powers() {
    const [tab, setTab] = useState(0);
    const [earned, setEarned] = useState(() => new Set<string>());
    const [trap, setTrap] = useState<Result>();
    const [quizAnswers, setQuizAnswers] = useState<Partial<Record<number, number>>>({});
    const [mood, setMood] = useState("");
    const score = earned.size * 10;

    function award(id: string) {
        setEarned((previous) => previous.has(id) ? previous : new Set([...previous, id]));
    }

    function switchTab(index: number) {
        setTab(index);
        window.scrollTo({ top: 0 });
    }

    function checkTrapQuiz(correct: boolean) {
        setTrap({
            correct,
            message: correct
                ? "✅ Точно! 2³ = 2 · 2 · 2 = 8. (+10 балів)"
                : "❌ Обережно! Показник 3 означає, що число 2 взяли множником тричі: 2 · 2 · 2.",
        });
        if (correct) award("trap");
    }

    return (
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
            <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
                <div className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center font-black text-xl shadow-md">
                            a<sup className="text-xs ml-0.5">n</sup>
                        </div>
                        <div>
                            <span className="text-xs font-bold uppercase tracking-wider text-sky-600 bg-sky-50 px-2 py-0.5 rounded-md">Математика • 5 клас НУШ</span>
                            <h1 className="text-lg sm:text-xl font-extrabold text-slate-800 leading-tight">Степінь числа</h1>
                        </div>
                    </div>

                    <Link to="/" className="text-sm font-semibold text-sky-800 hover:underline">← До змісту</Link>
                    <div className="flex items-center gap-3 bg-amber-50 border border-amber-200 px-4 py-1.5 rounded-2xl">
                        <span className="text-xl">🏆</span>
                        <div>
                            <div className="text-xs text-amber-800 font-medium">Твої бали</div>
                            <div className="text-base font-extrabold text-amber-600">{score} / 100</div>
                        </div>
                    </div>
                </div>

                <nav aria-label="Етапи уроку" className="mx-auto flex max-w-5xl gap-2 overflow-x-auto px-4 py-2">
                    {stages.map((stage, index) => (
                        <button key={stage} onClick={() => switchTab(index)} aria-current={tab === index ? "step" : undefined}
                            className={`whitespace-nowrap rounded-xl px-4 py-2 text-sm font-semibold transition ${tab === index ? "bg-sky-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>
                            {stage}
                        </button>
                    ))}
                </nav>
            </header>

            <main className="grow max-w-5xl w-full mx-auto px-4 py-6">

                <section hidden={tab !== 0} className="space-y-6">
                    <div className="bg-linear-to-r from-sky-600 to-indigo-600 rounded-3xl p-6 sm:p-8 text-white shadow-lg">
                        <h2 className="text-2xl sm:text-3xl font-extrabold mb-2">Коротка форма запису множення! 🚀</h2>
                        <p className="text-sky-100 text-base sm:text-lg max-w-2xl">
                            Ти вже знаєш, що суму однакових доданків можна замінити множенням: <b>5 + 5 + 5 + 5 = 5 · 4</b>. А як коротко записати добуток однакових множників: <b>5 · 5 · 5 · 5</b>? Для цього в математиці придумали <b>степінь</b>!
                        </p>
                    </div>

                    <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
                        <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                            <span>🔬</span> Інтерактивний конструктор степеня
                        </h3>

                        <PowerLab />

                        <div className="mt-6 flex justify-end">
                            <button onClick={() => switchTab(1)} className="bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 px-6 rounded-xl shadow-md transition-all flex items-center gap-2">
                                Далі: Вивчаємо правила <span>→</span>
                            </button>
                        </div>
                    </div>
                </section>

                <section hidden={tab !== 1} className="space-y-6">
                    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
                        <h2 className="text-2xl font-extrabold text-slate-800 mb-6 flex items-center gap-2">
                            <span>📘</span> Як влаштований степінь числа?
                        </h2>

                        <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 mb-6 shadow-lg flex flex-col sm:flex-row items-center justify-around gap-6">
                            <div className="text-center">
                                <div className="text-6xl sm:text-7xl font-black tracking-wider">
                                    <span className="text-sky-400">a</span><sup className="text-rose-400 text-4xl sm:text-5xl">n</sup>
                                </div>
                                <div className="text-xs text-slate-400 mt-2">Степінь числа</div>
                            </div>

                            <div className="space-y-3 text-sm sm:text-base max-w-md">
                                <div className="bg-white/10 p-3.5 rounded-2xl border-l-4 border-sky-400">
                                    <b className="text-sky-300">a — основа степеня:</b> показує, <i>яке саме</i> число множать саме на себе.
                                </div>
                                <div className="bg-white/10 p-3.5 rounded-2xl border-l-4 border-rose-400">
                                    <b className="text-rose-300">n — показник степеня:</b> показує, <i>скільки разів</i> число взяли множником.
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                            <div className="bg-indigo-50 border border-indigo-200 p-5 rounded-2xl">
                                <div className="text-2xl font-black text-indigo-700 mb-1">a<sup>2</sup> = a · a</div>
                                <h4 className="font-bold text-indigo-900 mb-1">Квадрат числа</h4>
                                <p className="text-xs sm:text-sm text-indigo-800">
                                    Другий степінь називають <b>квадратом</b>, бо площа квадрата зі стороною <i>a</i> дорівнює <i>a<sup>2</sup></i>.
                                </p>
                            </div>

                            <div className="bg-purple-50 border border-purple-200 p-5 rounded-2xl">
                                <div className="text-2xl font-black text-purple-700 mb-1">a<sup>3</sup> = a · a · a</div>
                                <h4 className="font-bold text-purple-900 mb-1">Куб числа</h4>
                                <p className="text-xs sm:text-sm text-purple-800">
                                    Третій степінь називають <b>кубом</b>, бо об'єм куба з ребром <i>a</i> дорівнює <i>a<sup>3</sup></i>.
                                </p>
                            </div>

                            <div className="bg-amber-50 border border-amber-200 p-5 rounded-2xl">
                                <div className="text-2xl font-black text-amber-700 mb-1">a<sup>1</sup> = a</div>
                                <h4 className="font-bold text-amber-900 mb-1">Перший степінь</h4>
                                <p className="text-xs sm:text-sm text-amber-800">
                                    Перший степінь будь-якого числа дорівнює <b>самому цьому числу</b> (наприклад, 7<sup>1</sup> = 7).
                                </p>
                            </div>
                        </div>

                        <div className="bg-rose-50 border-2 border-rose-200 rounded-2xl p-5">
                            <h4 className="font-bold text-rose-900 mb-2 flex items-center gap-2">
                                <span>🚨</span> Пастка №1! Не плутай степінь із множенням!
                            </h4>
                            <p className="text-rose-800 text-sm mb-4">
                                Дуже часто учні помиляються і пишуть, що <b>2<sup>3</sup> = 6</b> (бо 2 · 3 = 6). А чому насправді дорівнює <b>2<sup>3</sup></b>?
                            </p>
                            <div className="flex flex-wrap gap-3">
                                <button onClick={() => checkTrapQuiz(false)} className="px-5 py-2.5 rounded-xl bg-white border border-rose-300 hover:bg-rose-100 font-bold text-sm transition">
                                    6 (бо 2 + 2 + 2)
                                </button>
                                <button onClick={() => checkTrapQuiz(true)} className="px-5 py-2.5 rounded-xl bg-white border border-rose-300 hover:bg-rose-100 font-bold text-sm transition">
                                    8 (бо 2 · 2 · 2)
                                </button>
                                <button onClick={() => checkTrapQuiz(false)} className="px-5 py-2.5 rounded-xl bg-white border border-rose-300 hover:bg-rose-100 font-bold text-sm transition">
                                    9 (бо 3 · 3)
                                </button>
                            </div>
                            <Feedback result={trap} />
                        </div>

                        <div className="mt-6 flex flex-wrap justify-between gap-2">
                            <button onClick={() => switchTab(0)} className="text-slate-600 hover:text-slate-900 font-semibold py-3 px-4 rounded-xl transition">
                                ← Назад
                            </button>
                            <button onClick={() => switchTab(2)} className="bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 px-6 rounded-xl shadow-md transition-all flex items-center gap-2">
                                До тренажера <span>→</span>
                            </button>
                        </div>
                    </div>
                </section>

                <section hidden={tab !== 2} className="space-y-6">
                    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
                        <div className="mb-6">
                            <h2 className="text-2xl font-extrabold text-slate-800">🎯 Тренажер обчислень</h2>
                            <p className="text-slate-500 text-sm">Обчисли значення степеня (+10 балів за кожне правильне завдання)</p>
                        </div>

                        <Trainer award={award} />

                        <div className="mt-6 flex flex-wrap justify-between gap-2">
                            <button onClick={() => switchTab(1)} className="text-slate-600 hover:text-slate-900 font-semibold py-3 px-4 rounded-xl transition">
                                ← Назад
                            </button>
                            <button onClick={() => switchTab(3)} className="bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 px-6 rounded-xl shadow-md transition-all flex items-center gap-2">
                                Порядок дій та Задачі <span>→</span>
                            </button>
                        </div>
                    </div>
                </section>

                <section hidden={tab !== 3} className="space-y-6">
                    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
                        <h2 className="text-2xl font-extrabold text-slate-800 mb-3">⚡ Важливе правило порядку дій</h2>

                        <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-2xl mb-6">
                            <p className="text-amber-900 font-semibold">
                                Якщо числовий вираз не містить дужок, то <b>піднесення до степеня виконують ПЕРШИМ</b> (раніше за множення, ділення, додавання та віднімання)!
                            </p>
                            <p className="text-sm text-amber-800 mt-1">
                                Наприклад: <b>3 · 2<sup>2</sup> = 3 · 4 = 12</b> (а не 6<sup>2</sup> = 36!).
                            </p>
                        </div>

                        <div className="space-y-6">
                            {stepTasks.map((task) => (
                                <div key={task.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                                    <h3 className={task.color}>{task.title}</h3>
                                    <p className="mt-2 font-semibold">{task.prompt}</p>
                                    <PracticeForm label={task.label} answer={task.answer} onCorrect={() => award(task.id)}
                                        success={task.explanation} retry="Перевір порядок дій (спочатку степінь або дужки)!" />
                                </div>
                            ))}
                        </div>

                        <div className="mt-6 flex flex-wrap justify-between gap-2">
                            <button onClick={() => switchTab(2)} className="text-slate-600 hover:text-slate-900 font-semibold py-3 px-4 rounded-xl transition">
                                ← Назад
                            </button>
                            <button onClick={() => switchTab(4)} className="bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 px-6 rounded-xl shadow-md transition-all flex items-center gap-2">
                                Фінальний бліц-тест <span>→</span>
                            </button>
                        </div>
                    </div>
                </section>

                <section hidden={tab !== 4} className="space-y-6">
                    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
                        <h2 className="text-2xl font-extrabold text-slate-800 mb-2">🏆 Фінальний бліц-тест</h2>
                        <p className="text-slate-600 mb-6 text-sm">Перевір свої знання! Кожна правильна відповідь принесе тобі +10 балів.</p>

                        <div className="space-y-6">
                            {quizQuestions.map((question, index) => (
                                <QuizQuestion key={question.id} question={question} selected={quizAnswers[index]} onAnswer={(option) => {
                                    setQuizAnswers((answers) => ({ ...answers, [index]: option }));
                                    if (option === question.correct) award(question.id);
                                }} />
                            ))}
                        </div>

                        <div hidden={Object.keys(quizAnswers).length !== quizQuestions.length} className="mt-8 bg-linear-to-r from-sky-600 to-indigo-600 rounded-3xl p-6 sm:p-8 text-white text-center shadow-lg">
                            <div className="text-4xl mb-2">🎉</div>
                            <h3 className="text-2xl font-extrabold mb-2">Урок завершено!</h3>
                            <p className="text-sky-100 text-lg mb-4">Твій фінальний результат: <span className="font-black text-2xl text-amber-300">{score}</span> зі 100 балів!</p>

                            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 max-w-md mx-auto">
                                <p className="text-sm font-semibold mb-3">Оціни свій настрій та розуміння теми (Рефлексія):</p>
                                <div className="flex justify-center gap-4 text-3xl">
                                    <button onClick={() => setMood("🚀 Тема підкорена на 100%!")} className="hover:scale-125 transition" title="Все зрозумів!">🚀</button>
                                    <button onClick={() => setMood("👍 Добре, але треба ще трохи практики")} className="hover:scale-125 transition" title="Добре">👍</button>
                                    <button onClick={() => setMood("🤔 Треба повторити правила")} className="hover:scale-125 transition" title="Було складно">🤔</button>
                                </div>
                                <p role="status" className="text-sm text-amber-200 mt-2 font-medium">{mood && `Дякую за відповідь! Твій статус: ${mood}`}</p>
                            </div>
                        </div>
                    </div>
                </section>

            </main>

            <footer className="text-center py-4 text-xs text-slate-400 border-t border-slate-200 bg-white">
                Інтерактивний урок створено за програмою НУШ 5 клас (Математика, підручник А. Мерзляк та ін., § 3, п. 20)
            </footer>
        </div>
    );
}

function PowerLab() {
    const [base, setBase] = useState(3);
    const [exponent, setExponent] = useState(2);
    const factors = Array.from({ length: exponent }, () => base);
    const value = base ** exponent;
    const specialName = exponent === 2 ? ` або «${base} у квадраті»` : exponent === 3 ? ` або «${base} у кубі»` : "";

    return (
        <>
            <div className="mb-6 grid gap-6 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:grid-cols-2">
                <label className="font-semibold text-slate-700">
                    <span className="mb-2 flex items-start justify-between gap-2">
                        Яке число множимо (основа a)?
                        <span className="rounded-lg bg-sky-100 px-3 text-lg font-extrabold text-sky-700">{base}</span>
                    </span>
                    <input type="range" min={2} max={10} value={base} onChange={(event) => setBase(event.currentTarget.valueAsNumber)} className="w-full accent-sky-600" />
                </label>
                <label className="font-semibold text-slate-700">
                    <span className="mb-2 flex items-start justify-between gap-2">
                        Скільки множників (показник n)?
                        <span className="rounded-lg bg-rose-100 px-3 text-lg font-extrabold text-rose-700">{exponent}</span>
                    </span>
                    <input type="range" min={1} max={5} value={exponent} onChange={(event) => setExponent(event.currentTarget.valueAsNumber)} className="w-full accent-rose-600" />
                </label>
            </div>
            <div className="grid items-center gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-sky-200 bg-sky-50 p-6 text-center" aria-live="polite">
                    <div className="text-xs font-bold uppercase tracking-wider text-sky-700">Запис у вигляді степеня</div>
                    <div className="my-4 text-5xl font-black sm:text-6xl">{base}<sup className="text-rose-600">{exponent}</sup></div>
                    <div className="inline-block rounded-xl border border-sky-100 bg-white px-4 py-2 text-lg font-bold text-slate-600">
                        {exponent > 1 && `${factors.join(" · ")} = `}
                        <strong className="text-sky-700">{value.toLocaleString("uk-UA")}</strong>
                        {exponent === 1 && " (один множник)"}
                    </div>
                    <p className="mt-3 text-sm font-medium text-slate-600">Читаємо: «{base} у {exponent}-му степені»{specialName}.</p>
                </div>
                <div className="flex min-h-[220px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center">
                    {exponent === 2 ? (
                        <>
                            <p className="mb-3 text-sm font-bold text-slate-600">Площа квадрата {base} × {base} ({value} клітинок)</p>
                            <div aria-hidden="true" className="grid w-full max-w-52 gap-1 rounded-xl bg-slate-200 p-2"
                                style={{ gridTemplateColumns: `repeat(${base}, minmax(0, 1fr))` }}>
                                {Array.from({ length: value }, (_, index) => (
                                    <span key={index} className="aspect-square rounded-sm bg-sky-500" />
                                ))}
                            </div>
                        </>
                    ) : exponent === 3 ? (
                        <div className="rounded-2xl border border-purple-200 bg-purple-50 p-4 text-purple-900">
                            <div aria-hidden="true" className="mb-2 text-5xl">🧊</div>
                            <p className="font-bold">Об’єм куба {base} × {base} × {base}</p>
                            <p className="mt-1 text-sm">{base} шарів по {base * base} кубиків = <b>{value}</b></p>
                        </div>
                    ) : (
                        <>
                            <p className="mb-3 text-sm font-bold text-slate-600">Множники</p>
                            <div className="flex flex-wrap items-center justify-center gap-2">
                                {factors.map((factor, index) => (
                                    <Fragment key={index}>
                                        {index > 0 && <span className="font-bold text-slate-500">×</span>}
                                        <span className="rounded-xl bg-sky-600 px-3 py-2 font-extrabold text-white">{factor}</span>
                                    </Fragment>
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </div>
        </>
    );
}

function Feedback({ result }: { result?: Result }) {
    return (
        <div role="status">
            {result && <p className={`mt-3 rounded-xl p-3 text-sm font-semibold ${result.correct ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"}`}>
                {result.message}
            </p>}
        </div>
    );
}

function PracticeForm({ label, answer, success, retry, onCorrect }: {
    label: string;
    answer: number;
    success: string;
    retry: string;
    onCorrect: () => void;
}) {
    const [result, setResult] = useState<Result>();

    function check(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const correct = Number(new FormData(event.currentTarget).get("answer")) === answer;
        setResult({ correct, message: correct ? `✅ ${success} (+10 балів)` : `❌ ${retry}` });
        if (correct) onCorrect();
    }

    return (
        <form onSubmit={check}>
            <div className="mt-4 flex flex-wrap items-center gap-3">
                <input name="answer" type="number" required aria-label={label} placeholder={label}
                    className="w-48 max-w-full rounded-xl border border-slate-300 bg-white px-4 py-2 font-semibold" />
                <button className="rounded-xl bg-sky-600 px-5 py-2 font-bold text-white hover:bg-sky-700">Перевірити</button>
            </div>
            <Feedback result={result} />
        </form>
    );
}

function Trainer({ award }: { award: (id: string) => void }) {
    const [index, setIndex] = useState(0);
    const task = trainerTasks[index];

    return (
        <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-sm font-bold text-sky-700">Завдання {index + 1} з {trainerTasks.length}</p>
            <p className="mt-3 text-3xl font-black text-sky-700">{task.expr}</p>
            <PracticeForm key={task.id} label="Введи відповідь" answer={task.ans} onCorrect={() => award(task.id)}
                success={`Правильна відповідь: ${task.ans}.`} retry={`Спробуй ще раз! Підказка: ${task.hint}`} />
            <div className="mt-4 flex justify-between gap-3 border-t border-slate-200 pt-4 text-sm font-bold text-sky-700">
                <button disabled={index === 0} className="disabled:invisible" onClick={() => setIndex(index - 1)}>← Попереднє</button>
                <button disabled={index === trainerTasks.length - 1} className="disabled:invisible" onClick={() => setIndex(index + 1)}>Наступне завдання →</button>
            </div>
        </div>
    );
}

function QuizQuestion({ question, selected, onAnswer }: {
    question: (typeof quizQuestions)[number];
    selected?: number;
    onAnswer: (option: number) => void;
}) {
    const correct = selected === question.correct;

    return (
        <fieldset className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <legend className="px-1 font-bold">{question.q}</legend>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {question.options.map((option, index) => {
                    let color = "border-slate-300 bg-white enabled:hover:border-sky-500";
                    if (selected !== undefined && index === question.correct) {
                        color = "border-emerald-500 bg-emerald-100 text-emerald-800";
                    } else if (selected === index) {
                        color = "border-rose-500 bg-rose-100 text-rose-800";
                    }
                    return (
                        <button key={option} disabled={selected !== undefined} aria-pressed={selected === index}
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
