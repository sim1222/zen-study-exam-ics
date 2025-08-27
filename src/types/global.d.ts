import type { ExamSeatsResponse } from "../types/examSeats";

declare global {
	var examSeatsCache: ExamSeatsResponse | null;
}
