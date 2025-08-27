import { createEvents, type DateArray, type EventAttributes } from "ics";
import type { ExamSeat } from "../types/examSeats";

function parseDate(date: Date): DateArray {
	const year = date.getFullYear();
	const month = date.getMonth() + 1;
	const day = date.getDate();
	const hour = date.getHours();
	const minute = date.getMinutes();
	return [year, month, day, hour, minute];
}

export function generateIcal(examSeats: ExamSeat[]) {
	const events: EventAttributes[] = examSeats.map((seat) => {
		return {
			title: `単位認定試験: ${seat.subject_name}`,
			start: parseDate(new Date(seat.detail.schedule?.start_at || "")),
			end: parseDate(new Date(seat.detail.schedule?.end_at || "")),
			url: "https://app.exam.zenstudy.jp/exam_seats",
			description: `Faculty: ${seat.faculty_member_names.join(", ")}`,
		};
	});
	return createEvents(events).value;
}
