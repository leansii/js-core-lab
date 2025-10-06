/**
 * @topic Data Structures
 * @difficulty medium
 *
 * @description
 * Implement a Least Recently Used (LRU) Cache.
 *
 * An LRU cache is a fixed-size cache that evicts the least recently used item when it is full.
 *
 * The cache should have the following methods:
 * - `constructor(capacity)`: Initializes the cache with a given capacity.
 * - `get(key)`: Retrieves the value for a given key. If the key exists, it should be marked as recently used. If the key does not exist, it should return -1.
 * - `put(key, value)`: Inserts or updates a value for a given key. If the key already exists, its value is updated, and it is marked as recently used. If the key does not exist, it is inserted. If the cache is full, the least recently used item should be evicted before inserting the new item.
 *
 * Both `get` and `put` operations should be O(1) time complexity.
 *
 * @example
 * const cache = new LRUCache(2);
 * cache.put(1, 1);
 * cache.put(2, 2);
 * cache.get(1);       // returns 1, makes key 1 the most recently used
 * cache.put(3, 3);    // evicts key 2
 * cache.get(2);       // returns -1 (not found)
 * cache.put(4, 4);    // evicts key 1
 * cache.get(1);       // returns -1 (not found)
 * cache.get(3);       // returns 3
 * cache.get(4);       // returns 4
 */
export class LRUCache {
  // Your code here
}
