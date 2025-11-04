import { css } from "@emotion/css";
import Button from "../components/button";
import { navigate } from "../lib/router";
import { exit } from "../lib/utils";
import SecondPage from "./second";

export default function MainPage() {
	return (
		<div>
			<p>続行した場合は、APIリクエストを単位認定試験のサーバーに送信することに同意したことになります。</p>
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
					続行
				</Button>
				<Button
					id="fetch-exam-seats"
					type="button"
					color="none"
					onClick={() => exit()}
				>
					閉じる
				</Button>
			</div>
		</div>
	);
}
