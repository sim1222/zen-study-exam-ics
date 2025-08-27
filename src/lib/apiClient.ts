import type { ExamSeatsResponse } from "../types/examSeats";

export async function fetchExamSeats(): Promise<ExamSeatsResponse> {
	const url = "https://app.exam.zenstudy.jp/exam_api/v1/exam_seats?limit=20";
	const response = await fetch(url, {
		headers: {
			"content-type": "application/json",
		},
		credentials: "include",
	});
	if (!response.ok) {
		throw new Error(`HTTP error! status: ${response.status}`);
	}
	const data: ExamSeatsResponse = await response.json();
	return data;
}
