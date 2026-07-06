import React from 'react';
import { Hero } from '../components/Hero';
import { ValuePillars } from '../components/ValuePillars';
import { StoryBlock } from '../components/StoryBlock';
import { ProductRow } from '../components/ProductRow';
import { CommunitySection } from '../components/CommunitySection';
import { QuickBooking } from '../components/QuickBooking';
import { PageTransition } from '../components/PageTransition';

interface HomePageProps {
  reducedMotion: boolean;
  addToCart: (item: { id: string; name: string; price: string; image: string }) => void;
  toggleLike: (id: string, name: string) => void;
  likes: string[];
}

const HomePage: React.FC<HomePageProps> = ({
  reducedMotion,
  addToCart,
  toggleLike,
  likes,
}) => {
  return (
    <PageTransition>
      <Hero reducedMotion={reducedMotion} />
      <ValuePillars reducedMotion={reducedMotion} />
      <StoryBlock reducedMotion={reducedMotion} />
      <ProductRow
        reducedMotion={reducedMotion}
        addToCart={addToCart}
        toggleLike={toggleLike}
        likes={likes}
      />
      <CommunitySection reducedMotion={reducedMotion} />
      <QuickBooking reducedMotion={reducedMotion} />
    </PageTransition>
  );
};

export default HomePage;
