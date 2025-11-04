import React, { useState } from 'react';
import { mockOrders, Order } from '../../data/mockData';
import { Clock, Package, CheckCircle, Truck, Search } from 'lucide-react';

export function OrdersManagement() {
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const updateOrderStatus = (orderId: string, newStatus: Order['status']) => {
    setOrders(orders.map(order =>
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  const filteredOrders = orders.filter(order => {
    const matchesStatus = filterStatus === 'all' || order.status === filterStatus;
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const todayOrders = filteredOrders.filter(order => {
    const today = new Date().toDateString();
    return new Date(order.createdAt).toDateString() === today;
  });

  const statusOptions: Array<{ value: Order['status']; label: string; icon: any; color: string }> = [
    { value: 'received', label: 'Recibido', icon: Clock, color: 'blue' },
    { value: 'preparing', label: 'Preparando', icon: Package, color: 'yellow' },
    { value: 'ready', label: 'Listo', icon: CheckCircle, color: 'green' },
    { value: 'delivered', label: 'Entregado', icon: Truck, color: 'gray' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1>Gestión de Pedidos</h1>
        <div className="px-4 py-2 bg-orange-100 text-orange-600 rounded-lg">
          {todayOrders.length} pedidos hoy
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar por ID o cliente..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto">
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                filterStatus === 'all'
                  ? 'bg-orange-600 text-white'
                  : 'bg-gray-100 hover:bg-gray-200'
              }`}
            >
              Todos
            </button>
            {statusOptions.map(status => (
              <button
                key={status.value}
                onClick={() => setFilterStatus(status.value)}
                className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                  filterStatus === status.value
                    ? 'bg-orange-600 text-white'
                    : 'bg-gray-100 hover:bg-gray-200'
                }`}
              >
                {status.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {filteredOrders.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-gray-600 mb-2">No se encontraron pedidos</h3>
            <p className="text-gray-500">Intenta con otros filtros</p>
          </div>
        ) : (
          filteredOrders.map(order => {
            const currentStatus = statusOptions.find(s => s.value === order.status);
            const StatusIcon = currentStatus?.icon || Clock;

            return (
              <div key={order.id} className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3>Pedido #{order.id}</h3>
                      <span className={`px-3 py-1 rounded-full text-sm bg-${currentStatus?.color}-100 text-${currentStatus?.color}-600`}>
                        <StatusIcon className="w-4 h-4 inline mr-1" />
                        {currentStatus?.label}
                      </span>
                    </div>
                    
                    <div className="text-gray-600 space-y-1">
                      <p>Cliente: {order.customerName}</p>
                      <p>
                        Fecha: {new Date(order.createdAt).toLocaleDateString('es-ES', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                      <p>Total: <strong className="text-orange-600">${order.total.toFixed(2)}</strong></p>
                    </div>

                    <details className="mt-3">
                      <summary className="cursor-pointer text-orange-600 hover:text-orange-700">
                        Ver detalles del pedido
                      </summary>
                      <div className="mt-3 pl-4 space-y-2">
                        {order.pizzas.map((pizza, index) => (
                          <div key={pizza.id} className="text-sm text-gray-600">
                            <p className="mb-1">
                              <strong>{pizza.name || `Pizza ${index + 1}`}</strong> - ${pizza.totalPrice.toFixed(2)}
                            </p>
                            <ul className="pl-4 space-y-1">
                              <li>• Masa: {pizza.dough.name}</li>
                              <li>• Salsa: {pizza.sauce.name}</li>
                              {pizza.cheese && <li>• Queso: {pizza.cheese.name}</li>}
                              {pizza.meats.length > 0 && (
                                <li>• Carnes: {pizza.meats.map(m => m.name).join(', ')}</li>
                              )}
                              {pizza.vegetables.length > 0 && (
                                <li>• Verduras: {pizza.vegetables.map(v => v.name).join(', ')}</li>
                              )}
                              {pizza.premium.length > 0 && (
                                <li>• Premium: {pizza.premium.map(p => p.name).join(', ')}</li>
                              )}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </details>
                  </div>

                  <div className="flex flex-col gap-2 lg:w-48">
                    <h4 className="text-sm">Cambiar Estado:</h4>
                    {statusOptions.map(status => {
                      const Icon = status.icon;
                      return (
                        <button
                          key={status.value}
                          onClick={() => updateOrderStatus(order.id, status.value)}
                          disabled={order.status === status.value}
                          className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                            order.status === status.value
                              ? `bg-${status.color}-100 text-${status.color}-600 cursor-default`
                              : 'bg-gray-100 hover:bg-gray-200'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          <span>{status.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
