import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { CartProvider, useCart } from './contexts/CartContext';
import { Home } from './components/customer/Home';
import { AuthForm } from './components/customer/AuthForm';
import { IngredientCatalog } from './components/customer/IngredientCatalog';
import { PizzaBuilder } from './components/customer/PizzaBuilder';
import { Cart } from './components/customer/Cart';
import { OrderHistory } from './components/customer/OrderHistory';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { OrdersManagement } from './components/admin/OrdersManagement';
import { IngredientsManagement } from './components/admin/IngredientsManagement';
import { PromotionsManagement } from './components/admin/PromotionsManagement';
import { UsageStatistics } from './components/superadmin/UsageStatistics';
import { PizzaReports } from './components/superadmin/PizzaReports';
import { PaymentReports } from './components/superadmin/PaymentReports';
import { CommissionManagement } from './components/superadmin/CommissionManagement';
import { 
  Pizza, 
  ShoppingCart, 
  User, 
  LayoutDashboard, 
  Package, 
  Settings, 
  Percent, 
  BarChart3,
  LogOut,
  Menu,
  X,
  ChefHat,
  History,
  BookOpen
} from 'lucide-react';

type CustomerPage = 'home' | 'auth' | 'catalog' | 'builder' | 'cart' | 'orders';
type AdminPage = 'dashboard' | 'orders' | 'ingredients' | 'promotions';
type SuperAdminPage = 'usage' | 'pizzas' | 'payments' | 'commissions';

