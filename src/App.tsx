import { Link, Routes, Route } from "react-router-dom";
import Fraction from "./Fraction/Fraction";
import BookContents from "./BookContents/BookContents";
import DivisionWithRemainder from "./DivisionWithRemainder/DivisionWithRemainder";
import Powers from "./Powers/Powers";

function App() {
	return (
		<Routes>
			<Route path="/" element={<BookContents />} />
			<Route
				path="/fraction"
				element={
					<>
						<nav aria-label="Навігація уроку" className="sticky top-0 z-50 border-b border-slate-200 bg-white">
							<div className="mx-auto max-w-2xl px-4 py-3">
								<Link to="/" className="text-sm font-semibold text-indigo-700 hover:underline">
									← До змісту
								</Link>
							</div>
						</nav>
						<Fraction />
					</>
				}
			/>
			<Route path="/division-with-remainder" element={<DivisionWithRemainder />} />
			<Route path="/powers" element={<Powers />} />
		</Routes>
	);
}

export default App;
