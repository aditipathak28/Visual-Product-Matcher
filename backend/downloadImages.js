const https = require('https');
const fs = require('fs');
const path = require('path');

// Create test-images directory
const imageDir = path.join(__dirname, 'test-images');
if (!fs.existsSync(imageDir)) {
  fs.mkdirSync(imageDir);
}

// 50+ Sample images to download
const images = [
  { name: 'sofa-1.jpg', url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=600&fit=crop' },
  { name: 'couch-1.jpg', url: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=600&h=600&fit=crop' },
  { name: 'sectional-1.jpg', url: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=600&h=600&fit=crop' },
  { name: 'armchair-1.jpg', url: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&h=600&fit=crop' },
  { name: 'loveseat-1.jpg', url: 'https://images.unsplash.com/photo-1550254478-ead40cc54513?w=600&h=600&fit=crop' },
  { name: 'coffee-table-1.jpg', url: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=600&h=600&fit=crop' },
  { name: 'dining-chair-1.jpg', url: 'https://images.unsplash.com/photo-1503602642458-232111445657?w=600&h=600&fit=crop' },
  { name: 'rattan-chair-1.jpg', url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=600&fit=crop' },
  { name: 'chaise-lounge-1.jpg', url: 'https://images.unsplash.com/photo-1519961655-6f00b26e4eb2?w=600&h=600&fit=crop' },
  { name: 'ottoman-1.jpg', url: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&h=600&fit=crop' },
  { name: 'sofa-bed-1.jpg', url: 'https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?w=600&h=600&fit=crop' },
  { name: 'side-table-1.jpg', url: 'https://images.unsplash.com/photo-1611269154421-4e27233ac5c7?w=600&h=600&fit=crop' },
  { name: 'dining-table-1.jpg', url: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600&h=600&fit=crop' },
  { name: 'bookshelf-1.jpg', url: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=600&h=600&fit=crop' },
  { name: 'tv-stand-1.jpg', url: 'https://images.unsplash.com/photo-1581428982868-e410dd047a90?w=600&h=600&fit=crop' },
  { name: 'desk-1.jpg', url: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600&h=600&fit=crop' },
  { name: 'office-chair-1.jpg', url: 'https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=600&h=600&fit=crop' },
  { name: 'bar-stool-1.jpg', url: 'https://images.unsplash.com/photo-1551298370-9d3d53740c72?w=600&h=600&fit=crop' },
  { name: 'console-table-1.jpg', url: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600&h=600&fit=crop' },
  { name: 'bed-frame-1.jpg', url: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&h=600&fit=crop' },
  { name: 'nightstand-1.jpg', url: 'https://images.unsplash.com/photo-1616627988886-e060a1717b3d?w=600&h=600&fit=crop' },
  { name: 'dresser-1.jpg', url: 'https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=600&h=600&fit=crop' },
  { name: 'kids-desk-1.jpg', url: 'https://images.unsplash.com/photo-1595526051245-4506e0005bd0?w=600&h=600&fit=crop' },
  { name: 'gaming-chair-1.jpg', url: 'https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=600&h=600&fit=crop' },
  { name: 'patio-set-1.jpg', url: 'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=600&h=600&fit=crop' },
  { name: 'garden-bench-1.jpg', url: 'https://images.unsplash.com/photo-1617104678098-de229db51175?w=600&h=600&fit=crop' },
  { name: 'shoe-cabinet-1.jpg', url: 'https://images.unsplash.com/photo-1595428773977-bb45e9e6a069?w=600&h=600&fit=crop' },
  { name: 'wardrobe-1.jpg', url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop' },
  { name: 'bean-bag-1.jpg', url: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=600&h=600&fit=crop' },
  { name: 'rocking-chair-1.jpg', url: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=600&h=600&fit=crop' },
  { name: 'storage-bench-1.jpg', url: 'https://images.unsplash.com/photo-1567016526105-22da7c13161a?w=600&h=600&fit=crop' },
  { name: 'magazine-rack-1.jpg', url: 'https://images.unsplash.com/photo-1595526051245-4506e0005bd0?w=600&h=600&fit=crop' },
  { name: 'wine-cabinet-1.jpg', url: 'https://images.unsplash.com/photo-1565183997392-2f0f6e10e48d?w=600&h=600&fit=crop' },
  { name: 'kitchen-island-1.jpg', url: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=600&h=600&fit=crop' },
  { name: 'coat-rack-1.jpg', url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop' },
  { name: 'mirror-cabinet-1.jpg', url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&h=600&fit=crop' },
  { name: 'floating-shelf-1.jpg', url: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600&h=600&fit=crop' },
  { name: 'corner-desk-1.jpg', url: 'https://images.unsplash.com/photo-1593062096033-9a26b09da705?w=600&h=600&fit=crop' },
  { name: 'murphy-bed-1.jpg', url: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&h=600&fit=crop' },
  { name: 'meditation-chair-1.jpg', url: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&h=600&fit=crop' },
  { name: 'piano-bench-1.jpg', url: 'https://images.unsplash.com/photo-1551298370-9d3d53740c72?w=600&h=600&fit=crop' },
  { name: 'futon-1.jpg', url: 'https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?w=600&h=600&fit=crop' },
  { name: 'ladder-shelf-1.jpg', url: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?w=600&h=600&fit=crop' },
  { name: 'vanity-table-1.jpg', url: 'https://images.unsplash.com/photo-1616627988886-e060a1717b3d?w=600&h=600&fit=crop' },
  { name: 'pet-bed-1.jpg', url: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=600&h=600&fit=crop' },
  { name: 'folding-table-1.jpg', url: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=600&h=600&fit=crop' },
  { name: 'credenza-1.jpg', url: 'https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?w=600&h=600&fit=crop' },
  { name: 'accent-cabinet-1.jpg', url: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600&h=600&fit=crop' },
  { name: 'entryway-bench-1.jpg', url: 'https://images.unsplash.com/photo-1567016526105-22da7c13161a?w=600&h=600&fit=crop' },
  { name: 'barstool-back-1.jpg', url: 'https://images.unsplash.com/photo-1551298370-9d3d53740c72?w=600&h=600&fit=crop' },
  { name: 'leather-recliner-1.jpg', url: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&h=600&fit=crop' },
  { name: 'wingback-chair-1.jpg', url: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&h=600&fit=crop' }
];

// Download function
function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      if (response.statusCode === 200) {
        const fileStream = fs.createWriteStream(filepath);
        response.pipe(fileStream);
        fileStream.on('finish', () => {
          fileStream.close();
          console.log(`✓ Downloaded: ${path.basename(filepath)}`);
          resolve();
        });
      } else if (response.statusCode === 302 || response.statusCode === 301) {
        // Handle redirect
        downloadImage(response.headers.location, filepath)
          .then(resolve)
          .catch(reject);
      } else {
        reject(new Error(`Failed to download: ${response.statusCode}`));
      }
    }).on('error', (err) => {
      fs.unlink(filepath, () => {});
      reject(err);
    });
  });
}

// Download all images with delay to avoid rate limiting
async function downloadAllImages() {
  console.log(`Starting download of ${images.length} test images...\n`);
  
  let successCount = 0;
  let failCount = 0;
  
  for (let i = 0; i < images.length; i++) {
    const image = images[i];
    const filepath = path.join(imageDir, image.name);
    
    try {
      await downloadImage(image.url, filepath);
      successCount++;
      
      // Add small delay between downloads to avoid rate limiting
      if (i < images.length - 1) {
        await new Promise(resolve => setTimeout(resolve, 500));
      }
    } catch (error) {
      console.error(`✗ Error downloading ${image.name}:`, error.message);
      failCount++;
    }
  }
  
  console.log('\n==========================================');
  console.log(`✓ Download complete!`);
  console.log(`  Success: ${successCount} images`);
  console.log(`  Failed: ${failCount} images`);
  console.log(`  Images saved to: ${imageDir}`);
  console.log('==========================================\n');
}

downloadAllImages();