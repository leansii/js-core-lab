import { describe, it, expect, vi } from 'vitest';
import { debounce } from './debounce';

describe('debounce', () => {
  vi.useFakeTimers();

  it('should call the function only once after the wait time', () => {
    const func = vi.fn();
    const debouncedFunc = debounce(func, 500);

    debouncedFunc();
    debouncedFunc();
    debouncedFunc();

    expect(func).not.toHaveBeenCalled();
    vi.advanceTimersByTime(500);
    expect(func).toHaveBeenCalledTimes(1);
  });

  it('should reset the timer on subsequent calls', () => {
    const func = vi.fn();
    const debouncedFunc = debounce(func, 500);

    debouncedFunc(1);
    vi.advanceTimersByTime(400);
    debouncedFunc(2); // Timer is reset
    vi.advanceTimersByTime(400);
    expect(func).not.toHaveBeenCalled();

    vi.advanceTimersByTime(100);
    expect(func).toHaveBeenCalledTimes(1);
    expect(func).toHaveBeenCalledWith(2); // Called with the latest arguments
  });

  it('should preserve the `this` context', () => {
    const context = {
      func: vi.fn(),
    };
    const debouncedFunc = debounce(context.func, 500);
    debouncedFunc.call(context);

    vi.advanceTimersByTime(500);
    expect(context.func).toHaveBeenCalled();
    expect(context.func.mock.instances[0]).toBe(context);
  });
});