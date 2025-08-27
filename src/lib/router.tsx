import { render } from "hono/jsx/dom";
import type { JSX } from "hono/jsx/jsx-runtime";

const ROUTER_OUTLET_ID = "router-outlet";

/**
 * A placeholder component that marks the location where routed components will be rendered.
 * @returns {JSX.Element} A div element with a specific ID.
 */
export const Router = (): JSX.Element => {
	return <div id={ROUTER_OUTLET_ID}></div>;
};

/**
 * Renders a component inside the Router's outlet.
 * If the outlet is not yet in the DOM, it waits for it to appear.
 * @param {JSX.Element} component - The component to render.
 */
export function navigate(component: JSX.Element) {
	const outlet = document.getElementById(ROUTER_OUTLET_ID);

	const renderInOutlet = (element: HTMLElement) => {
		// Clear the outlet first
		while (element.firstChild) {
			element.removeChild(element.firstChild);
		}
		render(component, element);
	};

	if (outlet) {
		renderInOutlet(outlet);
	} else {
		// If the outlet is not yet in the DOM, use a MutationObserver to wait for it.
		const observer = new MutationObserver((_mutations, obs) => {
			const outletElement = document.getElementById(ROUTER_OUTLET_ID);
			if (outletElement) {
				obs.disconnect(); // Stop observing
				renderInOutlet(outletElement);
			}
		});

		observer.observe(document.body, {
			childList: true,
			subtree: true,
		});
	}
}
