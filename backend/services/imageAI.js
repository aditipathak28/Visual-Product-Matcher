const tf = require('@tensorflow/tfjs');
const mobilenet = require('@tensorflow-models/mobilenet');
const sharp = require('sharp');
const fs = require('fs');
const https = require('https');
const http = require('http');

class ImageAIService {
  constructor() {
    this.model = null;
  }

  // Load MobileNet model
  async loadModel() {
    if (!this.model) {
      console.log('Loading MobileNet model...');
      this.model = await mobilenet.load();
      console.log('MobileNet model loaded successfully!');
    }
    return this.model;
  }

  // Download image from URL
  async downloadImage(url) {
    return new Promise((resolve, reject) => {
      const protocol = url.startsWith('https') ? https : http;
      protocol.get(url, (response) => {
        const chunks = [];
        response.on('data', (chunk) => chunks.push(chunk));
        response.on('end', () => resolve(Buffer.concat(chunks)));
        response.on('error', reject);
      }).on('error', reject);
    });
  }

  // Preprocess image to tensor
  // async imageToTensor(imagePath) {
  //   try {
  //     let imageBuffer;

  //     // Check if it's a URL or file path
  //     if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
  //       imageBuffer = await this.downloadImage(imagePath);
  //     } else {
  //       imageBuffer = fs.readFileSync(imagePath);
  //     }

  //     // Resize and normalize image
  //     const processedImage = await sharp(imageBuffer)
  //       .resize(224, 224)
  //       .raw()
  //       .toBuffer();

  //     // Convert to tensor
  //     const tensor = tf.tensor3d(processedImage, [224, 224, 3]);
  //     const normalized = tensor.div(255.0);
  //     const batched = normalized.expandDims(0);

  //     return batched;
  //   } catch (error) {
  //     console.error('Error processing image:', error);
  //     throw error;
  //   }
  // }


  // async imageToTensor(imageInput) {
  // try {
  //   let imageBuffer;
    
  //   // Check if input is a URL
  //   if (typeof imageInput === 'string' && (imageInput.startsWith('http://') || imageInput.startsWith('https://'))) {
  //     const axios = require('axios');
  //     const response = await axios.get(imageInput, { 
  //       responseType: 'arraybuffer',
  //       timeout: 10000
  //     });
  //     imageBuffer = Buffer.from(response.data);
  //   } else if (Buffer.isBuffer(imageInput)) {
  //     imageBuffer = imageInput;
  //   } else {
  //     throw new Error('Invalid image input');
  //   }

  //   // Process image with Sharp
  //   const processedImage = await sharp(imageBuffer)
  //     .resize(224, 224)
  //     .removeAlpha()
  //     .raw()
  //     .toBuffer();

  //   // Convert to tensor
  //   const tensor = tf.tensor3d(processedImage, [224, 224, 3]);
  //   const normalized = tensor.toFloat().div(tf.scalar(255));
    
  //   return normalized;
  // } catch (error) {
  //   console.error('Error processing image:', error);
  //   throw error;
  // }


  async imageToTensor(imageInput) {
  try {
    let imageBuffer;
    
    // Check if input is a URL
    if (typeof imageInput === 'string' && (imageInput.startsWith('http://') || imageInput.startsWith('https://'))) {
      const axios = require('axios');
      console.log('Fetching image from URL:', imageInput);
      const response = await axios.get(imageInput, { 
        responseType: 'arraybuffer',
        timeout: 10000,
        headers: {
          'User-Agent': 'Mozilla/5.0'
        }
      });
      imageBuffer = Buffer.from(response.data);
    } else if (Buffer.isBuffer(imageInput)) {
      imageBuffer = imageInput;
    } else if (imageInput.buffer) {
      // Handle file upload buffer
      imageBuffer = imageInput.buffer;
    } else {
      throw new Error('Invalid image input');
    }

    // Process image with Sharp
    const processedImage = await sharp(imageBuffer)
      .resize(224, 224)
      .removeAlpha()
      .toFormat('raw')
      .toBuffer();

    // Convert to tensor (processedImage is now raw RGB data)
    const uint8Array = new Uint8Array(processedImage);
    const float32Array = new Float32Array(uint8Array.length);
    
    for (let i = 0; i < uint8Array.length; i++) {
      float32Array[i] = uint8Array[i] / 255.0;
    }

    const tensor = tf.tensor3d(float32Array, [224, 224, 3]);
    
    return tensor;
  } catch (error) {
    console.error('Error processing image:', error.message);
    throw error;
  }
}


