import { css } from "@emotion/css";
import classNames from "classnames";
import type { JSX } from "hono/jsx";
import { colors } from "../lib/colors";

export default function Button({
	color,
	className,
	children,
	...props
}: {
	color?: keyof typeof colors;
} & JSX.IntrinsicElements["button"]) {
	const style = css`
		background: ${color ? colors[color] : colors.primary};
		color: ${color === "none" ? "black" : "white"};
		border: ${colors.border} solid 1px;
		border-radius: 0.5rem;
		padding: 0.5rem 1rem;
		cursor: pointer;

		&:hover {
			filter: brightness(0.9);
		}
	`;
	return (
		<button className={classNames(style, className)} {...props} >
			{children}
		</button>
	);
}
