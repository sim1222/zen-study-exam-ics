import { css } from "@emotion/css";
import Button from "./button";
import { exit } from "../lib/utils";

export default function Header() {
	return (
		<header className={css`
			display: flex;
			justify-content: space-between;
			align-items: center;
			margin-bottom: 16px;
		`}>
			<h1
				className={css`
					font-size: 24px;
					font-weight: bold;
					margin-bottom: 12px;
				`}
			>
				ZenStudy Exam ical Generator
			</h1>
			<Button onClick={() => exit()} color="none">
				X
			</Button>
		</header>
	);
}
