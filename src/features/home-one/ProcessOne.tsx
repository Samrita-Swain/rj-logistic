"use client";

import { useEffect, useRef, useState } from "react";

interface Step {
    icon: string;
    title: string;
    description: string;
}

const STEPS: Step[] = [
    {
        icon: "icon-phone-call",
        title: "Requirement & Planning",
        description:
            "We understand your transportation needs and develop tailored logistics plans for efficient cargo movement.",
    },
    {
        icon: "icon-box1",
        title: "Load Management & Coordination",
        description:
            "Our team coordinates bulk material handling, resource allocation, and shipment preparation with precision.",
    },
    {
        icon: "icon-packaging",
        title: "Handling & Dispatch",
        description:
            "We ensure organized cargo handling, operational coordination, and timely dispatch for smooth transportation.",
    },
    {
        icon: "icon-truck",
        title: "Transportation & Delivery",
        description:
            "We focus on safe, reliable, and timely delivery through efficient transportation and real-time shipment tracking.",
    },
];

const LAST = STEPS.length - 1;

/* Timeline settings (all are fractions, 0 to 1) */
const START_HOLD = 0.05; // pause on step 1 before the first arrow leaves
const END_HOLD = 0.18; // pause on the finished process before the page moves on
const STEP_PAUSE = 0.3; // reading pause on each step before its arrow leaves
const SMOOTHING_MS = 90; // higher = softer arrow, lower = tighter to the scroll
const LINE_GAP = 14; // px between an icon and its connecting line

/* All styles for this section. No separate CSS file is needed. */
const CSS = `
.process-scroll-wrapper {
    --process-accent: #ed7900;
    --process-track: rgba(237, 121, 0, 0.3);
    --process-scroll-length: 450vh; /* bigger = slower steps */
    --process-upcoming: 0.28;       /* 0 = hide upcoming icons completely */
    --process-icon-radius: 50%;     /* shape of the glow around the icon */

    position: relative;
    width: 100%;
    height: var(--process-scroll-length);
    margin: 0;
    padding: 0;
}

.process-scroll-wrapper .process-one {
    position: sticky;
    top: 0;
    display: flex;
    align-items: center;
    width: 100%;
    height: 100vh;
    min-height: 0;
    margin: 0;
    padding-top: 24px;
    padding-bottom: 24px;
    overflow: hidden;
}

/* Added by the component when the section cannot fit on the screen */
.process-scroll-wrapper.is-static {
    height: auto;
}

.process-scroll-wrapper.is-static .process-one {
    position: relative;
    height: auto;
    padding-top: 80px;
    padding-bottom: 80px;
}

/* ==========================================
   STEPS
========================================== */

/* !important keeps the arrows visible even if old CSS is still loaded */
.process-scroll-wrapper .process-one__list > li {
    position: relative;
    overflow: visible !important;
    opacity: 1 !important;
    visibility: visible !important;
    transform: none !important;
}

/* Steps stacked in one column: leave room for a downward arrow */
.process-scroll-wrapper.is-stacked .process-one__list > li:not(:last-child) {
    padding-bottom: 84px;
}

.process-scroll-wrapper .process-one__icon {
    position: relative;
    z-index: 3;
    opacity: var(--process-upcoming);
    transform: scale(0.88);
    transition:
        opacity 0.45s ease,
        transform 0.55s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.process-scroll-wrapper .process-one__title,
.process-scroll-wrapper .process-one__text {
    opacity: 0;
    transform: translateY(24px);
    transition:
        opacity 0.45s ease,
        transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.process-scroll-wrapper .step-active .process-one__icon {
    opacity: 1;
    transform: scale(1);
}

.process-scroll-wrapper .step-active .process-one__title,
.process-scroll-wrapper .step-active .process-one__text {
    opacity: 1;
    transform: translateY(0);
}

.process-scroll-wrapper .step-active .process-one__text {
    transition-delay: 0.08s;
}

.process-scroll-wrapper .step-current .process-one__icon {
    transform: scale(1.06);
}

/* ==========================================
   CLICKABLE ICON + CURRENT STEP GLOW
========================================== */

.process-scroll-wrapper .process-one__jump {
    position: absolute;
    top: 50%;
    left: 50%;
    z-index: 4;
    width: var(--icon-size, 100%);
    height: 100%;
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: var(--process-icon-radius);
    background: transparent;
    transform: translate(-50%, -50%);
    cursor: pointer;
    transition: box-shadow 0.3s ease;
}

.process-scroll-wrapper.is-static .process-one__jump {
    display: none;
}

.process-scroll-wrapper .process-one__jump:hover {
    box-shadow: 0 0 0 6px var(--process-track);
}

.process-scroll-wrapper .process-one__jump:focus-visible {
    outline: 3px solid var(--process-accent);
    outline-offset: 5px;
}

.process-scroll-wrapper .step-current .process-one__jump {
    animation: processPulse 1.9s ease-out infinite;
}

@keyframes processPulse {
    0% {
        box-shadow: 0 0 0 0 rgba(237, 121, 0, 0.45);
    }

    75%,
    100% {
        box-shadow: 0 0 0 18px rgba(237, 121, 0, 0);
    }
}

/* ==========================================
   CONNECTING LINE + ARROW
   The component sets left, top, width and --fill (0 to 1).
========================================== */

.process-scroll-wrapper .process-one__line {
    --fill: 0;

    position: absolute;
    z-index: 2;
    display: none;
    height: 0;
    transform-origin: 0 0;
    pointer-events: none;
}

/* Dashed path that shows once its step is open */
.process-scroll-wrapper .process-one__line::before {
    content: "";
    position: absolute;
    top: -1px;
    left: 0;
    right: 0;
    border-top: 2px dashed var(--process-track);
    opacity: 0;
    transition: opacity 0.4s ease;
}

.process-scroll-wrapper .step-active .process-one__line::before {
    opacity: 1;
}

.process-scroll-wrapper .process-one__line-fill {
    position: absolute;
    display: block;
    top: -1px;
    left: 0;
    width: calc((100% - 10px) * var(--fill));
    height: 2px;
    background: var(--process-accent);
}

.process-scroll-wrapper .process-one__line-arrow {
    position: absolute;
    display: block;
    top: -10px;
    left: calc((100% - 20px) * var(--fill));
    width: 20px;
    height: 20px;
    background: var(--process-accent);
    clip-path: polygon(0 0, 100% 50%, 0 100%, 28% 50%);
    opacity: 0;
    transition: opacity 0.3s ease;
}

/* The arrow is visible as soon as its step opens, then moves with the scroll */
.process-scroll-wrapper .step-active .process-one__line-arrow {
    opacity: 1;
}

/* ==========================================
   MOBILE - normal scrolling, no pin
========================================== */

@media (max-width: 767px) {
    .process-scroll-wrapper {
        height: auto;
    }

    .process-scroll-wrapper .process-one,
    .process-scroll-wrapper.is-static .process-one {
        position: relative;
        height: auto;
        padding-top: 60px;
        padding-bottom: 60px;
    }
}

/* ==========================================
   REDUCED MOTION - everything visible
========================================== */

@media (prefers-reduced-motion: reduce) {
    .process-scroll-wrapper {
        height: auto;
    }

    .process-scroll-wrapper .process-one {
        position: relative;
        height: auto;
    }

    .process-scroll-wrapper .process-one__icon,
    .process-scroll-wrapper .process-one__title,
    .process-scroll-wrapper .process-one__text {
        opacity: 1;
        transform: none;
        transition: none;
    }

    .process-scroll-wrapper .step-current .process-one__jump {
        animation: none;
    }
}
`;

