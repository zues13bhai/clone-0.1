import { useEffect } from 'react';
import Categories from '../Layouts/Categories';
import Banner from './Banner/Banner';
import DealSlider from './DealSlider/DealSlider';
import ProductSlider from './ProductSlider/ProductSlider';
import CategorySection from './CategorySection/CategorySection';
import { useDispatch, useSelector } from 'react-redux';
import { clearErrors, getSliderProducts } from '../../actions/productAction';
import { useSnackbar } from 'notistack';
import MetaData from '../Layouts/MetaData';
import useCategoryData from '../../hooks/useCategoryData';

const Home = () => {

  const dispatch = useDispatch();
  const { enqueueSnackbar } = useSnackbar();

  const { error, loading } = useSelector((state) => state.products);
  const { categoryData, loading: categoryLoading, error: categoryError } = useCategoryData();

  useEffect(() => {
    if (error) {
      enqueueSnackbar(error, { variant: "error" });
      dispatch(clearErrors());
    }
    if (categoryError) {
      enqueueSnackbar(`Category data error: ${categoryError}`, { variant: "warning" });
    }
    dispatch(getSliderProducts());
  }, [dispatch, error, categoryError, enqueueSnackbar]);

  return (
    <>
      <MetaData title="Online Shopping Site for Mobiles, Electronics, Furniture, Grocery, Lifestyle, Books & More. Best Offers!" />
      <Categories />
      <main className="flex flex-col gap-3 px-2 mt-16 sm:mt-2">
        <Banner />
        <DealSlider title={"Discounts for You"} />
        
        {/* Category-based Product Sections */}
        {!categoryLoading && categoryData && (
          <>
            {categoryData.Mobiles && categoryData.Mobiles.length > 0 && (
              <CategorySection
                title="Mobiles"
                categoryName="Mobiles"
                products={categoryData.Mobiles}
              />
            )}
            
            {categoryData.Fashion && categoryData.Fashion.length > 0 && (
              <CategorySection
                title="Fashion"
                categoryName="Fashion"
                products={categoryData.Fashion}
              />
            )}
            
            {categoryData.Electronics && categoryData.Electronics.length > 0 && (
              <CategorySection
                title="Electronics"
                categoryName="Electronics"
                products={categoryData.Electronics}
              />
            )}
            
            {categoryData.Home && categoryData.Home.length > 0 && (
              <CategorySection
                title="Home & Kitchen"
                categoryName="Home"
                products={categoryData.Home}
              />
            )}
            
            {categoryData.Appliances && categoryData.Appliances.length > 0 && (
              <CategorySection
                title="Appliances"
                categoryName="Appliances"
                products={categoryData.Appliances}
              />
            )}
            
            {categoryData.Furniture && categoryData.Furniture.length > 0 && (
              <CategorySection
                title="Furniture"
                categoryName="Furniture"
                products={categoryData.Furniture}
              />
            )}
            
            {categoryData["Beauty,Toys & more"] && categoryData["Beauty,Toys & more"].length > 0 && (
              <CategorySection
                title="Beauty, Toys & More"
                categoryName="Beauty,Toys & more"
                products={categoryData["Beauty,Toys & more"]}
              />
            )}
            
            {categoryData.Travel && categoryData.Travel.length > 0 && (
              <CategorySection
                title="Travel"
                categoryName="Travel"
                products={categoryData.Travel}
              />
            )}
            
            {categoryData.Grocery && categoryData.Grocery.length > 0 && (
              <CategorySection
                title="Grocery"
                categoryName="Grocery"
                products={categoryData.Grocery}
              />
            )}
          </>
        )}

        {!loading && <ProductSlider title={"Suggested for You"} tagline={"Based on Your Activity"} />}
        <DealSlider title={"Top Brands, Best Price"} />
        {!loading && <ProductSlider title={"You May Also Like..."} tagline={"Based on Your Interest"} />}
        <DealSlider title={"Top Offers On"} />
        {!loading && <ProductSlider title={"Don't Miss These!"} tagline={"Inspired by your order"} />}
      </main>
    </>
  );
};

export default Home;
