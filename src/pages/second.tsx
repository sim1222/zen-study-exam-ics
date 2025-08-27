import { fetchExamSeats } from "../lib/apiClient";
import { navigate } from "../lib/router";
import ResultPage from "./result";

export default function SecondPage() {
	fetchExamSeats().then((data) => {
		console.log(data);
		globalThis.examSeatsCache = data;
		navigate(<ResultPage />);
	});
	return (
		<div>
			<p>Fetching exam seats...</p>
		</div>
	);
}
