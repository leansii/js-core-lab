import { describe, it, expect, vi } from 'vitest';
import { throttle } from './throttle';

describe('throttle', () => {
  it('should be defined', () => {
    expect(throttle).toBeDefined();
  });
});
