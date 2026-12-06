import { Routes, Route } from "react-router-dom";
import BookContents from "./BookContents/BookContents";
import DivisionWithRemainder from "./DivisionWithRemainder/DivisionWithRemainder";
import Fraction from "./Fraction/Fraction";
import Powers from "./Powers/Powers";

const lessons = [
	{ path: "/fraction", title: "Дроби(Квест)", Page: Fraction },
	{ path: "/division-with-remainder", title: "Ділення з остачею", Page: DivisionWithRemainder },
	{ path: "/powers", title: "Степінь числа", Page: Powers },
];

export default function App() {
	return (
		<Routes>
			<Route path="/" element={<BookContents lessons={lessons} />} />
			{lessons.map(({ path, Page }) => <Route key={path} path={path} element={<Page />} />)}
		</Routes>
	);
}
