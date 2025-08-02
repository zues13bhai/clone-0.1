import { useState, useEffect } from 'react';

const useCategoryData = () => {
    const [categoryData, setCategoryData] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchCategoryData = async () => {
            try {
                setLoading(true);
                const response = await fetch('/data/organized_category_data.json');
                
                if (!response.ok) {
                    throw new Error('Failed to fetch category data');
                }
                
                const data = await response.json();
                setCategoryData(data.categories || {});
                setError(null);
            } catch (err) {
                console.error('Error fetching category data:', err);
                setError(err.message);
                setCategoryData({});
            } finally {
                setLoading(false);
            }
        };

        fetchCategoryData();
    }, []);

    return { categoryData, loading, error };
};

export default useCategoryData;