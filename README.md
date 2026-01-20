# World Tourism Website

A beautiful React-based tourism website showcasing the world's most iconic tourist destinations.

## Features

- **Home Page**: Landing page with hero section and feature highlights
- **Tourist Spots Page**: Gallery of 6 famous tourist destinations with photos and descriptions
- **History Page**: Detailed historical background of each tourist spot
- **Statistics Page**: Visual representation of annual visitor statistics (2019-2023)

## Tourist Spots Included

1. Eiffel Tower (Paris, France)
2. Great Wall of China (China)
3. Machu Picchu (Peru)
4. Taj Mahal (India)
5. Colosseum (Rome, Italy)
6. Statue of Liberty (New York, USA)

## Installation & Setup

1. Navigate to the project directory:
```bash
cd tourism-website
```

2. Install dependencies (if not already installed):
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and visit: `http://localhost:3000`

## Project Structure

```
tourism-website/
├── src/
│   ├── data/
│   │   └── touristSpots.js    # Sample tourist spots data
│   ├── pages/
│   │   ├── Home.js             # Home/Landing page
│   │   ├── TouristSpots.js     # Tourist spots gallery
│   │   ├── History.js          # Historical information
│   │   └── Statistics.js       # Visitor statistics
│   ├── App.js                  # Main app component with routing
│   ├── App.css                 # Styling
│   └── index.js                # Entry point
└── package.json
```

## Technologies Used

- React 18
- React Router DOM (for navigation)
- CSS3 (with gradients and animations)
- Unsplash images (for sample photos)

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner

## Notes

- Images are loaded from Unsplash with fallback placeholders
- All data is sample data for demonstration purposes
- Fully responsive design for mobile and desktop
