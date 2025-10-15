const fs = require('fs');
const path = require('path');

const CACHE_FILE = path.join(__dirname, '../data/features-cache.json');

class FeatureCache {
  saveFeatures(productsWithFeatures) {
    try {
      fs.writeFileSync(CACHE_FILE, JSON.stringify(productsWithFeatures, null, 2));
      console.log('Features cached to disk');
    } catch (error) {
      console.error('Error saving features cache:', error);
    }
  }

  loadFeatures() {
    try {
      if (fs.existsSync(CACHE_FILE)) {
        const data = fs.readFileSync(CACHE_FILE, 'utf8');
        console.log('Loaded features from cache');
        return JSON.parse(data);
      }
    } catch (error) {
      console.error('Error loading features cache:', error);
    }
    return null;
  }
}

module.exports = new FeatureCache();