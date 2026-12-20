// Purpose. Composes the responsive category browser.
"use client"

// Import React components and hooks for rendering and state.
import React, { useState } from 'react';
// Import CategorySlider from ./CategorySlider so this file can reuse that local module.
import CategorySlider from './CategorySlider';
// Import Hero from ./Hero so this file can reuse that local module.
import Hero from './Hero';
// Import CategoryCard from ./CategoryCard so this file can reuse that local module.
import CategoryCard from './CategoryCard';
// Import MobileCardLayout from ./MobileCardLayout so this file can reuse that local module.
import MobileCardLayout from './MobileCardLayout';
// Import MobileCards from ./MobileCards so this file can reuse that local module.
import MobileCards from './MobileCards';

// Define the BrowseCategories React component. It returns the interface rendered by its caller.
const BrowseCategories = () => {
  // Set categories to a list of 5 entries.
  const categories = ['Mobile Phones', 'Cars', 'Electronics', 'Appliances', 'Bikes'];

  // The local data supplies category content.
  const categoryData = {
    'Mobile Phones': {
      heroHeadline: 'GALAXY UNPACKED',
      heroTitle: 'The All-New Samsung Galaxy Galaxy S22 has launched!',
      heroContent:
        'Lorem ipsum dolor sit amet consectetur. Malesuada rhoncus pellentesque velit ridiculus sit. Iaculis sapien nulla at faucibus ornare congue elementum quam.',
      heroImage: '/category-heroo.png',
      bgColor:"bg-[#007563]" 
    },
    'Cars': {
      heroHeadline: 'SUZUKI WAGON R',
      heroTitle: 'The All-New Samsung Galaxy Galaxy S22 has launched!',
      heroContent:
        'Lorem ipsum dolor sit amet consectetur. Malesuada rhoncus pellentesque velit ridiculus sit. Iaculis sapien nulla at faucibus ornare congue elementum quam.',
      heroImage: '/car_Category.png',
      bgColor: "bg-[#079898]" ,
    },
    'Appliances': {
      heroHeadline: 'APPLIANCES',
      heroTitle: 'The All-New Samsung Galaxy Galaxy S22 has launched!',
      heroContent:
        'Lorem ipsum dolor sit amet consectetur. Malesuada rhoncus pellentesque velit ridiculus sit. Iaculis sapien nulla at faucibus ornare congue elementum quam.',
      heroImage: '/applicances_category.png',
      bgColor: "bg-[#00FF00]" ,
    },
    'Electronics': {
      heroHeadline: 'ELECTRONICS',
      heroTitle: 'The All-New Samsung Galaxy Galaxy S22 has launched!',
      heroContent:
        'Lorem ipsum dolor sit amet consectetur. Malesuada rhoncus pellentesque velit ridiculus sit. Iaculis sapien nulla at faucibus ornare congue elementum quam.',
      heroImage: '/electronics.png',
      bgColor: "bg-[#000FFF]",
    },
    'Bikes': {
      heroHeadline: 'HONDA CD70',
      heroTitle: 'The All-New Samsung Galaxy Galaxy S22 has launched!',
      heroContent:
        'Lorem ipsum dolor sit amet consectetur. Malesuada rhoncus pellentesque velit ridiculus sit. Iaculis sapien nulla at faucibus ornare congue elementum quam.',
      heroImage: 'bike_Category.png',
      bgColor: "bg-[#1E1E1E]",
    },
    // Define data for other categories here.
  };

  // State records the selection, and the callback changes it.
  const [selectedCategory, setSelectedCategory] = useState('Mobile Phones');

  // Define the category select event handler receiving category. Its body performs the action when the event occurs.
  const handleCategorySelect = (category) => {
    // Call setSelectedCategory to update selected category state.
    setSelectedCategory(category);
  };

  // The render shares the selected category with the hero and switches desktop and mobile layouts through CSS.
  return (
    <div className="flex flex-col justify-start mt-16 items-start self-stretch flex-grow-0 flex-shrink-0 relative overflow-hidden gap-10 bg-transparent">
      <div className="browse_layout">
        <p className="flex-grow-0 flex-shrink-0 text-2xl text-left capitalize text-[#191200]">
          Browse Categories
        </p>
      </div>
      <div className="hero-image">
        <div className="flex flex-row justify-evenly">
          {/* Render the reusable CategorySlider component with categories, onSelectCategory props. */}
          <CategorySlider categories={categories} onSelectCategory={handleCategorySelect} />
          {/* Render the reusable Hero component with heroHeadline, heroTitle, heroContent, heroImage, bgColorClass props. */}
          <Hero
            heroHeadline={categoryData[selectedCategory].heroHeadline}
            heroTitle={categoryData[selectedCategory].heroTitle}
            heroContent={categoryData[selectedCategory].heroContent}
            heroImage={categoryData[selectedCategory].heroImage}
            bgColorClass={categoryData[selectedCategory].bgColor}
          />
        </div>
        <div className="flex flex-row justify-evenly mt-[-280px] ml-12">
          {/* Render CategoryCard components based on selectedCategory */}
          <CategoryCard
            catImage={"apple.png"}
            catTitle={selectedCategory}
            catListings={"20+ Listings"}
          />
          <div className="cc__spacing"></div>
          {/* Render the reusable CategoryCard component with catImage, catTitle, catListings props. */}
          <CategoryCard
            catImage={"apple.png"}
            catTitle={selectedCategory}
            catListings={"20+ Listings"}
          />
                    <div className="cc__spacing"></div>
          {/* Render the reusable CategoryCard component with catImage, catTitle, catListings props. */}
          <CategoryCard
            catImage={"apple.png"}
            catTitle={selectedCategory}
            catListings={"20+ Listings"}
          />
                    <div className="cc__spacing"></div>
          {/* Render the reusable CategoryCard component with catImage, catTitle, catListings props. */}
          <CategoryCard
            catImage={"apple.png"}
            catTitle={selectedCategory}
            catListings={"20+ Listings"}
          />
                    <div className="cc__spacing"></div>
          {/* Render the reusable CategoryCard component with catImage, catTitle, catListings props. */}
          <CategoryCard
            catImage={"apple.png"}
            catTitle={selectedCategory}
            catListings={"20+ Listings"}
          />
          {/* Render other CategoryCard components here */}
        </div>
      </div>
      <div className="phone_display">
        {/* Render the reusable MobileCardLayout component with categories, selectedCategory props. */}
        <MobileCardLayout categories={categories} selectedCategory={selectedCategory} />
      </div>
    </div>
  );
};

// Export BrowseCategories as the default value of this module.
export default BrowseCategories;

// ============================================================
// POTENTIAL ISSUES AND AREAS FOR IMPROVEMENT
// ============================================================
//
// ISSUE 1 - HARDCODED CATEGORY DATA
// ------------------------------------------------------------
// Local category names, counts and marketing copy can differ from database
// categories.
//
// ISSUE 2 - MOBILE SELECTION DISCONNECTED
// ------------------------------------------------------------
// The mobile layout has an empty selection handler, so its selected category
// cannot update the shared view.
//
// NOTE: Findings are based on source-code review. Runtime behavior and
// deployment configuration still need verification.
