import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { mockOrders } from '../../data/mockData';
import { Clock, CheckCircle, Package, Truck } from 'lucide-react';

interface OrderHistoryProps {
  onNavigate: (page: string) => void;
}

const statusConfig = {
  received: {
    label: 'Recibido',
    icon: Clock,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  preparing: {
    label: 'Preparando',
    icon: Package,
    color: 'text-yellow-600',
    bg: 'bg-yellow-50',
  },
  ready: {
    label: 'Listo',
    icon: CheckCircle,
    color: 'text-green-600',
    bg: 'bg-green-50',
  },
  delivered: {
    label: 'Entregado',
    icon: Truck,
    color: 'text-gray-600',
    bg: 'bg-gray-50',
  },
};

export function OrderHistory({ onNavigate }: OrderHistoryProps) {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="bg-gray-50 min-h-[calc(100vh-8rem)] flex items-center justify-center px-4">
        <div className="text-center">
          <h2 className="mb-4">Inicia sesión para ver tus pedidos</h2>
          <button
            onClick={() => onNavigate('auth')}
            className="bg-orange-600 hover:bg-orange-700 active:scale-95 text-white px-8 py-3 rounded-full shadow-lg transition-all"
          >
            Iniciar Sesión
          </button>
        </div>
      </div>
    );
  }

  const userOrders = mockOrders.filter(order => order.customerId === user.id);

  return (
    <div className="bg-gray-50">
      <div className="px-4 py-6 pb-24">
        <h1 className="mb-4 text-xl">Mis Pedidos</h1>

        {userOrders.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl">
            <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Package className="w-8 h-8 text-gray-300" />
            </div>
            <h3 className="mb-2 text-gray-600">No tienes pedidos aún</h3>
            <p className="text-gray-500 mb-6 text-sm">
              ¡Crea tu primera pizza personalizada!
            </p>
            <button
              onClick={() => onNavigate('builder')}
              className="bg-orange-600 hover:bg-orange-700 active:scale-95 text-white px-8 py-3 rounded-full shadow-lg transition-all"
            >
              Construir Pizza
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {userOrders.map(order => {
              const status = statusConfig[order.status];
              const StatusIcon = status.icon;

              return (
                <div key={order.id} className="bg-white rounded-2xl shadow-sm p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex-1 min-w-0 mr-2">
                      <h3 className="mb-0.5 text-sm">Pedido #{order.id}</h3>
                      <p className="text-gray-600 text-xs">
                        {new Date(order.createdAt).toLocaleDateString('es-ES', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                    <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full ${status.bg} flex-shrink-0`}>
                      <StatusIcon className={`w-3.5 h-3.5 ${status.color}`} />
                      <span className={`${status.color} text-xs`}>{status.label}</span>
                    </div>
                  </div>

                  <div className="space-y-1.5 mb-3">
                    {order.pizzas.map((pizza, index) => (
                      <div key={pizza.id} className="flex justify-between text-gray-600 text-xs">
                        <span className="truncate mr-2">{pizza.name || `Pizza ${index + 1}`}</span>
                        <span className="flex-shrink-0">${pizza.totalPrice.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t pt-3 flex justify-between items-center text-xs">
                    <div>
                      <span className="text-gray-600">Pago: </span>
                      <span>{order.paymentMethod === 'card' ? '💳' : '💵'}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Total: </span>
                      <strong className="text-orange-600">${order.total.toFixed(2)}</strong>
                    </div>
                  </div>

                  {/* Progress Bar - Simplified for mobile */}
                  <div className="mt-3">
                    <div className="flex justify-between mb-1.5">
                      {Object.entries(statusConfig).map(([key, config]) => {
                        const Icon = config.icon;
                        const isPast = ['received', 'preparing', 'ready', 'delivered'].indexOf(key) <=
                          ['received', 'preparing', 'ready', 'delivered'].indexOf(order.status);
                        
                        return (
                          <div key={key} className="flex flex-col items-center">
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                              isPast ? config.bg : 'bg-gray-100'
                            }`}>
                              <Icon className={`w-3 h-3 ${isPast ? config.color : 'text-gray-400'}`} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-orange-600 transition-all duration-500"
                        style={{
                          width: `${
                            (['received', 'preparing', 'ready', 'delivered'].indexOf(order.status) + 1) * 25
                          }%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
