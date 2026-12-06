import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";

const stages = [
    "1. Досліджуємо (Цукерки)",
    "2. Правило та Формула",
    "3. Тренажер",
    "4. Життєві задачі (НУШ)",
    "5. Фінальний бліц",
];
const primaryButton = "bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-2.5 rounded-xl transition shadow-sm";
const backButton = "text-slate-600 hover:text-slate-900 font-semibold py-3 px-4 rounded-xl transition";
const numberField = "px-3 py-2 rounded-xl border border-slate-300 font-semibold";

const trainerTasks = [
    {
        id: 'tr1',
        type: 'div',
        title: 'Виконай ділення з остачею:',
        expr: '42 : 5',
        q: 8,
        r: 2,
        hint: 'Найбільше число до 42, яке ділиться на 5 — це 40.'
    },
    {
        id: 'tr2',
        type: 'div',
        title: 'Виконай ділення з остачею:',
        expr: '54 : 7',
        q: 7,
        r: 5,
        hint: '7 · 7 = 49. Скільки не вистачає до 54?'
    },
    {
        id: 'tr3',
        type: 'find_a',
        title: 'Знайди невідоме ділене a за формулою a = b · q + r:',
        expr: 'Дільник b = 18, неповна частка q = 4, остача r = 11',
        a: 83,
        hint: 'Помнож 18 на 4 та додай 11.'
    },
    {
        id: 'tr4',
        type: 'div',
        title: 'Виконай ділення з остачею:',
        expr: '158 : 12',
        q: 13,
        r: 2,
        hint: '12 · 10 = 120, та ще 12 · 3 = 36. Разом 156.'
    }
];

const quizQuestions = [
    {
        id: 'q1',
        q: '1. Яка найбільша остача може утворитися при діленні натурального числа на 9?',
        options: ['9', '8', '10', '1'],
        correct: 1
    },
    {
        id: 'q2',
        q: '2. Чому дорівнює остача при діленні числа 2658 на 10? (Пригадай № 557)',
        options: ['5', '0', '8', '2'],
        correct: 2
    }
];

const lifeTasks = [
    {
        id: "life1",
        icon: "🌹",
        title: "Задача 1 (№ 551)",
        color: "text-xs font-bold text-indigo-600 uppercase",
        prompt: <>Яку <b>найбільшу</b> кількість букетів, кожний із яких містить <b>7 троянд</b>, можна скласти, маючи <b>100 троянд</b>?</>,
        label: "Кількість букетів",
        answer: 14,
        explanation: "100 : 7 = 14 (ост. 2). З 2 троянд, що залишилися, повний букет не скласти, тому відповідь: 14 букетів.",
    },
    {
        id: "life2",
        icon: "🚚",
        title: "Задача 2 (№ 552)",
        color: "text-xs font-bold text-emerald-600 uppercase",
        prompt: <>На одну вантажівку можна навантажити <b>5 т</b> піску. Яка <b>найменша</b> кількість таких вантажівок потрібна, щоб перевезти <b>42 т</b> піску за один рейс?</>,
        label: "Кількість машин",
        answer: 9,
        explanation: "42 : 5 = 8 (ост. 2). 8 машин перевезуть 40 т, але для 2 т, що залишилися, потрібна ще 1 машина! Отже, 8 + 1 = 9 вантажівок.",
    },
    {
        id: "life3",
        icon: "📱",
        title: "Задача 3 (№ 554)",
        color: "text-xs font-bold text-purple-600 uppercase",
        prompt: <>У месенджері одне повідомлення може складатися не більше ніж із <b>64 символів</b>. На яку кількість повідомлень система розіб'є текст із <b>280 символів</b>?</>,
        label: "Кількість SMS",
        answer: 5,
        explanation: "280 : 64 = 4 (ост. 24). Чотири повідомлення вмістять 256 символів, а для решти 24 символів знадобиться 5-те повідомлення!",
    },
];

