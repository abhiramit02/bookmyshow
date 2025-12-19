const CACHE_PREFIX = 'bms_cache_';
const DEFAULT_TTL = 5 * 60 * 1000; // 5 minutes in milliseconds

class CacheManager {
  static get(key) {
    const itemStr = localStorage.getItem(`${CACHE_PREFIX}${key}`);
    if (!itemStr) return null;

    try {
      const item = JSON.parse(itemStr);
      const now = new Date();
      
      // If the item has expired, remove it and return null
      if (item.expiry && item.expiry < now.getTime()) {
        this.delete(key);
        return null;
      }
      
      return item.value;
    } catch (e) {
      console.error('Error parsing cache item:', e);
      return null;
    }
  }

  static set(key, value, ttl = DEFAULT_TTL) {
    try {
      const now = new Date();
      const item = {
        value: value,
        expiry: ttl ? now.getTime() + ttl : null,
      };
      localStorage.setItem(`${CACHE_PREFIX}${key}`, JSON.stringify(item));
      return true;
    } catch (e) {
      console.error('Error setting cache item:', e);
      return false;
    }
  }

  static delete(key) {
    localStorage.removeItem(`${CACHE_PREFIX}${key}`);
  }

  static clear() {
    Object.keys(localStorage).forEach(key => {
      if (key.startsWith(CACHE_PREFIX)) {
        localStorage.removeItem(key);
      }
    });
  }
}

export default CacheManager;
