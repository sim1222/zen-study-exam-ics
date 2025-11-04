import { css } from "@emotion/css";
import Button from "../components/button";
import Link from "../components/link";
import { generateIcal } from "../lib/generateIcal";

export default function ResultPage() {
	const ical = generateIcal(
		examSeatsCache?.exam_seats.filter(
			(seat) => seat.detail.exam_type !== "system_test",
		) || [],
	);
	function downloadIcs() {
		const blob = new Blob([ical], { type: "text/calendar" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = "exam_schedule.ics";
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		URL.revokeObjectURL(url);
	}
	return (
		<div>
			<p>
				icsのインポートに対応したカレンダーアプリケーションに予定を追加できます。
			</p>
			<p>新規カレンダーを作成し、インポートすることをお勧めします。</p>
			<p>以下のリンクから、icsをダウンロードし、Googleカレンダーにインポートできます。</p>
			<Button onClick={downloadIcs}>Download ics ↓</Button>
			<Link
				href="https://calendar.google.com/calendar/r/settings/export?pli=1"
				target="_blank"
				style={{ marginLeft: "1rem" }}
			>
				Google Calendar Import
			</Link>
			<div
				className={css`
					margin-top: 1rem;
					height: 15rem;
				`}
			>
				<textarea
					className={css`
						background: #f5f5f5;
						border: 1px solid #eee;
						border-radius: 4px;
						padding: 12px;
						max-height: 100%;
						height: 100%;
						width: 100%;
						overflow: auto;
						display: block;
						font-size: 0.8rem;
					`}
					readonly
					value={ical}
				></textarea>
			</div>
		</div>
	);
}
