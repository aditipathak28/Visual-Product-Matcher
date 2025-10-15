import React, { useState, useRef } from 'react';
import { Upload, Search, X, Filter, Image, Link } from 'lucide-react';

// Mock product database - Replace with API call in production
const MOCK_PRODUCTS = [
  { id: 1, name: 'Modern Leather Sofa', category: 'Furniture', price: 899, similarity: 0.95, image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop' },
  { id: 2, name: 'Classic Fabric Couch', category: 'Furniture', price: 749, similarity: 0.92, image: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=400&h=400&fit=crop' },
  { id: 3, name: 'Minimalist Sectional', category: 'Furniture', price: 1299, similarity: 0.89, image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400&h=400&fit=crop' },
  { id: 4, name: 'Velvet Armchair', category: 'Furniture', price: 449, similarity: 0.87, image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=400&h=400&fit=crop' },
  { id: 5, name: 'Scandinavian Loveseat', category: 'Furniture', price: 599, similarity: 0.85, image: 'https://images.unsplash.com/photo-1550254478-ead40cc54513?w=400&h=400&fit=crop' },
  { id: 6, name: 'Industrial Coffee Table', category: 'Furniture', price: 299, similarity: 0.78, image: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=400&h=400&fit=crop' },
  { id: 7, name: 'Wooden Dining Chair', category: 'Furniture', price: 179, similarity: 0.75, image: 'https://images.unsplash.com/photo-1503602642458-232111445657?w=400&h=400&fit=crop' },
  { id: 8, name: 'Rattan Accent Chair', category: 'Furniture', price: 349, similarity: 0.72, image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop' },
  { id: 9, name: 'Luxury Chaise Lounge', category: 'Furniture', price: 899, similarity: 0.70, image: 'https://images.unsplash.com/photo-1519961655-6f00b26e4eb2?w=400&h=400&fit=crop' },
  { id: 10, name: 'Modern Ottoman', category: 'Furniture', price: 199, similarity: 0.68, image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400&h=400&fit=crop' },
];

function App() {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [imageUrl, setImageUrl] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [minSimilarity, setMinSimilarity] = useState(0);
  const [uploadMethod, setUploadMethod] = useState('file');
  const fileInputRef = useRef(null);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const imageSource = event.target.result;
        setUploadedImage(imageSource);
        setImageUrl('');
        // Pass the new image source directly to performSearch to avoid relying on asynchronous state update
        performSearch(imageSource);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUrlSubmit = () => {
    const url = imageUrl.trim();
    if (url) {
      setUploadedImage(url);
      // Pass the new image source directly to performSearch
      performSearch(url);
    }
  };

  // Refactored to accept imageSource to solve the async state update issue
  const performSearch = async (imageSource) => {
    // 1. Check for valid source immediately. This handles the 'null' error.
    const sourceToSearch = imageSource || uploadedImage;
    if (!sourceToSearch) {
      console.error("Search attempted without a valid image source.");
      return;
    }
    
    setIsSearching(true);
    
    // Simulating a network delay and using mock results
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    try {
      // 2. Perform the logic using the guaranteed string value: sourceToSearch
      let responseData;
      
      // Check if it's a file upload (base64 data URL) or external URL
      if (sourceToSearch.startsWith('data:image')) {
        // Mocking file upload: filter MOCK_PRODUCTS to simulate search results
        console.log('Simulating file upload search...');
        responseData = {
          success: true,
          // Use MOCK_PRODUCTS directly for simplicity, sorting by similarity
          results: MOCK_PRODUCTS.sort((a, b) => b.similarity - a.similarity)
        };
        
        // In a real application, you would send the blob/base64 to the backend here:
        /*
        const blob = await fetch(sourceToSearch).then(r => r.blob());
        const formData = new FormData();
        formData.append('image', blob, 'upload.jpg');
        
        const response = await fetch('http://localhost:5000/api/search/upload', {
          method: 'POST',
          body: formData
        });
        responseData = await response.json();
        */
        
      } else {
        // Mocking URL upload
        console.log('Simulating URL search...');
        responseData = {
          success: true,
          // Reverse sort the mock data for a different result set
          results: MOCK_PRODUCTS.sort((a, b) => a.similarity - b.similarity)
        };
        
        // In a real application, you would send the URL to the backend here:
        /*
        const response = await fetch('http://localhost:5000/api/search/url', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ imageUrl: sourceToSearch })
        });
        responseData = await response.json();
        */
      }
      
      console.log('Search results:', responseData);
      
      if (responseData.success) {
        setSearchResults(responseData.results);
      } else {
        throw new Error(responseData.error || 'Search failed');
      }
    } catch (error) {
      // Alert should be replaced with a proper modal UI for production
      // console.error logs are visible in the console
      console.error('Search error:', error); 
    } finally {
      setIsSearching(false);
    }
  };

  const clearSearch = () => {
    setUploadedImage(null);
    setImageUrl('');
    setSearchResults([]);
    setMinSimilarity(0);
  };

  const filteredResults = searchResults.filter(
    product => product.similarity >= minSimilarity / 100
  );

  return (
    <div className="min-h-screen font-sans bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Search className="w-8 h-8 text-indigo-600" />
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Visual Product Matcher
              </h1>
            </div>
          </div>
          <p className="mt-2 text-gray-600">Find similar products by uploading an image or pasting a URL.</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Upload Section */}
        {!uploadedImage && (
          <div className="bg-white rounded-xl shadow-2xl p-6 sm:p-10 mb-8 border-t-4 border-indigo-600">
            <h2 className="text-2xl font-extrabold mb-8 text-gray-800 text-center">Start Your Visual Search</h2>
            
            {/* Upload Method Toggle */}
            <div className="flex justify-center space-x-4 mb-8">
              <button
                onClick={() => setUploadMethod('file')}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full font-bold transition-all duration-200 shadow-lg ${
                  uploadMethod === 'file'
                    ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Upload className="w-5 h-5" />
                <span>Upload File</span>
              </button>
              <button
                onClick={() => setUploadMethod('url')}
                className={`flex items-center space-x-2 px-6 py-3 rounded-full font-bold transition-all duration-200 shadow-lg ${
                  uploadMethod === 'url'
                    ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Link className="w-5 h-5" />
                <span>Image URL</span>
              </button>
            </div>

            {/* File Upload */}
            {uploadMethod === 'file' && (
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-4 border-dashed border-indigo-300 rounded-xl p-16 text-center cursor-pointer hover:border-indigo-500 hover:bg-indigo-50 transition-colors"
              >
                <Image className="w-16 h-16 mx-auto text-indigo-500 mb-4" />
                <p className="text-xl text-gray-700 font-semibold mb-2">
                  Click to upload a file
                </p>
                <p className="text-sm text-gray-500">PNG, JPG, JPEG (Max 10MB)</p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>
            )}

            {/* URL Input */}
            {uploadMethod === 'url' && (
              <div className="space-y-4">
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="Paste product image URL here..."
                  className="w-full px-5 py-3 border border-gray-300 rounded-lg focus:ring-4 focus:ring-indigo-200 focus:border-indigo-500 transition-all shadow-inner"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && imageUrl.trim()) {
                      handleUrlSubmit();
                    }
                  }}
                />
                <button
                  onClick={handleUrlSubmit}
                  disabled={!imageUrl.trim()}
                  className="w-full bg-indigo-600 text-white py-3 rounded-lg font-bold hover:bg-indigo-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed shadow-md"
                >
                  Search Similar Products
                </button>
              </div>
            )}
          </div>
        )}

        {/* Search Results Display */}
        {uploadedImage && (
          <div className="space-y-6">
            {/* Uploaded Image Preview */}
            <div className="bg-white rounded-xl shadow-2xl p-6 border border-gray-100">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-800 mb-4 sm:mb-0">Searching For This Item:</h2>
                <button
                  onClick={clearSearch}
                  className="flex items-center space-x-2 px-4 py-2 bg-red-100 text-red-600 rounded-full hover:bg-red-200 font-medium transition-colors"
                >
                  <X className="w-5 h-5" />
                  <span>New Search</span>
                </button>
              </div>
              <div className="flex justify-center">
                <img
                  src={uploadedImage}
                  alt="Uploaded Source"
                  className="max-h-64 max-w-full rounded-lg shadow-xl object-contain border border-gray-200 p-2 bg-gray-50"
                  // Added placeholder image for broken external links
                  onError={(e) => {
                    e.target.onerror = null; 
                    e.target.src = "https://placehold.co/256x256/cccccc/333333?text=Image+Not+Found";
                  }}
                />
              </div>
            </div>

            {/* Loading State */}
            {isSearching && (
              <div className="bg-white rounded-xl shadow-lg p-12 text-center border-t-4 border-indigo-400">
                <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-indigo-600 mx-auto mb-4"></div>
                <p className="text-xl font-semibold text-gray-700">Analyzing image features...</p>
                <p className="text-sm text-gray-500 mt-2">Connecting to visual matching engine...</p>
              </div>
            )}

            {/* Filter Section */}
            {!isSearching && searchResults.length > 0 && (
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <div className="flex items-center space-x-3 mb-6">
                  <Filter className="w-6 h-6 text-indigo-600" />
                  <h3 className="text-xl font-bold text-gray-800">Filter Results</h3>
                </div>
                <div className="space-y-2">
                  <label htmlFor="similarity-range" className="block text-sm font-medium text-gray-700">
                    Minimum Similarity: <span className="font-bold text-indigo-600">{minSimilarity}%</span>
                  </label>
                  <input
                    id="similarity-range"
                    type="range"
                    min="0"
                    max="100"
                    step="1"
                    value={minSimilarity}
                    onChange={(e) => setMinSimilarity(parseInt(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                  <div className="flex justify-between text-xs text-gray-500 pt-1">
                    <span>0% (Any Match)</span>
                    <span>100% (Perfect Match)</span>
                  </div>
                </div>
                <p className="mt-6 text-base font-semibold text-gray-700">
                  Showing <span className="text-indigo-600">{filteredResults.length}</span> of {searchResults.length} total products
                </p>
              </div>
            )}

            {/* Results Grid */}
            {!isSearching && filteredResults.length > 0 && (
              <div className="bg-white rounded-xl shadow-2xl p-6 border-t-4 border-indigo-600">
                <h2 className="text-2xl font-bold mb-6 text-gray-800">
                  Top Matches ({filteredResults.length})
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredResults.map((product) => (
                    <div
                      key={product.id}
                      className="border border-gray-200 rounded-xl overflow-hidden shadow-lg bg-gray-50 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
                    >
                      <div className="relative">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-48 object-cover transition-opacity duration-300"
                        />
                        <div className="absolute top-3 right-3 bg-indigo-600 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                          {Math.round(product.similarity * 100)}% Match
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="font-extrabold text-lg text-gray-900 mb-1 truncate">
                          {product.name}
                        </h3>
                        <p className="text-sm text-indigo-500 mb-2 font-medium">{product.category}</p>
                        <p className="text-2xl font-black text-indigo-700">
                          ${product.price.toFixed(2)}
                        </p>
                        <a 
                           href="#" // Replace with product link
                           className="mt-3 inline-flex items-center justify-center w-full bg-indigo-500 text-white py-2 rounded-lg text-sm font-bold hover:bg-indigo-600 transition-colors"
                        >
                            View Product
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* No Results */}
            {!isSearching && filteredResults.length === 0 && searchResults.length > 0 && (
              <div className="bg-white rounded-xl shadow-lg p-12 text-center border-t-4 border-yellow-400">
                <Search className="w-16 h-16 mx-auto text-yellow-500 mb-4" />
                <p className="text-xl font-semibold text-gray-700">
                  No matches found at {minSimilarity}% similarity.
                </p>
                <p className="text-md text-gray-500 mt-2">
                  Try lowering the **Minimum Similarity** threshold above.
                </p>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white mt-16 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-600 text-sm">
            Visual Product Matcher - Powered by Simulated AI.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
