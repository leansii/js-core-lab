import { describe, it, expect } from 'vitest';
import { sanitizeHTML } from './domSanitization';

describe('sanitizeHTML', () => {
  it('should be defined', () => {
    expect(sanitizeHTML).toBeDefined();
  });
});
