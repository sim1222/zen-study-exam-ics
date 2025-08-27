import { css } from "@emotion/css";
import Button from "../components/button";
import { navigate } from "../lib/router";
import { exit } from "../lib/utils";
import SecondPage from "./second";

export default function MainPage() {
	return (
		<div>
			<p>If you continue, you agree to send the API request.</p>
			<div
				className={css`
					margin-top: 1rem;
					display: flex;
					justify-content: flex-end;
					gap: 0.5rem;
				`}
			>
				<Button
					id="fetch-exam-seats"
					type="button"
					onClick={() => navigate(<SecondPage />)}
				>
					Proceed
				</Button>
				<Button
					id="fetch-exam-seats"
					type="button"
					color="none"
					onClick={() => exit()}
				>
					Exit
				</Button>
			</div>
		</div>
	);
}