export default function DivisionWithRemainder() {
    const [tab, setTab] = useState(0);
    const [candies, setCandies] = useState(20);
    const [friends, setFriends] = useState(6);
    const [earned, setEarned] = useState(() => new Set<string>());
    const [theory, setTheory] = useState<AnswerFeedback>();
    const [answered, setAnswered] = useState(0);
    const [mood, setMood] = useState("");
    const quotient = Math.floor(candies / friends);
    const remainder = candies % friends;
    const score = earned.size * 10;

    function award(id: string) {
        setEarned((previous) => previous.has(id) ? previous : new Set([...previous, id]));
    }

    function switchTab(index: number) {
        setTab(index);
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function checkTheory(correct: boolean) {
        setTheory({
            correct,
            message: correct
                ? "✅ Молодець! З тих 8 цукерок можна дати кожному ще по одній. Остача має бути меншою за дільник! (+10 балів)"
                : "❌ Рівність правильна, але остача 8 більша за дільник 6. Це порушує золоте правило №1!",
        });
        if (correct) award("theory");
    }

    return (
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
            <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
                <div className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-extrabold text-xl shadow-md">
                            ÷
                        </div>
                        <div>
                            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">Математика • 5 клас НУШ</span>
                            <h1 className="text-lg sm:text-xl font-extrabold text-slate-800 leading-tight">Ділення з остачею</h1>
                        </div>
                    </div>

                    <Link to="/" className="text-sm font-semibold text-indigo-700 hover:underline">← До змісту</Link>
                    <div className="flex items-center gap-3 bg-amber-50 border border-amber-200 px-4 py-1.5 rounded-2xl">
                        <span className="text-xl">⭐</span>
                        <div>
                            <div className="text-xs text-amber-800 font-medium">Твої бали</div>
                            <div className="text-base font-extrabold text-amber-600">{score} / 100</div>
                        </div>
                    </div>
                </div>

                <nav className="max-w-5xl mx-auto px-4 py-2 flex overflow-x-auto gap-2">
                    {stages.map((stage, index) => (
                        <button key={stage} type="button" onClick={() => switchTab(index)}
                            aria-current={tab === index ? "step" : undefined}
                            className={`whitespace-nowrap px-4 py-2 rounded-xl text-sm font-semibold transition ${tab === index ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>
                            {stage}
                        </button>
                    ))}
                </nav>
            </header>

            <main className="grow max-w-5xl w-full mx-auto px-4 py-6">

                <section hidden={tab !== 0} className="space-y-6">
                    <div className="bg-linear-to-r from-indigo-600 to-purple-600 rounded-3xl p-6 sm:p-8 text-white shadow-lg">
                        <h2 className="text-2xl sm:text-3xl font-extrabold mb-2">Вітаю на уроці! 👋</h2>
                        <p className="text-indigo-100 text-base sm:text-lg max-w-2xl">
                            Сьогодні ми з'ясуємо, що робити, коли числа не діляться «націло». Проведемо солодкий експеримент із цукерками!
                        </p>
                    </div>

                    <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
                        <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                            <span>🍬</span> Інтерактивна лабораторія: Ділимо цукерки порівну
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-slate-50 p-5 rounded-2xl border border-slate-200 mb-6">
                            <div>
                                <div className="flex justify-between mb-2">
                                    <label htmlFor="candies-slider" className="font-semibold text-slate-700">Кількість цукерок (Ділене <span className="text-indigo-600 font-bold">a</span>):</label>
                                    <span id="candies-val" className="font-extrabold text-indigo-600 text-lg bg-indigo-100 px-3 py-0.5 rounded-lg">{candies}</span>
                                </div>
                                <input type="range" id="candies-slider" min={5} max={30} value={candies} onChange={(event) => setCandies(event.target.valueAsNumber)} className="w-full accent-indigo-600 cursor-pointer" />
                            </div>

                            <div>
                                <div className="flex justify-between mb-2">
                                    <label htmlFor="friends-slider" className="font-semibold text-slate-700">Кількість друзів (Дільник <span className="text-emerald-600 font-bold">b</span>):</label>
                                    <span id="friends-val" className="font-extrabold text-emerald-600 text-lg bg-emerald-100 px-3 py-0.5 rounded-lg">{friends}</span>
                                </div>
                                <input type="range" id="friends-slider" min={2} max={9} value={friends} onChange={(event) => setFriends(event.target.valueAsNumber)} className="w-full accent-emerald-600 cursor-pointer" />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-6">
                            {Array.from({ length: friends }, (_, index) => (
                                <div key={index} className="bg-slate-50 border border-slate-200 rounded-2xl p-3 text-center shadow-sm">
                                    <div className="text-xs font-bold text-slate-500 mb-2">Друг № {index + 1}</div>
                                    <div className="min-h-10 flex flex-wrap justify-center gap-1 items-center bg-white rounded-xl p-2 border border-slate-100">
                                        {quotient ? <Candies count={quotient} /> : <span className="text-xs text-slate-500">Порожньо</span>}
                                    </div>
                                    <div className="text-xs font-bold text-indigo-600 mt-2">По {quotient} шт.</div>
                                </div>
                            ))}
                        </div>

                        <div className="bg-amber-50 border-2 border-dashed border-amber-300 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <span className="text-3xl">🍽️</span>
                                <div>
                                    <div className="font-bold text-amber-900">Залишилось на тарілці (Остача <span className="text-amber-600">r</span>):</div>
                                    <div className="text-sm text-amber-700">Цих цукерок не вистачить, щоб дати кожному другу ще по одній!</div>
                                </div>
                            </div>
                            <div className="flex flex-wrap gap-1.5 min-h-[36px] items-center bg-white px-4 py-2 rounded-xl shadow-inner border border-amber-200">{remainder ? <Candies count={remainder} /> : <span className="text-xs font-bold text-emerald-600">0 (Поділилось націло!)</span>}</div>
                        </div>

                        <div className="mt-6 bg-indigo-50 border border-indigo-200 rounded-2xl p-5 text-center">
                            <p className="text-sm text-indigo-700 font-semibold uppercase tracking-wide mb-1">Математичний запис експерименту</p>
                            <div className="text-2xl sm:text-3xl font-extrabold text-slate-800">
                                <span className="text-indigo-600">{candies}</span> = <span className="text-emerald-600">{friends}</span> · <span className="text-sky-600">{quotient}</span> + <span className="text-amber-600">{remainder}</span>
                            </div>
                            <p className="text-slate-600 mt-2 text-sm sm:text-base">
                                {remainder === 0
                                    ? <>Усі <b>{candies}</b> цукерок розділилися порівну між <b>{friends}</b> друзями по <b>{quotient}</b> шт. Остача дорівнює <b>0</b>.</>
                                    : <>Кожен із <b>{friends}</b> друзів отримав по <b>{quotient}</b> шт. (неповна частка), залишилося <b>{remainder}</b> шт. (остача). Перевіряємо: <b>{remainder} &lt; {friends}</b>!</>}
                            </p>
                        </div>

                        <div className="mt-6 flex justify-end">
                            <button onClick={() => switchTab(1)} className={primaryButton}>
                                Далі: Вивчаємо правило <span>→</span>
                            </button>
                        </div>
                    </div>
                </section>

                <section hidden={tab !== 1} className="space-y-6">
                    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
                        <h2 className="text-2xl font-extrabold text-slate-800 mb-6 flex items-center gap-2">
                            <span>📘</span> Головні секрети ділення з остачею
                        </h2>

                        <div className="bg-linear-to-br from-slate-900 to-slate-800 text-white rounded-3xl p-6 sm:p-8 mb-6 shadow-lg">
                            <div className="text-center mb-6">
                                <span className="text-xs uppercase tracking-widest text-indigo-300 font-bold">Основна формула</span>
                                <div className="text-4xl sm:text-5xl font-black tracking-wider mt-2 text-amber-400">
                                    a = b · q + r
                                </div>
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                                <div className="bg-white/10 p-3 rounded-2xl backdrop-blur-sm">
                                    <div className="text-2xl font-extrabold text-indigo-300">a</div>
                                    <div className="text-xs text-slate-300 mt-1">Ділене</div>
                                </div>
                                <div className="bg-white/10 p-3 rounded-2xl backdrop-blur-sm">
                                    <div className="text-2xl font-extrabold text-emerald-300">b</div>
                                    <div className="text-xs text-slate-300 mt-1">Дільник</div>
                                </div>
                                <div className="bg-white/10 p-3 rounded-2xl backdrop-blur-sm">
                                    <div className="text-2xl font-extrabold text-sky-300">q</div>
                                    <div className="text-xs text-slate-300 mt-1">Неповна частка</div>
                                </div>
                                <div className="bg-white/10 p-3 rounded-2xl backdrop-blur-sm">
                                    <div className="text-2xl font-extrabold text-amber-300">r</div>
                                    <div className="text-xs text-slate-300 mt-1">Остача</div>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                            <div className="bg-rose-50 border-l-4 border-rose-500 p-5 rounded-2xl">
                                <h4 className="font-bold text-rose-900 text-lg mb-2 flex items-center gap-2">
                                    <span>⚠️</span> Золоте правило №1
                                </h4>
                                <p className="text-rose-800 font-medium">
                                    Остача <b>ЗАВЖДИ менша</b> від дільника (<span className="font-bold">r &lt; b</span>).
                                </p>
                                <p className="text-sm text-rose-700 mt-2">
                                    Якщо при діленні на 6 у тебе вийшла остача 6 або 8 — ти поділив не до кінця!
                                </p>
                            </div>

                            <div className="bg-emerald-50 border-l-4 border-emerald-500 p-5 rounded-2xl">
                                <h4 className="font-bold text-emerald-900 text-lg mb-2 flex items-center gap-2">
                                    <span>🔍</span> Золоте правило №2 (Перевірка)
                                </h4>
                                <p className="text-emerald-800 font-medium">
                                    Щоб знайти ділене, треба <b>дільник помножити на неповну частку і додати остачу</b>.
                                </p>
                                <p className="text-sm text-emerald-700 mt-2">
                                    Якщо остача <b>r = 0</b>, кажуть, що число ділиться <b>націло</b>.
                                </p>
                            </div>
                        </div>

                        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5">
                            <h4 className="font-bold text-slate-800 mb-3">🧠 Швидка перевірка: Чи правильно виконано ділення?</h4>
                            <p className="text-slate-600 text-sm mb-4">
                                Петрик записав: <b>20 = 6 · 2 + 8</b> і сказав, що при діленні 20 на 6 неповна частка дорівнює 2, а остача 8. Чи правий Петрик?
                            </p>
                            <div className="flex flex-wrap gap-3">
                                <button onClick={() => checkTheory(false)} className="px-5 py-2.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 font-semibold text-sm transition">
                                    Так, рівність же правильна!
                                </button>
                                <button onClick={() => checkTheory(true)} className="px-5 py-2.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 font-semibold text-sm transition">
                                    Ні, бо остача 8 більша за дільник 6!
                                </button>
                            </div>
                            <Feedback result={theory} />
                        </div>

                        <div className="mt-6 flex flex-wrap justify-between gap-2">
                            <button onClick={() => switchTab(0)} className={backButton}>
                                ← Назад
                            </button>
                            <button onClick={() => switchTab(2)} className={primaryButton}>
                                До тренажера <span>→</span>
                            </button>
                        </div>
                    </div>
                </section>

                <section hidden={tab !== 2} className="space-y-6">
                    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                            <div>
                                <h2 className="text-2xl font-extrabold text-slate-800">🎯 Тренажер обчислень</h2>
                                <p className="text-slate-500 text-sm">Виконай ділення з остачею або знайди невідоме ділене (+10 балів за завдання)</p>
                            </div>
                        </div>
                        <Trainer award={award} />
                        <div className="mt-6 flex flex-wrap justify-between gap-2">
                            <button onClick={() => switchTab(1)} className={backButton}>← Назад</button>
                            <button onClick={() => switchTab(3)} className={primaryButton}>Життєві задачі →</button>
                        </div>
                    </div>
                </section>

                <section hidden={tab !== 3} className="space-y-6">
                    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
                        <h2 className="text-2xl font-extrabold text-slate-800 mb-2">🌍 Математика в житті (Задачі з підручника)</h2>
                        <p className="text-slate-600 mb-6 text-sm sm:text-base">
                            У реальному житті остача може змусити нас округлити відповідь у більший або менший бік. Будь уважним! (+10 балів за кожну задачу)
                        </p>

                        <div className="space-y-6">
                            {lifeTasks.map((task) => <LifeProblem key={task.id} task={task} award={award} />)}
                        </div>

                        <div className="mt-6 flex flex-wrap justify-between gap-2">
                            <button onClick={() => switchTab(2)} className={backButton}>
                                ← Назад
                            </button>
                            <button onClick={() => switchTab(4)} className={primaryButton}>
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
                            {quizQuestions.map((question) => (
                                <QuizQuestion key={question.id} question={question} onAnswer={(correct) => {
                                    setAnswered((count) => count + 1);
                                    if (correct) award(question.id);
                                }} />
                            ))}
                        </div>

                        <div hidden={answered !== quizQuestions.length} className="mt-8 bg-linear-to-r from-emerald-500 to-teal-600 rounded-3xl p-6 sm:p-8 text-white text-center shadow-lg">
                            <div className="text-4xl mb-2">🎉</div>
                            <h3 className="text-2xl font-extrabold mb-2">Урок завершено!</h3>
                            <p className="text-emerald-100 text-lg mb-4">Твій фінальний результат: <span className="font-black text-2xl text-amber-300">{score}</span> зі 100 балів!</p>

                            <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 max-w-md mx-auto">
                                <p className="text-sm font-semibold mb-3">Оціни свій настрій та розуміння теми (Рефлексія):</p>
                                <div className="flex justify-center gap-4 text-3xl">
                                    <button onClick={() => setMood("🤩 Все легко!")} className="hover:scale-125 transition" title="Все зрозумів!">🤩</button>
                                    <button onClick={() => setMood("🙂 Добре, але треба ще потренуватись")} className="hover:scale-125 transition" title="Добре">🙂</button>
                                    <button onClick={() => setMood("🤔 Було складно")} className="hover:scale-125 transition" title="Було складно">🤔</button>
                                </div>
                                <p role="status" className="text-xs text-amber-200 mt-2 font-medium">{mood && `Дякую за відповідь! Твій статус: ${mood}`}</p>
                            </div>
                        </div>
                    </div>
                </section>

            </main>

            <footer className="text-center py-4 text-xs text-slate-400 border-t border-slate-200 bg-white">
                Інтерактивний урок створено за програмою НУШ 5 клас (Математика, підручник А. Мерзляк та ін., § 3, п. 19)
            </footer>
        </div>
    );
}

type AnswerFeedback = { correct: boolean; message: string };
type AwardPoints = (id: string) => void;

function Feedback({ result }: { result?: AnswerFeedback }) {
    return (
        <div role="status">
            {result && (
                <p className={`mt-3 rounded-xl p-3 text-sm font-semibold ${result.correct ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}>
                    {result.message}
                </p>
            )}
        </div>
    );
}

function Candies({ count }: { count: number }) {
    return Array.from({ length: count }, (_, index) => (
        <span key={index} aria-hidden="true" className="inline-block text-xl transition-transform hover:scale-115 hover:rotate-10">🍬</span>
    ));
}

function Trainer({ award }: { award: AwardPoints }) {
    const [index, setIndex] = useState(0);
    const task = trainerTasks[index];
    return (
        <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-slate-50 p-5 text-center">
            <p className="mb-3 font-bold text-indigo-700">Завдання {index + 1} з {trainerTasks.length}</p>
            <TrainerForm key={task.id} task={task} award={award} />
            <div className="mt-4 flex justify-between gap-3 border-t border-slate-200 pt-4 text-sm font-bold text-indigo-700">
                <button type="button" disabled={index === 0} className="disabled:invisible" onClick={() => setIndex(index - 1)}>← Попереднє</button>
                <button type="button" disabled={index === trainerTasks.length - 1} className="disabled:invisible" onClick={() => setIndex(index + 1)}>Наступне завдання →</button>
            </div>
        </div>
    );
}

function TrainerForm({ task, award }: { task: (typeof trainerTasks)[number]; award: AwardPoints }) {
    const [result, setResult] = useState<AnswerFeedback>();
    const fields = task.type === "div"
        ? [{ label: "Неповна частка (q)", answer: task.q }, { label: "Остача (r)", answer: task.r }]
        : [{ label: "Ділене (a)", answer: task.a }];

    function check(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const values = new FormData(event.currentTarget);
        const correct = fields.every(({ label, answer }) => Number(values.get(label)) === answer);
        setResult({
            correct,
            message: correct
                ? task.type === "div"
                    ? `✅ Чудово! Неповна частка ${task.q}, остача ${task.r}. (+10 балів)`
                    : "✅ Блискуче! 18 · 4 + 11 = 72 + 11 = 83. (+10 балів)"
                : `❌ Спробуй ще раз! Підказка: ${task.hint}`,
        });
        if (correct) award(task.id);
    }

    return (
        <form onSubmit={check}>
            <p className="mb-2 text-sm font-semibold text-slate-600">{task.title}</p>
            <p className="mb-5 text-xl font-bold text-indigo-700">{task.expr}</p>
            <div className="mb-4 flex flex-wrap justify-center gap-3">
                {fields.map(({ label }) => (
                    <label key={label} className="block text-left text-xs font-bold text-slate-600">
                        {label}
                        <input type="number" required name={label} className={`${numberField} mt-1 block w-32 text-center text-lg`} />
                    </label>
                ))}
            </div>
            <button className={primaryButton}>Перевірити</button>
            <Feedback result={result} />
        </form>
    );
}

function LifeProblem({ task, award }: { task: (typeof lifeTasks)[number]; award: AwardPoints }) {
    const [result, setResult] = useState<AnswerFeedback>();

    function check(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const correct = Number(new FormData(event.currentTarget).get("answer")) === task.answer;
        setResult({
            correct,
            message: correct
                ? `✅ Правильно! ${task.explanation} (+10 балів)`
                : "❌ Подумай ще! Виконай ділення з остачею і проаналізуй, що робити із залишком.",
        });
        if (correct) award(task.id);
    }

    return (
        <form onSubmit={check} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex items-start gap-3">
                <span aria-hidden="true" className="text-2xl">{task.icon}</span>
                <div>
                    <h3 className={task.color}>{task.title}</h3>
                    <p className="mt-1 font-semibold">{task.prompt}</p>
                </div>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3 sm:pl-9">
                <input type="number" name="answer" required aria-label={task.label} placeholder={task.label} className={`${numberField} w-48 max-w-full`} />
                <button className={primaryButton}>Перевірити</button>
            </div>
            <Feedback result={result} />
        </form>
    );
}

function QuizQuestion({ question, onAnswer }: {
    question: (typeof quizQuestions)[number];
    onAnswer: (correct: boolean) => void;
}) {
    const [selected, setSelected] = useState<number>();
    const correct = selected === question.correct;

    function answer(index: number) {
        setSelected(index);
        onAnswer(index === question.correct);
    }

    return (
        <fieldset className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <legend className="px-1 font-bold text-slate-800">{question.q}</legend>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {question.options.map((option, index) => {
                    let color = "border-slate-300 bg-white text-slate-700 enabled:hover:border-indigo-500";
                    if (selected !== undefined && index === question.correct) {
                        color = "border-emerald-500 bg-emerald-100 text-emerald-800";
                    } else if (selected === index) {
                        color = "border-rose-500 bg-rose-100 text-rose-800";
                    }
                    return (
                        <button key={option} type="button" disabled={selected !== undefined}
                            aria-pressed={selected === index} onClick={() => answer(index)}
                            className={`rounded-xl border px-4 py-2.5 font-bold transition ${color}`}>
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
