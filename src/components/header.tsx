import { css } from "@emotion/css";
import { exit } from "../lib/utils";
import Button from "./button";

export default function Header() {
	return (
		<header
			className={css`
			display: flex;
			justify-content: space-between;
			align-items: center;
			margin-bottom: 16px;
		`}
		>
			<h1
				className={css`
					font-size: 24px;
					font-weight: bold;
					margin-bottom: 12px;
				`}
			>
				ZENStudy Exam iCal Generator
			</h1>
			<Button onClick={() => exit()} color="none">
				X
			</Button>
		</header>
	);
}
