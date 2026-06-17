import { Suspense, lazy } from 'react';
import Hero from '../components/Hero';

const Categories = lazy(() => import('../components/Categories'));
const FeaturedMenu = lazy(() => import('../components/FeaturedMenu'));

const Home = () => {
  return (
    <>
      <Hero />
      <Suspense fallback={<div className="section container text-center">Loading Categories...</div>}>
        <Categories />
      </Suspense>
      <Suspense fallback={<div className="section container text-center">Loading Menu...</div>}>
        <FeaturedMenu />
      </Suspense>
    </>
  );
};

export default Home;
