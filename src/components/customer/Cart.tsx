import React, { useState } from 'react';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';
import { Trash2, ShoppingBag, CreditCard } from 'lucide-react';
import { mockOrders } from '../../data/mockData';

interface CartProps {
  onNavigate: (page: string) => void;
}

export function Cart({ onNavigate }: CartProps) {
  const { cart, removeFromCart, clearCart, getTotalPrice } = useCart();
  const { user } = useAuth();
  const [showCheckout, setShowCheckout] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cash'>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [processing, setProcessing] = useState(false);

  const handleCheckout = async () => {
    if (!user) {
      alert('Por favor inicia sesión para continuar');
      onNavigate('auth');
      return;
    }

    setProcessing(true);

    // Mock payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Create mock order
    const newOrder = {
      id: `o${Date.now()}`,
      customerId: user.id,
      customerName: user.name,
      pizzas: cart,
      total: getTotalPrice(),
      status: 'received' as const,
      createdAt: new Date(),
      paymentMethod: paymentMethod,
    };

    mockOrders.unshift(newOrder);

    setProcessing(false);
    clearCart();
    alert('¡Pedido realizado con éxito! Puedes ver el estado en tu historial.');
    onNavigate('orders');
  };

  if (cart.length === 0) {
    return (
      <div className="bg-gray-50 min-h-[calc(100vh-8rem)] flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-20 h-20 bg-gray-100 rounded-3xl flex items-center justify-center mx-auto mb-4">
            <ShoppingBag className="w-10 h-10 text-gray-300" />
          </div>
          <h2 className="mb-2">Tu carrito está vacío</h2>
          <p className="text-gray-600 mb-6 text-sm">
            Agrega algunas pizzas deliciosas para comenzar
          </p>
          <button
            onClick={() => onNavigate('builder')}
            className="bg-orange-600 hover:bg-orange-700 active:scale-95 text-white px-8 py-3 rounded-full shadow-lg transition-all"
          >
            Construir una Pizza
          </button>
        </div>
      </div>
    );
  }

  if (showCheckout) {
    return (
      <div className="bg-gray-50">
        <div className="px-4 py-6">
          <h1 className="mb-4">Checkout</h1>

          <div className="bg-white rounded-2xl shadow-sm p-4 mb-4">
            <h3 className="mb-3 text-sm">Resumen del Pedido</h3>
            {cart.map((pizza, index) => (
              <div key={pizza.id} className="flex justify-between py-2 border-b text-sm">
                <span className="text-gray-700">{pizza.name || `Pizza ${index + 1}`}</span>
                <span className="text-gray-900">${pizza.totalPrice.toFixed(2)}</span>
              </div>
            ))}
            <div className="flex justify-between pt-3">
              <strong>Total</strong>
              <strong className="text-orange-600">${getTotalPrice().toFixed(2)}</strong>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-4 mb-4">
            <h3 className="mb-3 text-sm">Método de Pago</h3>
            
            <div className="space-y-3 mb-4">
              <label className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all active:scale-98 ${
                paymentMethod === 'card' ? 'border-orange-600 bg-orange-50' : 'border-gray-200'
              }`}>
                <input
                  type="radio"
                  name="payment"
                  value="card"
                  checked={paymentMethod === 'card'}
                  onChange={() => setPaymentMethod('card')}
                  className="mr-3 w-4 h-4"
                />
                <CreditCard className="w-5 h-5 mr-2 text-gray-700" />
                <span className="text-sm">Tarjeta (Stripe)</span>
              </label>

              <label className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all active:scale-98 ${
                paymentMethod === 'cash' ? 'border-orange-600 bg-orange-50' : 'border-gray-200'
              }`}>
                <input
                  type="radio"
                  name="payment"
                  value="cash"
                  checked={paymentMethod === 'cash'}
                  onChange={() => setPaymentMethod('cash')}
                  className="mr-3 w-4 h-4"
                />
                <span className="text-xl">💵</span>
                <span className="ml-2 text-sm">Efectivo en entrega</span>
              </label>
            </div>

            {paymentMethod === 'card' && (
              <div className="space-y-3">
                <div>
                  <label className="block mb-2 text-sm">Número de tarjeta</label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    placeholder="4242 4242 4242 4242"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-base"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block mb-2 text-sm">Expiración</label>
                    <input
                      type="text"
                      placeholder="MM/AA"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-base"
                    />
                  </div>
                  <div>
                    <label className="block mb-2 text-sm">CVV</label>
                    <input
                      type="text"
                      placeholder="123"
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-base"
                    />
                  </div>
                </div>
                <p className="text-xs text-gray-600 flex items-center gap-1">
                  <span>🔒</span> Pagos seguros por Stripe (Demo)
                </p>
              </div>
            )}
          </div>

          <div className="h-24"></div>
        </div>

        {/* Fixed Bottom Bar */}
        <div className="fixed bottom-16 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg z-40">
          <div className="flex gap-3">
            <button
              onClick={() => setShowCheckout(false)}
              className="px-6 py-3 border-2 border-gray-300 rounded-full hover:bg-gray-50 active:scale-95 transition-all"
            >
              Volver
            </button>
            <button
              onClick={handleCheckout}
              disabled={processing}
              className="flex-1 bg-orange-600 hover:bg-orange-700 active:scale-95 text-white py-3 rounded-full transition-all disabled:bg-gray-400 disabled:cursor-not-allowed shadow-lg"
            >
              {processing ? 'Procesando...' : `Pagar $${getTotalPrice().toFixed(2)}`}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50">
      <div className="px-4 py-6">
        <h1 className="mb-4">Tu Carrito</h1>

        <div className="space-y-3 mb-4">
          {cart.map((pizza, index) => (
            <div key={pizza.id} className="bg-white rounded-2xl shadow-sm p-4">
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1 min-w-0 mr-3">
                  <h3 className="mb-1.5 text-sm">{pizza.name || `Pizza Personalizada ${index + 1}`}</h3>
                  <div className="space-y-0.5 text-gray-600 text-xs">
                    <p>• Masa: {pizza.dough.name}</p>
                    <p>• Salsa: {pizza.sauce.name}</p>
                    {pizza.cheese && <p>• Queso: {pizza.cheese.name}</p>}
                    {pizza.meats.length > 0 && (
                      <p>• Carnes: {pizza.meats.map(m => m.name).join(', ')}</p>
                    )}
                    {pizza.vegetables.length > 0 && (
                      <p>• Verduras: {pizza.vegetables.map(v => v.name).join(', ')}</p>
                    )}
                    {pizza.premium.length > 0 && (
                      <p>• Premium: {pizza.premium.map(p => p.name).join(', ')}</p>
                    )}
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="mb-2 text-orange-600">${pizza.totalPrice.toFixed(2)}</p>
                  <button
                    onClick={() => removeFromCart(pizza.id)}
                    className="text-red-600 hover:text-red-700 active:scale-95 p-2 bg-red-50 rounded-lg transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="h-32"></div>
      </div>

      {/* Fixed Bottom Bar - Above bottom nav */}
      <div className="fixed bottom-16 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg z-40">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm">Total ({cart.length} {cart.length === 1 ? 'pizza' : 'pizzas'})</span>
          <strong className="text-orange-600">${getTotalPrice().toFixed(2)}</strong>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => onNavigate('builder')}
            className="px-5 py-3 border-2 border-orange-600 text-orange-600 rounded-full hover:bg-orange-50 active:scale-95 transition-all"
          >
            + Más
          </button>
          <button
            onClick={() => setShowCheckout(true)}
            className="flex-1 bg-orange-600 hover:bg-orange-700 active:scale-95 text-white py-3 rounded-full transition-all shadow-lg"
          >
            Proceder al Pago
          </button>
        </div>
      </div>
    </div>
  );
}
