export interface ExamSeatsResponse {
	exam_seats: ExamSeat[];
	total_count: number;
}

export interface ExamSeat {
	id: string;
	status: string;
	subject_name: string;
	question_set_name: unknown;
	faculty_member_names: string[];
	time_limit_minutes: number;
	session_started_at: unknown;
	detail: Detail;
	exam_taker: User;
	reason?: string;
}

export interface Detail {
	exam_type: string;
	schedule?: Schedule;
}

export interface Schedule {
	start_at: string;
	end_at: string;
}

export interface User {
	id: number;
	student_id_number: string;
	name: string;
	email: string;
	last_camera_configured_at: unknown | null;
	roles?: unknown[];
}
