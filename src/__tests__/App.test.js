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

    act(() => reset.click());
    expect(current()).toBe("Let's Bingo!");
    expect(container.querySelector(".number-container")).toBeNull();
    act(() => jest.advanceTimersByTime(1000));
    expect(push.disabled).toBe(false);
  } finally {
    act(() => root.unmount());
    delete global.IS_REACT_ACT_ENVIRONMENT;
    jest.useRealTimers();
  }
});