const clamp = (value: number, min = 0, max = 1): number =>
    Math.min(max, Math.max(min, value));

/*
 * position: sticky stops working when a parent has overflow: hidden.
 * Swap it for overflow: clip, which looks the same but keeps sticky working.
 * Returns a function that puts the original styles back.
 */
function unlockSticky(element: HTMLElement): () => void {
    const restore: Array<() => void> = [];

    for (
        let node = element.parentElement;
        node && node !== document.documentElement;
        node = node.parentElement
    ) {
        const { overflowX, overflowY } = getComputedStyle(node);
        const isHidden = overflowX === "hidden" || overflowY === "hidden";
        const isScroller =
            /auto|scroll/.test(overflowY) &&
            node.scrollHeight > node.clientHeight + 1;

        if (!isHidden || isScroller) continue;

        const { style } = node;
        const previousX = style.overflowX;
        const previousY = style.overflowY;
        style.overflowX = overflowX === "hidden" ? "clip" : "visible";
        style.overflowY = overflowY === "hidden" ? "clip" : "visible";
        restore.push(() => {
            style.overflowX = previousX;
            style.overflowY = previousY;
        });
    }

    return () => restore.forEach((undo) => undo());
}

export default function ProcessOne() {
    const wrapperRef = useRef<HTMLDivElement>(null);
    const sectionRef = useRef<HTMLElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const itemRefs = useRef<HTMLLIElement[]>([]);
    const lineRefs = useRef<HTMLDivElement[]>([]);
    const goToStepRef = useRef<(index: number) => void>(() => {});

    const [activeStep, setActiveStep] = useState<number>(-1);

    useEffect(() => {
        const wrapper = wrapperRef.current;
        const section = sectionRef.current;
        const content = contentRef.current;
        const items = itemRefs.current;
        const lines = lineRefs.current;
        if (!wrapper || !section || !content) return;

        const mobile = window.matchMedia("(max-width: 767px)");
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
        const restoreOverflow = unlockSticky(wrapper);

        let pinned = false;
        let singleRow = true;
        let current: number | null = null; // smoothed position: 0 = step 1, 3 = step 4
        let frame = 0;
        let lastTime = 0;

        /* ---------- Layout ---------- */

        const measure = () => {
            // Pin only when the whole section fits on the screen.
            pinned =
                !mobile.matches &&
                !reduced.matches &&
                content.offsetHeight + 48 <= window.innerHeight;
            wrapper.classList.toggle("is-static", !pinned);

            const isStacked = items.every(
                (item, i) =>
                    i === 0 ||
                    item.offsetTop >=
                        items[i - 1].offsetTop + items[i - 1].offsetHeight - 1
            );
            wrapper.classList.toggle("is-stacked", isStacked);

            const boxes = items.map((item) => {
                const icon =
                    item.querySelector<HTMLElement>(".process-one__icon") ??
                    item;
                const itemBox = item.getBoundingClientRect();
                const iconBox = icon.getBoundingClientRect();
                // Some themes stretch the icon box across the whole column.
                const size =
                    icon.offsetWidth > icon.offsetHeight * 1.6
                        ? icon.offsetHeight
                        : icon.offsetWidth;
                item.style.setProperty("--icon-size", `${size}px`);
                return {
                    left: itemBox.left,
                    top: itemBox.top,
                    width: itemBox.width,
                    height: itemBox.height,
                    x: iconBox.left + iconBox.width / 2,
                    y: iconBox.top + iconBox.height / 2,
                    half: size / 2,
                };
            });

            singleRow = boxes.every(
                (box, i) => i === 0 || box.x > boxes[i - 1].x + 20
            );

            // Fit every line exactly between its two icons.
            lines.forEach((line, i) => {
                const from = boxes[i];
                const to = boxes[i + 1];

                if (isStacked) {
                    line.style.display = "block";
                    line.style.left = `${from.width / 2}px`;
                    line.style.top = `${from.height - 72}px`;
                    line.style.width = "60px";
                    line.style.transform = "rotate(90deg)";
                    return;
                }

                const dx = to.x - from.x;
                const dy = to.y - from.y;
                const distance = Math.hypot(dx, dy);
                const space = distance - from.half - to.half;
                const gap = Math.min(LINE_GAP, Math.max(0, space * 0.15));
                const offset = (from.half + gap) / distance;

                // Hidden only when the next step wraps onto a new row.
                line.style.display = dx > 20 && space > 0 ? "block" : "none";
                line.style.left = `${from.x + dx * offset - from.left}px`;
                line.style.top = `${from.y + dy * offset - from.top}px`;
                line.style.width = `${Math.max(0, space - gap * 2)}px`;
                line.style.transform = `rotate(${Math.atan2(dy, dx)}rad)`;
            });
        };

        /* ---------- Scroll position -> timeline position ---------- */

        const getTarget = (): number => {
            const viewport = window.innerHeight;
            if (reduced.matches) return LAST;

            if (pinned) {
                const top = wrapper.getBoundingClientRect().top;
                if (top > viewport * 0.4) return -1;

                const range = wrapper.offsetHeight - section.offsetHeight;
                const progress = clamp(-top / range);
                return (
                    clamp(
                        (progress - START_HOLD) / (1 - START_HOLD - END_HOLD)
                    ) * LAST
                );
            }

            // Not pinned: steps appear as they enter the screen.
            const page = document.documentElement;
            const atPageEnd =
                window.scrollY + viewport >= page.scrollHeight - 2;
            const revealLine = viewport * 0.85;
            const tops = items.map((el) => el.getBoundingClientRect().top);

            if (atPageEnd && tops[0] < viewport) return LAST;
            if (tops[0] > revealLine) return -1;
            if (singleRow) {
                return clamp((revealLine - tops[0]) / (viewport * 0.5)) * LAST;
            }
            const index = tops.filter((top) => top <= revealLine).length - 1;
            if (index >= LAST) return LAST;
            // Part of the way to the next step, so the arrow moves smoothly.
            const distance = tops[index + 1] - tops[index];
            return index + clamp((revealLine - tops[index]) / distance, 0, 0.97);
        };

        /* ---------- Drawing ---------- */

        const draw = (position: number) => {
            lines.forEach((line, i) => {
                const fill = clamp(
                    (position - i - STEP_PAUSE) / (1 - STEP_PAUSE)
                );
                line.style.setProperty("--fill", fill.toFixed(4));
            });
            // A step opens at the moment the arrow reaches its icon.
            setActiveStep(position < 0 ? -1 : Math.floor(position + 0.02));
        };

        const tick = (time: number) => {
            const target = getTarget();
            const delta = lastTime ? Math.min(time - lastTime, 64) : 16;
            lastTime = time;

            if (current === null || target < 0 || current < 0 || !pinned) {
                current = target < 0 || !pinned ? target : 0;
            }
            current += (target - current) * (1 - Math.exp(-delta / SMOOTHING_MS));

            const settled = Math.abs(target - current) < 0.001;
            if (settled) current = target;
            draw(current);

            frame = settled ? 0 : requestAnimationFrame(tick);
            if (settled) lastTime = 0;
        };

        const requestTick = () => {
            if (!frame) frame = requestAnimationFrame(tick);
        };

        const handleResize = () => {
            measure();
            requestTick();
        };

        /* ---------- Click a step to travel to it ---------- */

        goToStepRef.current = (index: number) => {
            if (!pinned) return;
            const range = wrapper.offsetHeight - section.offsetHeight;
            const progress =
                START_HOLD +
                (index / LAST) * (1 - START_HOLD - END_HOLD) +
                0.015;
            window.scrollTo({
                top:
                    window.scrollY +
                    wrapper.getBoundingClientRect().top +
                    progress * range,
                behavior: "smooth",
            });
        };

        handleResize();

        // capture: true also catches scrolling inside a parent container
        const scrollOptions: AddEventListenerOptions = { passive: true, capture: true };
        window.addEventListener("scroll", requestTick, scrollOptions);
        window.addEventListener("resize", handleResize);
        mobile.addEventListener("change", handleResize);
        reduced.addEventListener("change", handleResize);

        const observer = new ResizeObserver(handleResize);
        observer.observe(content);
        document.fonts?.ready.then(() => {
            if (wrapper.isConnected) handleResize();
        });

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", requestTick, scrollOptions);
            window.removeEventListener("resize", handleResize);
            mobile.removeEventListener("change", handleResize);
            reduced.removeEventListener("change", handleResize);
            observer.disconnect();
            restoreOverflow();
        };
    }, []);

    const getStepClass = (index: number): string => {
        if (index > activeStep) return "";
        return index === activeStep ? "step-active step-current" : "step-active";
    };

    return (
        <div ref={wrapperRef} className="process-scroll-wrapper">
            <style dangerouslySetInnerHTML={{ __html: CSS }} />
            <section ref={sectionRef} className="process-one">
                <div className="process-one__map"></div>

                <div ref={contentRef} className="container">
                    <div className="section-title text-center sec-title-animation animation-style2">
                        <div className="section-title__tagline-box">
                            <h6 className="section-title__tagline">
                                Working Process
                            </h6>
                        </div>

                        <h3 className="section-title__title">
                            A Smarter Approach
                            <br />
                            to <span>Seamless Logistics</span>
                        </h3>
                    </div>

                    <div className="process-one__inner">
                        <ul className="process-one__list list-unstyled">
                            {STEPS.map((step, index) => (
                                <li
                                    key={step.title}
                                    ref={(el) => {
                                        if (el) itemRefs.current[index] = el;
                                    }}
                                    className={getStepClass(index)}
                                    aria-current={
                                        index === activeStep ? "step" : undefined
                                    }
                                >
                                    <div className="process-one__icon">
                                        <span className={step.icon}></span>

                                        <div className="process-one__count">
                                            0{index + 1}
                                        </div>

                                        <button
                                            type="button"
                                            className="process-one__jump"
                                            aria-label={`Go to step ${index + 1}: ${step.title}`}
                                            onClick={() =>
                                                goToStepRef.current(index)
                                            }
                                        ></button>
                                    </div>

                                    <h4 className="process-one__title">
                                        {step.title}
                                    </h4>

                                    <p className="process-one__text">
                                        {step.description}
                                    </p>

                                    {index < LAST && (
                                        <div
                                            ref={(el) => {
                                                if (el)
                                                    lineRefs.current[index] = el;
                                            }}
                                            className="process-one__line"
                                            aria-hidden="true"
                                        >
                                            <span className="process-one__line-fill"></span>
                                            <span className="process-one__line-arrow"></span>
                                        </div>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>
        </div>
    );
}
