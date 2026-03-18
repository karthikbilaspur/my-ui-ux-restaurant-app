// src/containers/Menu/Menu.jsx
import React from 'react';
import images from '../../constants/images';
import { SubHeading, MenuItem } from '../../components';
import './Menu.css';

// Dummy data for our menu sections
const wineCocktails = [
  { title: 'Chapel Hill Shiraz', price: '$56', tags: 'AU | Bottle' },
  { title: 'Catena Malbec', price: '$59', tags: 'AR | Bottle' },
  { title: 'La Vieille Rosé', price: '$44', tags: 'FR | 750 ml' },
  { title: 'Rhino Pale Ale', price: '$31', tags: 'CA | 750 ml' },
  { title: 'Irish Guinness', price: '$26', tags: 'IE | 750 ml' },
];

const mainDishes = [
  { title: 'Grilled Salmon', price: '$28', tags: 'Lemon butter sauce, seasonal vegetables' },
  { title: 'Truffle Mushroom Risotto', price: '$25', tags: 'Arborio rice, parmesan, white truffle oil' },
  { title: 'Classic Beef Burger', price: '$22', tags: 'Brioche bun, cheddar, fries' },
  { title: 'Vegetable Curry', price: '$19', tags: 'Coconut milk, fresh spices, basmati rice' },
  { title: 'Chicken Alfredo', price: '$24', tags: 'Fettuccine, creamy Alfredo sauce, grilled chicken' },
];

const Menu = () => (
  <div className="app__specialMenu flex__center section__padding" id="menu">
    <div className="app__specialMenu-title">
      <SubHeading title="Menu that fits your palatte" />
      <h1 className="headtext__cormorant">Today&apos;s Special</h1>
    </div>

    <div className="app__specialMenu-menu">
      <div className="app__specialMenu-menu_wine  flex__center">
        <p className="app__specialMenu-menu_heading">Wine & Beer</p>
        <div className="app__specialMenu_menu_items">
          {wineCocktails.map((item, index) => (
            <MenuItem key={item.title + index} title={item.title} price={item.price} tags={item.tags} />
          ))}
        </div>
      </div>

      <div className="app__specialMenu-menu_img">
        <img src={images.menu} alt="menu__img" />
      </div>

      <div className="app__specialMenu-menu_cocktails  flex__center">
        <p className="app__specialMenu-menu_heading">Main Dishes</p>
        <div className="app__specialMenu_menu_items">
          {mainDishes.map((item, index) => (
            <MenuItem key={item.title + index} title={item.title} price={item.price} tags={item.tags} />
          ))}
        </div>
      </div>
    </div>

    <div style={{ marginTop: 15 }}>
      <button type="button" className="custom__button">View More</button>
    </div>
  </div>
);

export default Menu;