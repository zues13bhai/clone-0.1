import React from 'react';
import { Link } from 'react-router-dom';

const CategoryProduct = ({ product }) => {
    const {
        id,
        name,
        price,
        original_price,
        rating,
        brand,
        image,
        discount,
        category
    } = product;

    // Extract first image URL if multiple images
    const imageUrl = image ? image.split('\n')[0] : '/images/placeholder.jpg';
    
    // Format price display
    const formatPrice = (price) => {
        if (!price) return '';
        return `₹${price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
    };

    return (
        <Link to={`/product/${id}`} className="block">
            <div className="group border border-gray-100 rounded-lg p-4 hover:shadow-lg transition-all duration-300 hover:border-primary-blue bg-white h-80 flex flex-col">
                {/* Product Image */}
                <div className="relative mb-3 flex-shrink-0">
                    <div className="h-32 w-full flex items-center justify-center overflow-hidden rounded">
                        <img
                            draggable="false"
                            className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-300"
                            src={imageUrl}
                            alt={name}
                            onError={(e) => {
                                e.target.src = '/images/placeholder.jpg';
                            }}
                        />
                    </div>
                    {discount && (
                        <span className="absolute top-2 left-2 bg-green-500 text-white text-xs px-2 py-1 rounded">
                            {discount}% off
                        </span>
                    )}
                </div>

                {/* Product Info */}
                <div className="flex flex-col flex-grow">
                    {/* Brand */}
                    {brand && (
                        <p className="text-xs text-gray-500 mb-1 uppercase">{brand}</p>
                    )}

                    {/* Product Name */}
                    <h3 className="text-sm font-medium text-gray-800 mb-2 group-hover:text-primary-blue transition-colors flex-grow overflow-hidden"
                        style={{
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical'
                        }}>
                        {name}
                    </h3>

                    {/* Rating */}
                    {rating && (
                        <div className="flex items-center mb-2">
                            <div className="flex items-center bg-green-500 text-white text-xs px-1.5 py-0.5 rounded">
                                <span>{rating}</span>
                                <svg className="w-3 h-3 ml-1" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                            </div>
                        </div>
                    )}

                    {/* Price */}
                    <div className="mt-auto">
                        <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-lg font-semibold text-gray-900">
                                {formatPrice(price)}
                            </span>
                            {original_price && original_price !== price && (
                                <span className="text-sm text-gray-500 line-through">
                                    {formatPrice(original_price)}
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default CategoryProduct;