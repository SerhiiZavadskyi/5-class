import FractionPie from "./components/FractionPie";

export const quests = [
	{
		id: 1,
		title: "Місія 1: Запуск двигуна",
		context: "Капітане! Бак розділений на 6 рівних частин. Заповнено 4 з них.",
		question: "Обери дріб, що відповідає малюнку:",
		visual: <FractionPie numerator={4} denominator={6} color="text-yellow-500" size={120} />,
		options: [
			{ id: "a", label: "2/6" },
			{ id: "b", label: "4/6" },
			{ id: "c", label: "6/4" },
		],
		correct: "b",
		explanation: "Знаменник (6) показує кількість усіх частин, а чисельник (4) — скільки взяли.",
	},
	{
		id: 2,
		title: "Місія 2: Аналіз системи",
		context: "Риска дробу — це не просто лінія.",
		question: "Яку математичну дію замінює риска дробу?",
		visual: null,
		options: [
			{ id: "a", label: "Множення" },
			{ id: "b", label: "Ділення" },
			{ id: "c", label: "Віднімання" },
		],
		correct: "b",
		explanation: "Риску дробу можна розглядати як знак ділення: чисельник ділимо на знаменник.",
	},
	{
		id: 3,
		title: "Місія 3: Склад неправильних дробів",
		context: "Неправильні дроби — це ті, де чисельник не менший за знаменник.",
		question: "Який із цих дробів є НЕПРАВИЛЬНИМ?",
		visual: null,
		options: [
			{ id: "a", label: "3/8" },
			{ id: "b", label: "8/8" },
			{ id: "c", label: "1/2" },
		],
		correct: "b",
		explanation: "Дріб 8/8 неправильний, бо його чисельник дорівнює знаменнику (він дорівнює цілому).",
	},
	{
		id: 4,
		title: "Місія 4: Маневрування",
		context: "Порівняємо два сектори енергії.",
		question: "Який дріб більший: 2/5 чи 4/5?",
		visual: (
			<div className="flex gap-4 items-center">
				<div className="text-center">
					<FractionPie numerator={2} denominator={5} color="text-blue-500" />
					<p className="font-bold mt-2">2/5</p>
				</div>
				<span className="text-xl font-bold">VS</span>
				<div className="text-center">
					<FractionPie numerator={4} denominator={5} color="text-blue-500" />
					<p className="font-bold mt-2">4/5</p>
				</div>
			</div>
		),
		options: [
			{ id: "a", label: "2/5" },
			{ id: "b", label: "4/5" },
		],
		correct: "b",
		explanation: "З двох дробів з однаковими знаменниками більшим є той, чисельник якого більший (4 > 2).",
	},
	{
		id: 5,
		title: "Місія 5: Киснева станція",
		context: "Було 7/8 балона, витратили 3/8. Скільки залишилося?",
		question: "7/8 - 3/8 = ?",
		visual: <div className="text-3xl font-bold text-indigo-600">7/8 - 3/8 = ?</div>,
		options: [
			{ id: "a", label: "4/0" },
			{ id: "b", label: "4/8" },
			{ id: "c", label: "10/8" },
		],
		correct: "b",
		explanation: "При відніманні знаменник залишається тим самим (8), а чисельники віднімаються: 7 - 3 = 4.",
	},
	{
		id: 6,
		title: "Місія 6: Повна потужність",
		context: "Ми зібрали всі запчастини енергоблоку.",
		question: "Якому натуральному числу дорівнює дріб 12/12?",
		visual: <div className="p-4 bg-indigo-50 rounded-xl text-3xl font-black text-indigo-600">12 / 12 = ?</div>,
		options: [
			{ id: "a", label: "0" },
			{ id: "b", label: "1" },
			{ id: "c", label: "12" },
		],
		correct: "b",
		explanation: "Будь-який дріб, у якого чисельник дорівнює знаменнику, дорівнює одиниці (одному цілому).",
	},
	{
		id: 7,
		title: "Місія 7: Координатний промінь",
		context: "Точка A має координату 3/10. Точка B має координату 7/10.",
		question: "Яка точка розташована правіше на промені?",
		visual: null,
		options: [
			{ id: "a", label: "Точка A (3/10)" },
			{ id: "b", label: "Точка B (7/10)" },
		],
		correct: "b",
		explanation:
			"На координатному промені більше число завжди лежить правіше. Оскільки 7/10 > 3/10, то B правіше.",
	},
	{
		id: 8,
		title: "Місія 8: Ремонт корпусу",
		context: "Робот залатав 5/12 корпусу вранці та 4/12 ввечері.",
		question: "Яку частину корпусу залатано за весь день?",
		visual: <div className="text-2xl font-bold">5/12 + 4/12 = ?</div>,
		options: [
			{ id: "a", label: "9/12" },
			{ id: "b", label: "1/12" },
			{ id: "c", label: "9/24" },
		],
		correct: "a",
		explanation: "Додаємо чисельники: 5 + 4 = 9. Знаменник 12 не змінюється.",
	},
	{
		id: 9,
		title: "Місія 9: Порівняння часток",
		context: "Маємо два піроги однакового розміру. Перший розрізали на 4 частини, другий на 8.",
		question: "Яка частина більша: 1/4 чи 1/8?",
		visual: (
			<div className="flex gap-4 items-center">
				<div className="text-center">
					<FractionPie numerator={1} denominator={4} color="text-pink-500" />
					<p className="font-bold mt-2">1/4</p>
				</div>
				<div className="text-center">
					<FractionPie numerator={1} denominator={8} color="text-pink-500" />
					<p className="font-bold mt-2">1/8</p>
				</div>
			</div>
		),
		options: [
			{ id: "a", label: "1/4" },
			{ id: "b", label: "1/8" },
		],
		correct: "a",
		explanation: "Чим на меншу кількість частин ми ділимо ціле, тим більшою буде кожна частина.",
	},
	{
		id: 10,
		title: "Місія 10: Логіка Всесвіту",
		context: "Чисельник дробу збільшили у 2 рази, а знаменник не міняли.",
		question: "Як змінився дріб?",
		visual: null,
		options: [
			{ id: "a", label: "Зменшився у 2 рази" },
			{ id: "b", label: "Збільшився у 2 рази" },
			{ id: "c", label: "Не змінився" },
		],
		correct: "b",
		explanation: "Чисельник прямо пропорційний значенню дробу: більше частин — більше значення.",
	},
];
