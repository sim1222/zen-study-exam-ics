import { css } from "@emotion/css";
import { exit } from "./lib/utils";
import Button from "./components/button";
import { render } from "hono/jsx/dom";
import MainPage from "./pages/main";
import { navigate, Router } from "./lib/router";
import Header from "./components/header";

export function createUI() {
	const root = document.createElement("div");
	root.className = "zen-study-exam-ics-root";
	root.id = "zen-study-exam-ics-root";
	root.style.position = "fixed";
	root.style.top = "50%";
	root.style.left = "50%";
	root.style.transform = "translate(-50%, -50%)";
	root.style.width = "100%";
	root.style.height = "100%";
	root.style.zIndex = "1000";

	document.body.appendChild(root);

	render(UI(), root);
	navigate(<MainPage />);
}

export function UI() {
	const styles = {
		blackBackground: css`
			background: rgba(0, 0, 0, 0.5);
			position: fixed;
			top: 0;
			left: 0;
			right: 0;
			bottom: 0;
			padding: 10rem;

			z-index: 999;
		`,
		content: css`
			margin: 16px 0;
			background: white;
			border: 1px solid #ccc;
			border-radius: 8px;
			box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
			padding: 16px;
			max-width: 100%;
			max-height: 100%;
		`,
	};
	return (
		<div className={styles.blackBackground}>
			<div className={styles.content}>
				<Header />
				<Router />
			</div>
		</div>
	);
}