function AppContent() {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const [currentPage, setCurrentPage] = useState<CustomerPage | AdminPage | SuperAdminPage>('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavigate = (page: CustomerPage | AdminPage | SuperAdminPage) => {
    setCurrentPage(page);
    setIsMobileMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    setCurrentPage('home');
  };

  const renderCustomerNav = () => (
    <>
      <button
        onClick={() => handleNavigate('home')}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
          currentPage === 'home' ? 'bg-orange-100 text-orange-600' : 'hover:bg-gray-100'
        }`}
      >
        <Pizza className="w-5 h-5" />
        <span>Inicio</span>
      </button>
      <button
        onClick={() => handleNavigate('catalog')}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
          currentPage === 'catalog' ? 'bg-orange-100 text-orange-600' : 'hover:bg-gray-100'
        }`}
      >
        <BookOpen className="w-5 h-5" />
        <span>Catálogo</span>
      </button>
      <button
        onClick={() => handleNavigate('builder')}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
          currentPage === 'builder' ? 'bg-orange-100 text-orange-600' : 'hover:bg-gray-100'
        }`}
      >
        <ChefHat className="w-5 h-5" />
        <span>Construir Pizza</span>
      </button>
      <button
        onClick={() => handleNavigate('cart')}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors relative ${
          currentPage === 'cart' ? 'bg-orange-100 text-orange-600' : 'hover:bg-gray-100'
        }`}
      >
        <ShoppingCart className="w-5 h-5" />
        <span>Carrito</span>
        {cart.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {cart.length}
          </span>
        )}
      </button>
      <button
        onClick={() => handleNavigate('orders')}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
          currentPage === 'orders' ? 'bg-orange-100 text-orange-600' : 'hover:bg-gray-100'
        }`}
      >
        <History className="w-5 h-5" />
        <span>Mis Pedidos</span>
      </button>
    </>
  );

  const renderAdminNav = () => (
    <>
      <button
        onClick={() => handleNavigate('dashboard')}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
          currentPage === 'dashboard' ? 'bg-orange-100 text-orange-600' : 'hover:bg-gray-100'
        }`}
      >
        <LayoutDashboard className="w-5 h-5" />
        <span>Dashboard</span>
      </button>
      <button
        onClick={() => handleNavigate('orders')}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
          currentPage === 'orders' ? 'bg-orange-100 text-orange-600' : 'hover:bg-gray-100'
        }`}
      >
        <Package className="w-5 h-5" />
        <span>Pedidos</span>
      </button>
      <button
        onClick={() => handleNavigate('ingredients')}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
          currentPage === 'ingredients' ? 'bg-orange-100 text-orange-600' : 'hover:bg-gray-100'
        }`}
      >
        <Settings className="w-5 h-5" />
        <span>Ingredientes</span>
      </button>
      <button
        onClick={() => handleNavigate('promotions')}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
          currentPage === 'promotions' ? 'bg-orange-100 text-orange-600' : 'hover:bg-gray-100'
        }`}
      >
        <Percent className="w-5 h-5" />
        <span>Promociones</span>
      </button>
    </>
  );

  const renderSuperAdminNav = () => (
    <>
      <button
        onClick={() => handleNavigate('usage')}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
          currentPage === 'usage' ? 'bg-orange-100 text-orange-600' : 'hover:bg-gray-100'
        }`}
      >
        <BarChart3 className="w-5 h-5" />
        <span>Estadísticas</span>
      </button>
      <button
        onClick={() => handleNavigate('pizzas')}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
          currentPage === 'pizzas' ? 'bg-orange-100 text-orange-600' : 'hover:bg-gray-100'
        }`}
      >
        <Pizza className="w-5 h-5" />
        <span>Reporte Pizzas</span>
      </button>
      <button
        onClick={() => handleNavigate('payments')}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
          currentPage === 'payments' ? 'bg-orange-100 text-orange-600' : 'hover:bg-gray-100'
        }`}
      >
        <BarChart3 className="w-5 h-5" />
        <span>Reporte Pagos</span>
      </button>
      <button
        onClick={() => handleNavigate('commissions')}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
          currentPage === 'commissions' ? 'bg-orange-100 text-orange-600' : 'hover:bg-gray-100'
        }`}
      >
        <Percent className="w-5 h-5" />
        <span>Comisiones</span>
      </button>
    </>
  );

  const renderPage = () => {
    // Customer pages
    if (currentPage === 'home') return <Home onNavigate={handleNavigate} />;
    if (currentPage === 'auth') return <AuthForm onNavigate={handleNavigate} />;
    if (currentPage === 'catalog') return <IngredientCatalog onNavigate={handleNavigate} />;
    if (currentPage === 'builder') return <PizzaBuilder onNavigate={handleNavigate} />;
    if (currentPage === 'cart') return <Cart onNavigate={handleNavigate} />;
    if (currentPage === 'orders') return <OrderHistory onNavigate={handleNavigate} />;

    // Admin pages
    if (currentPage === 'dashboard') return <AdminDashboard />;
    if (currentPage === 'orders' && user?.role === 'admin') return <OrdersManagement />;
    if (currentPage === 'ingredients') return <IngredientsManagement />;
    if (currentPage === 'promotions') return <PromotionsManagement />;

    // Super Admin pages
    if (currentPage === 'usage') return <UsageStatistics />;
    if (currentPage === 'pizzas') return <PizzaReports />;
    if (currentPage === 'payments') return <PaymentReports />;
    if (currentPage === 'commissions') return <CommissionManagement />;

    return <Home onNavigate={handleNavigate} />;
  };

  // Auto-redirect based on role
  React.useEffect(() => {
    if (user) {
      if (user.role === 'admin' && currentPage === 'home') {
        setCurrentPage('dashboard');
      } else if (user.role === 'superadmin' && currentPage === 'home') {
        setCurrentPage('usage');
      }
    }
  }, [user]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Mobile Header - Compact */}
      <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-200">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Pizza className="w-7 h-7 text-orange-600" />
              <div>
                <h1 className="text-orange-600">PizzeríaApp</h1>
              </div>
            </div>

            {/* User Menu */}
            <div className="flex items-center gap-2">
              {user ? (
                <>
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 rounded-full">
                    <User className="w-4 h-4" />
                    <span className="text-sm">{user.name.split(' ')[0]}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="p-2 bg-red-600 hover:bg-red-700 text-white rounded-full transition-colors active:scale-95"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </>
              ) : (
                <button
                  onClick={() => handleNavigate('auth')}
                  className="flex items-center gap-2 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-full transition-colors active:scale-95"
                >
                  <User className="w-4 h-4" />
                  <span className="text-sm">Ingresar</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content - with padding for bottom nav */}
      <main className="flex-1 overflow-y-auto pb-20">
        {renderPage()}
      </main>

      {/* Bottom Navigation - Mobile App Style */}
      {(currentPage !== 'auth') && (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50 safe-area-inset-bottom">
          <div className="flex items-center justify-around px-2 py-2">
            {!user && (
              <>
                <button
                  onClick={() => handleNavigate('home')}
                  className={`flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-all active:scale-95 ${
                    currentPage === 'home' ? 'text-orange-600' : 'text-gray-600'
                  }`}
                >
                  <Pizza className="w-6 h-6" />
                  <span className="text-xs">Inicio</span>
                </button>
                <button
                  onClick={() => handleNavigate('catalog')}
                  className={`flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-all active:scale-95 ${
                    currentPage === 'catalog' ? 'text-orange-600' : 'text-gray-600'
                  }`}
                >
                  <BookOpen className="w-6 h-6" />
                  <span className="text-xs">Catálogo</span>
                </button>
                <button
                  onClick={() => handleNavigate('builder')}
                  className={`flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-all active:scale-95 ${
                    currentPage === 'builder' ? 'text-orange-600' : 'text-gray-600'
                  }`}
                >
                  <ChefHat className="w-6 h-6" />
                  <span className="text-xs">Construir</span>
                </button>
              </>
            )}
            {user?.role === 'customer' && (
              <>
                <button
                  onClick={() => handleNavigate('home')}
                  className={`flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-all active:scale-95 ${
                    currentPage === 'home' ? 'text-orange-600' : 'text-gray-600'
                  }`}
                >
                  <Pizza className="w-6 h-6" />
                  <span className="text-xs">Inicio</span>
                </button>
                <button
                  onClick={() => handleNavigate('catalog')}
                  className={`flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-all active:scale-95 ${
                    currentPage === 'catalog' ? 'text-orange-600' : 'text-gray-600'
                  }`}
                >
                  <BookOpen className="w-6 h-6" />
                  <span className="text-xs">Catálogo</span>
                </button>
                <button
                  onClick={() => handleNavigate('builder')}
                  className={`flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-all active:scale-95 ${
                    currentPage === 'builder' ? 'text-orange-600' : 'text-gray-600'
                  }`}
                >
                  <ChefHat className="w-6 h-6" />
                  <span className="text-xs">Construir</span>
                </button>
                <button
                  onClick={() => handleNavigate('cart')}
                  className={`flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-all active:scale-95 relative ${
                    currentPage === 'cart' ? 'text-orange-600' : 'text-gray-600'
                  }`}
                >
                  <ShoppingCart className="w-6 h-6" />
                  <span className="text-xs">Carrito</span>
                  {cart.length > 0 && (
                    <span className="absolute top-0 right-1 bg-orange-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {cart.length}
                    </span>
                  )}
                </button>
                <button
                  onClick={() => handleNavigate('orders')}
                  className={`flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-all active:scale-95 ${
                    currentPage === 'orders' ? 'text-orange-600' : 'text-gray-600'
                  }`}
                >
                  <History className="w-6 h-6" />
                  <span className="text-xs">Pedidos</span>
                </button>
              </>
            )}
            {user?.role === 'admin' && (
              <>
                <button
                  onClick={() => handleNavigate('dashboard')}
                  className={`flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-all active:scale-95 ${
                    currentPage === 'dashboard' ? 'text-orange-600' : 'text-gray-600'
                  }`}
                >
                  <LayoutDashboard className="w-6 h-6" />
                  <span className="text-xs">Dashboard</span>
                </button>
                <button
                  onClick={() => handleNavigate('orders')}
                  className={`flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-all active:scale-95 ${
                    currentPage === 'orders' ? 'text-orange-600' : 'text-gray-600'
                  }`}
                >
                  <Package className="w-6 h-6" />
                  <span className="text-xs">Pedidos</span>
                </button>
                <button
                  onClick={() => handleNavigate('ingredients')}
                  className={`flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-all active:scale-95 ${
                    currentPage === 'ingredients' ? 'text-orange-600' : 'text-gray-600'
                  }`}
                >
                  <Settings className="w-6 h-6" />
                  <span className="text-xs">Ingredientes</span>
                </button>
                <button
                  onClick={() => handleNavigate('promotions')}
                  className={`flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-all active:scale-95 ${
                    currentPage === 'promotions' ? 'text-orange-600' : 'text-gray-600'
                  }`}
                >
                  <Percent className="w-6 h-6" />
                  <span className="text-xs">Promos</span>
                </button>
              </>
            )}
            {user?.role === 'superadmin' && (
              <>
                <button
                  onClick={() => handleNavigate('usage')}
                  className={`flex flex-col items-center justify-center gap-1 px-2 py-2 rounded-lg transition-all active:scale-95 ${
                    currentPage === 'usage' ? 'text-orange-600' : 'text-gray-600'
                  }`}
                >
                  <BarChart3 className="w-6 h-6" />
                  <span className="text-xs">Uso</span>
                </button>
                <button
                  onClick={() => handleNavigate('pizzas')}
                  className={`flex flex-col items-center justify-center gap-1 px-2 py-2 rounded-lg transition-all active:scale-95 ${
                    currentPage === 'pizzas' ? 'text-orange-600' : 'text-gray-600'
                  }`}
                >
                  <Pizza className="w-6 h-6" />
                  <span className="text-xs">Pizzas</span>
                </button>
                <button
                  onClick={() => handleNavigate('payments')}
                  className={`flex flex-col items-center justify-center gap-1 px-2 py-2 rounded-lg transition-all active:scale-95 ${
                    currentPage === 'payments' ? 'text-orange-600' : 'text-gray-600'
                  }`}
                >
                  <BarChart3 className="w-6 h-6" />
                  <span className="text-xs">Pagos</span>
                </button>
                <button
                  onClick={() => handleNavigate('commissions')}
                  className={`flex flex-col items-center justify-center gap-1 px-2 py-2 rounded-lg transition-all active:scale-95 ${
                    currentPage === 'commissions' ? 'text-orange-600' : 'text-gray-600'
                  }`}
                >
                  <Percent className="w-6 h-6" />
                  <span className="text-xs">Comisión</span>
                </button>
              </>
            )}
          </div>
        </nav>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AuthProvider>
  );
}
