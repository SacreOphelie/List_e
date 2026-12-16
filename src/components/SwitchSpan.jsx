"use client";

import { useLayoutEffect, useRef } from "react";

export default function SwitchChoix({ options, value, onChange }) {
    const itemsRef = useRef({});
    const spanRef = useRef(null);

    useLayoutEffect(() => {
        const cible = itemsRef.current[value];
        const span = spanRef.current;
        if (!cible || !span) return;

        const updateSpan = () => {
            span.style.width = `${cible.offsetWidth}px`;
            span.style.transform = `translateX(${cible.offsetLeft}px)`;
        };
        updateSpan();

        // recalcule si la taille change (responsive, chargement des polices...)
        const observer = new ResizeObserver(updateSpan);
        observer.observe(cible);
        observer.observe(cible.parentElement);
        return () => observer.disconnect();
    }, [value]);

    return (
        <div className="container-switch">
            <span ref={spanRef}></span>
            {options.map((option) => (
                <div
                    key={option.value}
                    ref={(el) => { itemsRef.current[option.value] = el; }}
                    className={`choice ${value === option.value ? "active" : ""}`}
                    onClick={() => onChange(option.value)}
                >
                    {option.label}
                </div>
            ))}
        </div>
    );
}