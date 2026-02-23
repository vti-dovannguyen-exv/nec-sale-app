import { useState } from 'react';
import HomeScreen from './components/HomeScreen';
import ProductSelection from './components/ProductSelection';
import ProductGrid from './components/ProductGrid';
import AddItemModal from './components/AddItemModal';
import AddDishModal from './components/AddDishModal';
import ToppingModal from './components/ToppingModal';
import CartDetailView from './components/CartDetailView';
import OrderConfirmModal from './components/OrderConfirmModal';

type Screen = 'home' | 'category' | 'products' | 'cart-detail';
type OrderType = 'dine-in' | 'takeout' | null;
type ModalType = 'add-item' | 'add-dish' | 'toppings' | 'confirm-order' | null;

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [orderType, setOrderType] = useState<OrderType>(null);
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  const handleDineInClick = () => {
    setOrderType('dine-in');
    setCurrentScreen('category');
  };

  const handleTakeoutClick = () => {
    setOrderType('takeout');
    setCurrentScreen('category');
  };

  const handleBackToHome = () => {
    setCurrentScreen('home');
    setOrderType(null);
  };

  const handleCategorySelect = () => {
    setCurrentScreen('products');
  };

  const handleProductClick = (product: any, category: string) => {
    setSelectedProduct({ ...product, category }); // Lưu cả category vào selectedProduct
    setActiveModal('add-item'); // Luôn hiển thị AddItemModal trước
  };

  const handleAddToCart = (item: any) => {
    setCartItems(prev => {
      const existingItem = prev.find(i => 
        i.id === item.id && 
        i.size === item.size && 
        i.taste === item.taste
      );
      
      if (existingItem) {
        return prev.map(i => 
          i.id === existingItem.id && i.size === existingItem.size && i.taste === existingItem.taste
            ? { ...i, quantity: i.quantity + item.quantity }
            : i
        );
      }
      return [...prev, { ...item, uniqueId: `${item.id}-${Date.now()}` }];
    });
    setActiveModal(null);
  };

  const handleUpdateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      setCartItems(prev => prev.filter(i => i.uniqueId !== itemId));
    } else {
      setCartItems(prev => 
        prev.map(i => i.uniqueId === itemId ? { ...i, quantity: newQuantity } : i)
      );
    }
  };

  const handleRemoveItem = (itemId: string) => {
    setCartItems(prev => prev.filter(i => i.uniqueId !== itemId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleViewCart = () => {
    setCurrentScreen('cart-detail');
  };

  const handleBackToProducts = () => {
    setCurrentScreen('products');
  };

  const handleShowToppings = () => {
    setActiveModal('toppings');
  };

  const handleShowAddDish = (itemData: any) => {
    // Lưu thông tin đã chọn từ bước 1 vào selectedProduct
    setSelectedProduct({ ...selectedProduct, ...itemData });
    setActiveModal('add-dish');
  };

  const handleConfirmOrder = () => {
    setActiveModal('confirm-order');
  };

  const handleFinalConfirm = () => {
    // Here you would process the payment
    alert('注文が確定しました！');
    setActiveModal(null);
    setCartItems([]);
    setCurrentScreen('home');
  };

  const cartItemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Home Screen
  if (currentScreen === 'home') {
    return (
      <div className="scale-75 origin-top-left w-[133.33%] h-[133.33vh]">
        <HomeScreen 
          onDineInClick={handleDineInClick}
          onTakeoutClick={handleTakeoutClick}
        />
      </div>
    );
  }

  // Category Selection Screen
  if (currentScreen === 'category') {
    return (
      <div className="scale-75 origin-top-left w-[133.33%] h-[133.33vh]">
        <ProductSelection
          orderType={orderType!}
          onBack={handleBackToHome}
          onAddToCart={handleAddToCart}
          cartItemCount={cartItemCount}
          onViewCart={handleCategorySelect}
          cartItems={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
          onConfirmOrder={handleConfirmOrder}
          patternFileName="pattern_6A_xl_diagonal.json" // Default pattern, can be made dynamic
        />
      </div>
    );
  }

  // Products Grid Screen
  if (currentScreen === 'products') {
    return (
      <div className="scale-75 origin-top-left w-[133.33%] h-[133.33vh]">
        <ProductGrid
          orderType={orderType!}
          onBack={handleBackToHome}
          onProductClick={handleProductClick}
          onViewCart={handleViewCart}
          cartItemCount={cartItemCount}
          cartItems={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
          onConfirmOrder={handleConfirmOrder}
        />
        
        {/* Modals */}
        {activeModal === 'add-item' && selectedProduct && (
          <AddItemModal
            product={selectedProduct}
            onClose={() => setActiveModal(null)}
            onAddToCart={handleAddToCart}
            onShowToppings={handleShowToppings}
            onShowAddDish={handleShowAddDish}
          />
        )}
        
        {activeModal === 'add-dish' && selectedProduct && (
          <AddDishModal
            product={selectedProduct}
            onClose={() => setActiveModal(null)}
            onAddToCart={handleAddToCart}
          />
        )}
        
        {activeModal === 'toppings' && selectedProduct && (
          <ToppingModal
            product={selectedProduct}
            onClose={() => setActiveModal(null)}
            onAddToCart={handleAddToCart}
          />
        )}
        
        {activeModal === 'confirm-order' && (
          <OrderConfirmModal
            isOpen={true}
            cartItems={cartItems}
            onClose={() => setActiveModal(null)}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onConfirm={handleFinalConfirm}
          />
        )}
      </div>
    );
  }

  // Cart Detail Screen
  if (currentScreen === 'cart-detail') {
    return (
      <div className="scale-75 origin-top-left w-[133.33%] h-[133.33vh]">
        <CartDetailView
          orderType={orderType!}
          onBack={handleBackToProducts}
          cartItems={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
          onConfirmOrder={handleConfirmOrder}
        />
        
        {activeModal === 'confirm-order' && (
          <OrderConfirmModal
            isOpen={true}
            cartItems={cartItems}
            onClose={() => setActiveModal(null)}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onConfirm={handleFinalConfirm}
          />
        )}
      </div>
    );
  }

  return null;
}