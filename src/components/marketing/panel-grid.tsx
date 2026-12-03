"use client";

import {
  Children,
  cloneElement,
  isValidElement,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react";

type Props = {
  className?: string;
  children: ReactNode;
  /** last = stretch final panel only (Global Principles / Our Values) */
  equalize?: "last" | "all";
};

/** Equalizes panel card heights like Global PrinciplesPanelGrid. */
export function PanelGrid({ className, children, equalize = "last" }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [minHeight, setMinHeight] = useState<number | undefined>();

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const panels = [...root.querySelectorAll<HTMLElement>(":scope > article")];
    if (panels.length < 2) return;

    const sync = () => {
      panels.forEach((el) => {
        el.style.minHeight = "";
      });
      void root.offsetHeight;

      const sources =
        equalize === "all" ? panels : panels.slice(0, panels.length - 1);
      const height = Math.ceil(
        Math.max(...sources.map((el) => el.getBoundingClientRect().height), 0),
      );
      if (height <= 0) return;

      if (equalize === "all") {
        panels.forEach((el) => {
          el.style.minHeight = `${height}px`;
        });
      } else {
        panels[panels.length - 1].style.minHeight = `${height}px`;
      }

      setMinHeight((prev) => (prev === height ? prev : height));
    };

    sync();
    const observer = new ResizeObserver(() => {
      requestAnimationFrame(sync);
    });
    panels.forEach((el) => observer.observe(el));
    window.addEventListener("resize", sync);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", sync);
    };
  }, [children, equalize]);

  const childCount = Children.count(children);
  const lastIndex = childCount - 1;

  return (
    <div ref={rootRef} className={className}>
      {Children.map(children, (child, index) => {
        if (!isValidElement(child) || minHeight == null) {
          return child;
        }
        if (equalize === "last" && index !== lastIndex) {
          return child;
        }

        const element = child as ReactElement<{ style?: CSSProperties }>;
        return cloneElement(element, {
          style: {
            ...element.props.style,
            minHeight,
          },
        });
      })}
    </div>
  );
}
