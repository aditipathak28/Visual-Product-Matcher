Project Overview
The Visual Product Matcher is a responsive, single-page web application (SPA) designed for visual search in e-commerce. It allows users to upload an image or input a URL to find visually similar products from a simulated database of over 50 items. The app includes core features like real-time results display, advanced filtering by similarity score and category, robust UX with loading states, and essential error handling. It's built on a modular architecture, ready for seamless integration with a live Machine Learning (ML) service.


Technical Stack
Frontend: React (Functional Components, Hooks)
Provides a modular, component-based structure for clean, production-quality code.

Styling: Tailwind CSS
Utility-first framework ensuring rapid development of a modern, fully mobile-responsive design.

State Management: React's useState
Simple and effective state management for shared data (results, loading status).

ML/AI Component: Simulated ML Module
Abstraction layer for future integration with a real visual search API.

Architecture: Simulated ML Search
To maintain a self-contained and runnable environment, the core visual search is currently simulated. Instead of communicating with an external ML endpoint (like a CLIP or Siamese Network service) to perform a vector similarity search, the application uses a mock function.

This function randomly assigns high similarity scores to pre-grouped products from the static database. This approach ensures that the frontend UI, all loading states, and the result filtering logic are fully functional and built correctly, allowing for a seamless transition to a live ML API call once the dedicated backend service is fully deployed.

Project Structure
The project utilizes a monorepo-style structure, housing both the React frontend and the Node.js/Express backend in separate folders.

visual-product-matcher/
├── backend/
│   ├── config/             # Backend configurations
│   ├── data/               # Simulated product database (products.json)
│   ├── models/             # Database models
│   ├── node_modules/
│   ├── routes/             # API routes (e.g., /api/search)
│   ├── services/           # Business logic and ML integration layer
│   ├── test-images/
│   ├── uploads/            # Temporary file storage
│   ├── downloadImages.js
│   ├── package.json
│   └── server.js           # Main backend server entry point
├── node_modules/
├── public/                 # Static assets for the React build
├── src/
│   ├── components/         # React functional components
│   ├── .babelrc
│   ├── App.js              # Main application component
│   ├── index.js            # React entry point
│   ├── index.css
│   └── reportWebvitals.js
├── .env                    # Environment variables
├── .gitignore
├── package.json            # Project dependencies
├── postcss.config.js
└── tailwind.config.js      # Tailwind CSS configuration

⚙️ Setup and Installation
Prerequisites: Ensure Node.js (v18+) is installed.

Clone: Clone the repository and navigate to the root directory.

Install: Run npm install in the root and in the /backend directory to install dependencies for both the frontend and backend.

Run: Start the application using your project's defined run command (typically npm start for the frontend and npm run dev for the backend).