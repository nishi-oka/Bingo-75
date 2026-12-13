import { act } from "react";
import { createRoot } from "react-dom/client";
import App from "../App";

test("draws distinct numbers, shows the previous draw and resets", () => {
  jest.useFakeTimers();
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement("div");
  const root = createRoot(container);
  const current = () => container.querySelector(".current-number").textContent;

  try {
    act(() => root.render(<App />));
    const [push, reset] = container.querySelectorAll("button");
    expect(current()).toBe("Let's Bingo!");

    act(() => push.click());
    expect(reset.disabled).toBe(true);
    act(() => jest.advanceTimersByTime(2000));
    const first = current();
    expect(Number(first)).toBeGreaterThanOrEqual(1);
    expect(Number(first)).toBeLessThanOrEqual(75);

    act(() => push.click());
    act(() => jest.advanceTimersByTime(2000));
    expect(current()).not.toBe(first);
    expect(container.querySelector(".number-item").textContent).toBe(first);

    const draws = [first, current()];
    for (let i = 2; i < 74; i++) {
      act(() => push.click());
      act(() => jest.advanceTimersByTime(2000));
      draws.push(current());
    }

    act(() => push.click());
    act(() => jest.advanceTimersByTime(2000));

    const last = container.querySelector(".current-number .animate-number");
    expect(last).not.toBeNull();
    draws.push(last.textContent);
    expect(container.querySelectorAll(".number-item")).toHaveLength(74);
    expect(push.disabled).toBe(true);
    act(() => {
      last.dispatchEvent(new Event("animationend", { bubbles: true }));
    });
    act(() => jest.advanceTimersByTime(5000));
    expect(current()).toBe(draws[74]);
    expect(container.querySelectorAll(".number-item")).toHaveLength(74);
    expect(push.disabled).toBe(false);

    act(() => push.click());
    expect(push.disabled).toBe(true);
    act(() => jest.advanceTimersByTime(900));

    const history = Array.from(
      container.querySelectorAll(".number-item"),
      (item) => item.textContent,
    );
    expect(history).toHaveLength(75);
    expect(new Set(history).size).toBe(75);
    expect(history).toEqual(draws);
    expect(history.map(Number).sort((a, b) => a - b)).toEqual(
      Array.from({ length: 75 }, (_, i) => i + 1),
    );
    expect(current()).toBe("Finish");
    expect(container.querySelectorAll("button")).toHaveLength(1);
    expect(container.querySelector("button")).toBe(reset);

    act(() => reset.click());
    expect(current()).toBe("Let's Bingo!");
    expect(container.querySelector(".number-container")).toBeNull();
    act(() => jest.advanceTimersByTime(1000));
    expect(container.querySelector(".start-button button").disabled).toBe(
      false,
    );
  } finally {
    act(() => root.unmount());
    delete global.IS_REACT_ACT_ENVIRONMENT;
    jest.useRealTimers();
  }
});
