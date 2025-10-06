import { describe, it, expect, vi } from 'vitest';
import { lazyLoadImages } from './lazyLoad';

describe('lazyLoadImages', () => {
  it('should be defined', () => {
    expect(lazyLoadImages).toBeDefined();
  });
});
