import { describe, it, expect, vi } from 'vitest';
import { createPubSub } from './createPubSub';

describe('createPubSub', () => {
  it('should call a subscriber when an event is published', () => {
    const pubSub = createPubSub();
    const callback = vi.fn();
    pubSub.subscribe('test-event', callback);
    pubSub.publish('test-event', 123);
    expect(callback).toHaveBeenCalledWith(123);
  });

  it('should allow unsubscribing', () => {
    const pubSub = createPubSub();
    const callback = vi.fn();
    const unsubscribe = pubSub.subscribe('test-event', callback);

    unsubscribe();
    pubSub.publish('test-event', 123);
    expect(callback).not.toHaveBeenCalled();
  });

  it('should call all subscribers for an event', () => {
    const pubSub = createPubSub();
    const cb1 = vi.fn();
    const cb2 = vi.fn();
    pubSub.subscribe('multi-event', cb1);
    pubSub.subscribe('multi-event', cb2);

    pubSub.publish('multi-event', 'data');
    expect(cb1).toHaveBeenCalledWith('data');
    expect(cb2).toHaveBeenCalledWith('data');
  });

  it('should not fail when publishing an event with no subscribers', () => {
    const pubSub = createPubSub();
    expect(() => pubSub.publish('no-one-cares', 'data')).not.toThrow();
  });
});