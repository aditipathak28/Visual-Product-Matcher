const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const imageAI = require('../services/imageAI');
const Product = require('../models/Product');
const Search = require('../models/Search');

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = 'uploads/';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir);
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const filetypes = /jpeg|jpg|png|gif/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'));
    }
  }
});

// Precompute features for all products in database
// const precomputeAllFeatures = async () => {
//   try {
//     const products = await Product.find({ features: null });
    
//     if (products.length === 0) {
//       console.log('All products already have features computed');
//       return;
//     }

//     console.log(`Computing features for ${products.length} products...`);

//     for (const product of products) {
//       try {
//         const features = await imageAI.extractFeatures(product.image);
//         product.features = features;
//         await product.save();
//         console.log(`Computed features for: ${product.name}`);
//       } catch (error) {
//         console.error(`Error computing features for ${product.name}:`, error);
//       }
//     }

//     console.log('All product features computed!');
//   } catch (error) {
//     console.error('Error in precomputing features:', error);
//   }
// };


// Precompute features for all products in database
const precomputeAllFeatures = async () => {
  try {
    const products = await Product.find({ features: null });
    
    if (products.length === 0) {
      console.log('All products already have features computed');
      return;
    }

    console.log(`Computing features for ${products.length} products...`);

    for (const product of products) {
      try {
        console.log(`Processing: ${product.name}...`);
        const features = await imageAI.extractFeatures(product.image);
        product.features = features;
        await product.save();
        console.log(`✓ Computed features for: ${product.name}`);
      } catch (error) {
        console.error(`✗ Error computing features for ${product.name}: ${error.message}`);
        // Mark as processed even if failed, to avoid retrying
        product.features = []; // Empty array to mark as processed
        await product.save();
      }
    }

    console.log('Feature computation complete!');
  } catch (error) {
    console.error('Error in precomputing features:', error);
  }
};

// Initialize on module load
precomputeAllFeatures();

// Search by uploaded file
router.post('/upload', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image uploaded' });
    }

    const uploadedImagePath = req.file.path;
    
    // Get all products from database
    const products = await Product.find({ features: { $ne: null } }).lean();

    // Find similar products using AI
    const uploadedFeatures = await imageAI.extractFeatures(uploadedImagePath);
    
    const results = products.map(product => {
      const similarity = imageAI.cosineSimilarity(uploadedFeatures, product.features);
      const normalizedSimilarity = (similarity + 1) / 2;

      return {
        id: product._id,
        name: product.name,
        category: product.category,
        price: product.price,
        image: product.image,
        description: product.description,
        similarity: normalizedSimilarity
      };
    });

    // Sort by similarity
    results.sort((a, b) => b.similarity - a.similarity);

    // Save search to database
    await Search.create({
      uploadedImage: `/uploads/${req.file.filename}`,
      searchType: 'upload',
      resultsCount: results.length,
      topResult: results.length > 0 ? {
        productId: results[0].id,
        similarity: results[0].similarity
      } : null
    });

    res.json({
      success: true,
      uploadedImage: `/uploads/${req.file.filename}`,
      results: results
    });

  } catch (error) {
    console.error('Error in upload search:', error);
    res.status(500).json({ error: 'Failed to process image', details: error.message });
  }
});

// Search by URL
router.post('/url', async (req, res) => {
  try {
    const { imageUrl } = req.body;

    if (!imageUrl) {
      return res.status(400).json({ error: 'No image URL provided' });
    }

    // Get all products from database
    const products = await Product.find({ features: { $ne: null } }).lean();

    // Find similar products using AI
    const uploadedFeatures = await imageAI.extractFeatures(imageUrl);
    
    const results = products.map(product => {
      const similarity = imageAI.cosineSimilarity(uploadedFeatures, product.features);
      const normalizedSimilarity = (similarity + 1) / 2;

      return {
        id: product._id,
        name: product.name,
        category: product.category,
        price: product.price,
        image: product.image,
        description: product.description,
        similarity: normalizedSimilarity
      };
    });

    // Sort by similarity
    results.sort((a, b) => b.similarity - a.similarity);

    // Save search to database
    await Search.create({
      uploadedImage: imageUrl,
      searchType: 'url',
      resultsCount: results.length,
      topResult: results.length > 0 ? {
        productId: results[0].id,
        similarity: results[0].similarity
      } : null
    });

    res.json({
      success: true,
      uploadedImage: imageUrl,
      results: results
    });

  } catch (error) {
    console.error('Error in URL search:', error);
    res.status(500).json({ error: 'Failed to process image URL', details: error.message });
  }
});

// Get all products
router.get('/products', async (req, res) => {
  try {
    const products = await Product.find().select('-features');
    res.json({ success: true, products });
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// Get search history (analytics)
router.get('/history', async (req, res) => {
  try {
    const searches = await Search.find()
      .sort({ createdAt: -1 })
      .limit(50)
      .populate('topResult.productId', 'name category');
    
    res.json({ success: true, searches });
  } catch (error) {
    console.error('Error fetching search history:', error);
    res.status(500).json({ error: 'Failed to fetch search history' });
  }
});

module.exports = router;