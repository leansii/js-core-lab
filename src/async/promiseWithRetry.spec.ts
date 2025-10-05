import { describe, it, expect, vi } from 'vitest';
import { promiseWithRetry } from './promiseWithRetry';

// Mock timer for delay
vi.useFakeTimers();

describe('promiseWithRetry', () => {
  it('should resolve on the first attempt if successful', async () => {
    const operation = vi.fn().mockResolvedValue('OK');
    const promise = promiseWithRetry(operation, 3, 10);
    await vi.runAllTimersAsync();
    await expect(promise).resolves.toBe('OK');
    expect(operation).toHaveBeenCalledTimes(1);
  });

  it('should retry and eventually resolve', async () => {
    const operation = vi.fn()
      .mockRejectedValueOnce(new Error('Fail 1'))
      .mockRejectedValueOnce(new Error('Fail 2'))
      .mockResolvedValue('OK');

    const promise = promiseWithRetry(operation, 3, 10);
    await vi.runAllTimersAsync();
    await expect(promise).resolves.toBe('OK');
    expect(operation).toHaveBeenCalledTimes(3);
  });

  it('should reject after all retries have failed', async () => {
    const finalError = new Error('Final Fail');
    const operation = vi.fn()
      .mockRejectedValue(finalError);

    const promise = promiseWithRetry(operation, 3, 10);
    await vi.runAllTimersAsync();
    await expect(promise).rejects.toThrow(finalError);
    expect(operation).toHaveBeenCalledTimes(3);
  });

  it('should wait for the specified delay between retries', async () => {
    const operation = vi.fn()
      .mockRejectedValueOnce(new Error('Fail'))
      .mockResolvedValue('OK');
    const delay = 100;

    const promise = promiseWithRetry(operation, 2, delay);

    // Before delay, should have been called once
    await vi.advanceTimersByTimeAsync(0);
    expect(operation).toHaveBeenCalledTimes(1);

    // After delay, should be called again
    await vi.advanceTimersByTimeAsync(delay);
    expect(operation).toHaveBeenCalledTimes(2);

    await vi.runAllTimersAsync();
    await expect(promise).resolves.toBe('OK');
  });
});