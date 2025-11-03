import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';

const PRODUCTS = [
  { id: 1, name: 'Nitrile Gloves', image: 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQM0CGHkWk4yYhr6OnCPIPTbgkcXojmW0EDpCsRYVjlD4SLQ8ZS1yDfQ4khYKk48E8sSWgjG-MsPl-sGFPfD2gqidz2JqYvlmb99nFPXXQYrlwsCFvAbV6LxQ', price: 480.00 },
  { id: 2, name: 'Surgical Masks', image: 'https://www.mayoclinic.org/-/media/kcms/gbs/patient-consumer/images/2022/02/02/20/51/kn95-white-mask-getty-images-1298404641-8-col-516903.jpg', price: 250.00 },
  { id: 3, name: 'Syringes', image: 'https://media.post.rvohealth.io/wp-content/uploads/2021/02/insulin-syringe-syringes-732x549-thumbnail.jpg', price: 180.00 },
  { id: 4, name: 'Thermometer', image: 'https://m.media-amazon.com/images/I/51aWXfsCt8L.jpg', price: 700.00 },
  { id: 5, name: 'Stethoscope', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLQXqXS1m6rGO96D_5AB1RwVxPLUTQGbRUZA&s', price: 1200.00 },
  { id: 6, name: 'Face Shield', image: 'https://5.imimg.com/data5/SELLER/Default/2021/5/AO/SB/BN/107689278/face-shield-500x500.jpg', price: 350.00 },
  { id: 7, name: 'Hand Sanitizer', image: 'https://www.meritech.com/hs-fs/hubfs/AdobeStock_330628259%20(1).jpeg?width=5963&height=3961&name=AdobeStock_330628259%20(1).jpeg', price: 150.00 },
  { id: 8, name: 'Bandages', image: 'https://5.imimg.com/data5/CU/RY/MY-2246628/bandage-500x500.jpg', price: 100.00 },
  { id: 9, name: 'IV Drip Set', image: 'https://5.imimg.com/data5/XO/KL/AF/SELLER-27555278/iv-infusion-set-microdrip-with-dial-flow-regulator-500x500.jpg', price: 950.00 },
  { id: 10, name: 'Medical Tape', image: 'https://5.imimg.com/data5/YH/KB/VD/SELLER-26163468/surgical-tapes-500x500.jpg', price: 80.00 },
  { id: 11, name: 'Pulse Oximeter', image: 'https://images1.dentalkart.com/media/catalog/product/p/u/puls1.jpg', price: 1500.00 },
  { id: 12, name: 'Blood Pressure Monitor', image: 'https://images-cdn.ubuy.co.in/67c461142fb89117042228ed-paramed-upper-arm-blood-pressure.jpg', price: 2000.00 },
];

const SIZES = ['Small', 'Medium', 'Large', 'X-Large', 'XX-Large'];

export default function HomePage() {
  const { cart, addToCart } = useCart();
  const [search, setSearch] = useState('');
  const [modalProduct, setModalProduct] = useState(null);
  const [modalSize, setModalSize] = useState('Small');
  const [modalQty, setModalQty] = useState(1);
  const navigate = useNavigate();

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  // Filter products by search
  const filteredProducts = PRODUCTS.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const openModal = (product) => {
    setModalProduct(product);
    setModalSize('Small');
    setModalQty(1);
  };

  const closeModal = () => {
    setModalProduct(null);
  };

  const handleAddToCart = () => {
    addToCart(modalProduct, modalSize, modalQty);
    closeModal();
  };

  return (
    <div className="min-h-screen w-full bg-gray-100">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-4 border-b bg-white w-full">
        <div className="flex items-center space-x-2">
          <span role="img" aria-label="search">🔍</span>
          <input
            type="text"
            placeholder="Search products..."
            className="border rounded px-2 py-1"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="text-center">
          <span className="text-4xl font-bold tracking-widest text-blue-700">MediCart</span>
          <div className="text-xs">EST. 2024</div>
        </div>
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-1">
            <span role="img" aria-label="account">👤</span>
            <span className="font-bold">Account</span>
          </div>
          <div className="flex items-center space-x-1 cursor-pointer" onClick={() => navigate('/cart')}>
            <span role="img" aria-label="cart">🛒</span>
            <span className="font-bold">{cartCount}</span>
          </div>
        </div>
      </nav>
      {/* Product grid */}
      <div className="p-8 w-full">
        <h2 className="text-2xl font-bold mb-4">Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 w-full">
          {filteredProducts.map(product => (
            <div key={product.id} className="border rounded-lg p-4 flex flex-col items-center group relative bg-white">
              <img src={product.image} alt={product.name} className="w-32 h-32 object-contain mb-2 rounded" />
              {/* Quick add overlay */}
              <div
                className="absolute top-16 left-1/2 transform -translate-x-1/2 bg-white shadow px-8 py-2 rounded text-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer z-10"
                onClick={() => openModal(product)}
              >
                Quick add
              </div>
              <div className="font-semibold mb-1">{product.name}</div>
              <div className="mb-2">₹{product.price.toFixed(2)}</div>
              <button
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                onClick={() => addToCart(product)}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
      {/* Modal for quick add */}
      {modalProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md relative">
            <button className="absolute top-2 right-2 text-2xl" onClick={closeModal}>&times;</button>
            <div className="flex items-center mb-4">
              <img src={modalProduct.image} alt={modalProduct.name} className="w-24 h-24 object-contain rounded mr-4" />
              <div>
                <div className="font-bold">{modalProduct.name}</div>
                <div className="text-lg font-semibold mb-1">₹{modalProduct.price.toFixed(2)}</div>
              </div>
            </div>
            <div className="mb-4">
              <div className="mb-2 font-semibold">Size:</div>
              <div className="flex space-x-2">
                {SIZES.map(size => (
                  <button
                    key={size}
                    className={`px-3 py-1 rounded border ${modalSize === size ? 'bg-black text-white' : 'bg-white'}`}
                    onClick={() => setModalSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
            <div className="mb-4">
              <div className="mb-2 font-semibold">Quantity:</div>
              <div className="flex items-center space-x-2">
                <button
                  className="px-3 py-1 border rounded"
                  onClick={() => setModalQty(q => Math.max(1, q - 1))}
                >-</button>
                <span>{modalQty}</span>
                <button
                  className="px-3 py-1 border rounded"
                  onClick={() => setModalQty(q => q + 1)}
                >+</button>
              </div>
            </div>
            <button
              className="w-full bg-black text-white py-2 rounded hover:bg-gray-800"
              onClick={handleAddToCart}
            >
              Add to cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
} 