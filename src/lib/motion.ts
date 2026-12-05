// Shared scroll motion for every page: two-way reveals and the route line.

/** Scroll motion that replays both ways: .in near the bottom of the screen, .on at the route head's line. */
export function reveal() {
	const rv = [...document.querySelectorAll<HTMLElement>('[data-rv]')];
	if (!rv.length || !matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
	for (const el of rv) el.classList.add('rv');
	let queued = false;
	const update = () => {
		queued = false;
		const h = innerHeight;
		// At the very bottom nothing can scroll up to the line, so everything visible counts as reached.
		const end = scrollY + h >= document.documentElement.scrollHeight - 2;
		for (const el of rv) {
			const top = el.getBoundingClientRect().top;
			el.classList.toggle('in', top < h * 0.9);
			el.classList.toggle('on', top < (end ? h : h * 0.55));
		}
	};
	addEventListener(
		'scroll',
		() => {
			if (!queued) {
				queued = true;
				requestAnimationFrame(update);
			}
		},
		{ passive: true },
	);
	addEventListener('resize', update);
	update();
}

interface RouteOptions {
	/** Positioned box the line is drawn in. */
	root: HTMLElement;
	/** The pixel square the line leaves from. */
	start: Element;
	/** The block the line turns into; it gets .arrived when the line reaches it. */
	end: HTMLElement;
	/** x of the gutter the line runs down, relative to root. */
	gutter: (root: DOMRect, cell: number) => number;
	/** y of the turn into the gutter, relative to root. Defaults to half a cell under the square. */
	turn?: (root: DOMRect, cell: number) => number;
}

/**
 * The route: a lattice line that leaves a pixel square, runs down the gutter as you read,
 * and turns into the end block, which lights when the route arrives. Adds .route-on to root.
 */
export function route({ root, start, end, gutter, turn }: RouteOptions) {
	const world = document.querySelector<HTMLElement>('.world');
	if (!world) return;
	const ns = 'http://www.w3.org/2000/svg';
	const svg = document.createElementNS(ns, 'svg');
	svg.setAttribute('class', 'route');
	svg.setAttribute('aria-hidden', 'true');
	svg.setAttribute('focusable', 'false');
	const lit = document.createElementNS(ns, 'path');
	lit.setAttribute('class', 'route-lit');
	const head = document.createElementNS(ns, 'rect');
	head.setAttribute('class', 'route-head');
	head.setAttribute('width', '8');
	head.setAttribute('height', '8');
	svg.append(lit, head);
	root.prepend(svg);

	let geo = { x0: 0, y0: 0, y1: 0, gx: 0, ym: 0, xm: 0 };
	let total = 0;
	const layout = () => {
		const h = root.getBoundingClientRect();
		const s = start.getBoundingClientRect();
		const m = end.getBoundingClientRect();
		const cell = parseFloat(getComputedStyle(world).backgroundSize) || 1;
		geo = {
			x0: s.left + s.width / 2 - h.left,
			y0: s.bottom - h.top,
			y1: turn ? turn(h, cell) : s.bottom - h.top + cell / 2,
			gx: gutter(h, cell),
			ym: Math.min(m.top + m.height / 2, m.top + cell) - h.top,
			xm: m.left - h.left,
		};
		svg.setAttribute('width', String(h.width));
		svg.setAttribute('height', String(h.height));
		const { x0, y0, y1, gx, ym, xm } = geo;
		lit.setAttribute('d', `M${x0} ${y0}V${y1}H${gx}V${ym}H${xm}`);
		total = lit.getTotalLength();
		draw();
	};
	const LEAD = 160; // px of scroll that draw the stub and the turn into the gutter
	const INTRO_DELAY = 700; // the title's square settles first
	const INTRO = 1100;
	const t0 = performance.now();
	const still = matchMedia('(prefers-reduced-motion: reduce)');
	// A page that barely scrolls draws the route once as it opens, at a steady pace.
	const intro = () => document.documentElement.scrollHeight - innerHeight < LEAD;
	const introProgress = () => Math.min(1, Math.max(0, (performance.now() - t0 - INTRO_DELAY) / INTRO));
	const targetLength = () => {
		if (still.matches) return total;
		const { x0, y0, y1, gx, ym, xm } = geo;
		const h = root.getBoundingClientRect();
		const head0 = y1 - y0 + Math.abs(x0 - gx); // stub + turn into the gutter
		const max = document.documentElement.scrollHeight - innerHeight;
		const atEnd = scrollY >= max - 4;
		if (intro()) return total * (1 - (1 - introProgress()) ** 3);
		// A short page whose end block is already on screen spreads the route over the whole scroll,
		// so it arrives exactly at the bottom instead of the moment the page opens.
		// clientHeight ignores the mobile toolbar, so the choice does not flip while scrolling.
		if (h.top + scrollY + ym < document.documentElement.clientHeight * 0.95) {
			return atEnd ? total : total * Math.min(1, Math.max(0, scrollY / max));
		}
		if (scrollY <= 0) return 0;
		if (scrollY < LEAD) return (scrollY / LEAD) * head0;
		// The tip races down until it reaches a reading line at 55% of the viewport, then rides it,
		// so it is always on screen.
		const reading = innerHeight * 0.55 - h.top;
		const raced = y1 + (scrollY - LEAD) * 3;
		const tipY = atEnd ? ym : Math.max(y1, Math.min(ym, reading, raced));
		const into = tipY >= ym && (atEnd || reading >= ym) ? Math.abs(xm - gx) : 0;
		return Math.min(total, head0 + (tipY - y1) + into);
	};
	let shown = 0;
	let raf = 0;
	const paint = () => {
		lit.style.strokeDasharray = `${total}`;
		lit.style.strokeDashoffset = `${total - shown}`;
		const tip = lit.getPointAtLength(shown);
		head.setAttribute('x', String(tip.x - 4));
		head.setAttribute('y', String(tip.y - 4));
		head.style.opacity = shown > 0.5 && shown < total - 1 ? '1' : '0';
		end.classList.toggle('arrived', shown >= total - 1);
	};
	// Ease the drawn length toward the target each frame: the line glides instead of jumping.
	// The intro is already timed, so it is painted as is.
	const tick = () => {
		const target = targetLength();
		const timed = intro() && introProgress() < 1;
		shown = timed || Math.abs(target - shown) < 0.5 ? target : shown + (target - shown) * 0.16;
		paint();
		raf = shown === target && !timed ? 0 : requestAnimationFrame(tick);
	};
	const draw = () => {
		if (!raf) raf = requestAnimationFrame(tick);
	};
	root.classList.add('route-on');
	layout();
	addEventListener('scroll', draw, { passive: true });
	// ponytail: re-measure once the square has settled from its entrance animation.
	setTimeout(layout, 1000);
	addEventListener('resize', layout);
	document.fonts?.ready.then(layout);
	new ResizeObserver(layout).observe(root);
}
