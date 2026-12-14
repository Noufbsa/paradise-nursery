import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './App.css';

const plantsArray = [
  {
    category: 'Air Purifying Plants',
    plants: [
      {
        name: 'Snake Plant',
        image: 'https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg',
        description: 'Produces oxygen at night and thrives in low light.',
        cost: '$15',
      },
      {
        name: 'Spider Plant',
        image: 'https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg',
        description: 'Filters indoor air pollutants and is easy to care for.',
        cost: '$12',
      },
    ],
  },
  {
    category: 'Aromatic Fragrant Plants',
    plants: [
      {
        name: 'Lavender',
        image: 'https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?q=80&w=1074&auto=format&fit=crop',
        description: 'Calming scent, great for relaxation and gardens.',
        cost: '$20',
      },
      {
        name: 'Jasmine',
        image: 'https://images.unsplash.com/photo-1592729645009-b96d1e63d14b?q=80&w=1021&auto=format&fit=crop',
        description: 'Sweet fragrance with delicate white blossoms.',
        cost: '$18',
      },
    ],
  },
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [showCart, setShowCart] = useState(false);

  const totalCartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const isAddedToCart = (plantName) =>
    cartItems.some((item) => item.name === plantName);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  if (showCart) {
    return <CartItem onContinueShopping={() => setShowCart(false)} />;
  }

  return (
    <div>
      <div className="navbar">
        <span>Plants Catalog</span>
        <button type="button" onClick={() => setShowCart(true)}>
          Cart ({totalCartCount})
        </button>
      </div>

      {plantsArray.map((categoryObj) => (
        <div key={categoryObj.category}>
          <h2>{categoryObj.category}</h2>
          <div className="product-grid">
            {categoryObj.plants.map((plant) => {
              const added = isAddedToCart(plant.name);
              return (
                <div key={plant.name} className="product-card">
                  <img
                    src={plant.image}
                    alt={plant.name}
                    style={{ width: '100%', height: '160px', objectFit: 'cover' }}
                  />
                  <h3>{plant.name}</h3>
                  <p>{plant.description}</p>
                  <p>
                    <strong>{plant.cost}</strong>
                  </p>
                  <button
                    type="button"
                    className="btn-primary"
                    disabled={added}
                    onClick={() => handleAddToCart(plant)}
                  >
                    {added ? 'Added to Cart' : 'Add to Cart'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
