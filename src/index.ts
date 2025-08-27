import { createUI } from "./ui";





(async () => {
	const url = new URL(document.location.href);
	if (url.hostname !== "app.exam.zenstudy.jp") {
		alert("This script is only for ZenStudy Exam.");
		return;
	}
	if (url.pathname === "/login") {
		alert("Please log in to ZenStudy Exam.");
		return;
	}

	createUI();
})();
