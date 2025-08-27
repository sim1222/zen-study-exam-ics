import { createEvents, type EventAttributes } from "ics";
import type { ExamSeat } from "../types/examSeats";
import moment from "moment";

function parseDate(date: Date) {
	return moment(date).format('YYYY-M-D-H-m').split("-").map((a) => parseInt(a))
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
