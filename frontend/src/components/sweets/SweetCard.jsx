import { useState } from 'react';
import Button from '../common/Button.jsx';

const SweetCard = ({ sweet, onPurchase, isAdmin = false }) => {
  const handlePurchase = () => {
    const quantity = prompt('Enter quantity to purchase:', '1');
    if (quantity && !isNaN(quantity) && parseInt(quantity) > 0) {
      onPurchase(sweet._id, parseInt(quantity));
    }
  };

  // Get category-based gradient colors
  const getCategoryGradient = (category) => {
    const gradients = {
      chocolate: 'linear-gradient(135deg, #8B4513 0%, #654321 100%)',
      candy: 'linear-gradient(135deg, #FF69B4 0%, #FF1493 100%)',
      cake: 'linear-gradient(135deg, #DC143C 0%, #8B0000 100%)',
      cookie: 'linear-gradient(135deg, #D2691E 0%, #8B4513 100%)',
      'ice-cream': 'linear-gradient(135deg, #FFF8DC 0%, #FFE4B5 100%)',
      other: 'linear-gradient(135deg, #9370DB 0%, #8A2BE2 100%)',
    };
    return gradients[category] || gradients.other;
  };

  // Create a data URI for a colored placeholder
  const createPlaceholderImage = (name, category) => {
    const gradient = getCategoryGradient(category);
    // Use a simple SVG as data URI
    const svg = `
      <svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#8B4513;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#654321;stop-opacity:1" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#grad)"/>
        <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="24" fill="white" text-anchor="middle" dominant-baseline="middle">${name}</text>
      </svg>
    `.trim();
    return `data:image/svg+xml;base64,${btoa(svg)}`;
  };

  const defaultImage = createPlaceholderImage(sweet.name, sweet.category);
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);
  const imageUrl = sweet.image && !imageError ? sweet.image : defaultImage;

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col">
      {/* Image Section */}
      <div 
        className="w-full h-48 overflow-hidden relative flex items-center justify-center"
        style={{
          background: sweet.image && !imageError ? 'transparent' : getCategoryGradient(sweet.category),
        }}
      >
        {sweet.image && !imageError ? (
          <>
            {imageLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-200 bg-opacity-50 z-10">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              </div>
            )}
            <img
              src={sweet.image}
              alt={sweet.name}
              className={`w-full h-full object-cover hover:scale-105 transition-transform duration-300 ${imageLoading ? 'opacity-0' : 'opacity-100'}`}
              onError={() => {
                if (!imageError) {
                  setImageError(true);
                  setImageLoading(false);
                }
              }}
              onLoad={() => {
                setImageError(false);
                setImageLoading(false);
              }}
              loading="lazy"
            />
          </>
        ) : (
          <div className="text-white text-center p-4">
            <div className="text-2xl font-bold mb-2">{sweet.name}</div>
            <div className="text-sm opacity-90 capitalize">{sweet.category}</div>
          </div>
        )}
      </div>
      
      {/* Content Section */}
      <div className="p-6 flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-semibold text-gray-800">{sweet.name}</h3>
          <span className="px-2 py-1 text-xs font-semibold rounded-full bg-purple-100 text-purple-800 whitespace-nowrap ml-2">
            {sweet.category}
          </span>
        </div>
        
        {sweet.description && (
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">{sweet.description}</p>
        )}

        <div className="flex justify-between items-center mb-4 mt-auto">
          <span className="text-2xl font-bold text-blue-600">${sweet.price.toFixed(2)}</span>
          <span className={`text-sm font-medium ${sweet.quantity > 0 ? 'text-green-600' : 'text-red-600'}`}>
            Stock: {sweet.quantity}
          </span>
        </div>

        <Button
          onClick={handlePurchase}
          disabled={sweet.quantity === 0}
          variant={sweet.quantity > 0 ? 'primary' : 'secondary'}
          className="w-full"
        >
          {sweet.quantity > 0 ? 'Purchase' : 'Out of Stock'}
        </Button>
      </div>
    </div>
  );
};

export default SweetCard;