  // Extract features from image
  async extractFeatures(imagePath) {
    try {
      await this.loadModel();
      const tensor = await this.imageToTensor(imagePath);
      
      // Get embeddings (feature vector)
      const embeddings = this.model.infer(tensor, true);
      const features = await embeddings.data();
      
      // Clean up tensors
      tensor.dispose();
      embeddings.dispose();
      
      return Array.from(features);
    } catch (error) {
      console.error('Error extracting features:', error);
      throw error;
    }
  }

  // Calculate cosine similarity between two feature vectors
  cosineSimilarity(vecA, vecB) {
    if (vecA.length !== vecB.length) {
      throw new Error('Vectors must have same length');
    }

    let dotProduct = 0;
    let normA = 0;
    let normB = 0;

    for (let i = 0; i < vecA.length; i++) {
      dotProduct += vecA[i] * vecB[i];
      normA += vecA[i] * vecA[i];
      normB += vecB[i] * vecB[i];
    }

    normA = Math.sqrt(normA);
    normB = Math.sqrt(normB);

    if (normA === 0 || normB === 0) {
      return 0;
    }

    return dotProduct / (normA * normB);
  }

  // Calculate similarity between two images
  async calculateSimilarity(imagePath1, imagePath2) {
    try {
      const [features1, features2] = await Promise.all([
        this.extractFeatures(imagePath1),
        this.extractFeatures(imagePath2)
      ]);

      const similarity = this.cosineSimilarity(features1, features2);
      
      // Normalize to 0-1 range (cosine similarity is -1 to 1)
      return (similarity + 1) / 2;
    } catch (error) {
      console.error('Error calculating similarity:', error);
      return 0;
    }
  }

  // Precompute features for all products (optimization)
  async precomputeProductFeatures(products) {
    console.log('Precomputing product features...');
    const productsWithFeatures = [];

    for (const product of products) {
      try {
        const features = await this.extractFeatures(product.image);
        productsWithFeatures.push({
          ...product,
          features: features
        });
        console.log(`Computed features for: ${product.name}`);
      } catch (error) {
        console.error(`Error computing features for ${product.name}:`, error);
        productsWithFeatures.push({
          ...product,
          features: null
        });
      }
    }

    console.log('Product features precomputed!');
    return productsWithFeatures;
  }

  // Find similar products (optimized with precomputed features)
  async findSimilarProducts(uploadedImagePath, productsWithFeatures) {
    try {
      const uploadedFeatures = await this.extractFeatures(uploadedImagePath);
      
      const results = productsWithFeatures.map(product => {
        if (!product.features) {
          return { ...product, similarity: 0 };
        }

        const similarity = this.cosineSimilarity(uploadedFeatures, product.features);
        // Normalize to 0-1 range
        const normalizedSimilarity = (similarity + 1) / 2;

        return {
          id: product.id,
          name: product.name,
          category: product.category,
          price: product.price,
          image: product.image,
          description: product.description,
          similarity: normalizedSimilarity
        };
      });

      // Sort by similarity (highest first)
      results.sort((a, b) => b.similarity - a.similarity);

      return results;
    } catch (error) {
      console.error('Error finding similar products:', error);
      throw error;
    }
  }
}

module.exports = new ImageAIService();