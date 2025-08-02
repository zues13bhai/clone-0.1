import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Slider from 'react-slick';
import CategoryProduct from './CategoryProduct';

const categorySettings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 6,
    initialSlide: 0,
    responsive: [
        {
            breakpoint: 1024,
            settings: {
                slidesToShow: 4,
                slidesToScroll: 4,
            }
        },
        {
            breakpoint: 600,
            settings: {
                slidesToShow: 2,
                slidesToScroll: 2,
            }
        },
        {
            breakpoint: 480,
            settings: {
                slidesToShow: 1,
                slidesToScroll: 1,
            }
        }
    ]
};

const CategorySection = ({ title, categoryName, products }) => {
    const displayProducts = products.slice(0, 12); // Show max 12 products

    if (!products || products.length === 0) {
        return null;
    }

    return (
        <section className="bg-white w-full shadow overflow-hidden mb-4">
            {/* Header */}
            <div className="flex px-6 py-4 justify-between items-center">
                <div className="title flex flex-col gap-0.5">
                    <h1 className="text-xl font-medium">{title}</h1>
                    <p className="text-sm text-gray-400">{products.length} items available</p>
                </div>
                <Link 
                    to={`/products?category=${categoryName}`} 
                    className="bg-primary-blue text-xs font-medium text-white px-5 py-2.5 rounded-sm shadow-lg uppercase hover:bg-blue-600 transition-colors"
                >
                    View All
                </Link>
            </div>
            <hr />
            
            {/* Products Slider */}
            <div className="p-4">
                <Slider {...categorySettings} className="category-slider">
                    {displayProducts.map((product, index) => (
                        <div key={product.id || index} className="px-2">
                            <CategoryProduct product={product} />
                        </div>
                    ))}
                </Slider>
            </div>
        </section>
    );
};

export default CategorySection;