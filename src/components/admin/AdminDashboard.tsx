import React, { useState } from 'react';
import { mockOrders, generateMockSalesData } from '../../data/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { DollarSign, ShoppingBag, TrendingUp, Users } from 'lucide-react';

export function AdminDashboard() {
  const [timeRange, setTimeRange] = useState<'day' | 'week' | 'month'>('day');

  const salesData = generateMockSalesData(
    timeRange === 'day' ? 7 : timeRange === 'week' ? 30 : 90
  );

  const todayOrders = mockOrders.filter(order => {
    const today = new Date().toDateString();
    return new Date(order.createdAt).toDateString() === today;
  });

  const totalRevenue = mockOrders.reduce((sum, order) => sum + order.total, 0);
  const averageOrder = totalRevenue / mockOrders.length || 0;

  return (
    <div className="px-4 py-6 space-y-4">
      <h1 className="text-xl">Dashboard de Ventas</h1>

      {/* Stats Cards - Mobile optimized grid */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white rounded-2xl shadow-sm p-4">
          <div className="flex items-center justify-between mb-1">
            <span className="text-gray-600 text-xs">Hoy</span>
            <DollarSign className="w-4 h-4 text-green-600" />
          </div>
          <p className="text-green-600 text-lg">
            ${todayOrders.reduce((sum, o) => sum + o.total, 0).toFixed(2)}
          </p>
          <p className="text-xs text-gray-500">{todayOrders.length} pedidos</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-4">
          <div className="flex items-center justify-between mb-1">
            <span className="text-gray-600 text-xs">Pedidos</span>
            <ShoppingBag className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-blue-600 text-lg">{mockOrders.length}</p>
          <p className="text-xs text-gray-500">Total</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-4">
          <div className="flex items-center justify-between mb-1">
            <span className="text-gray-600 text-xs">Ingresos</span>
            <TrendingUp className="w-4 h-4 text-orange-600" />
          </div>
          <p className="text-orange-600 text-lg">${totalRevenue.toFixed(2)}</p>
          <p className="text-xs text-gray-500">Total</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-4">
          <div className="flex items-center justify-between mb-1">
            <span className="text-gray-600 text-xs">Promedio</span>
            <Users className="w-4 h-4 text-purple-600" />
          </div>
          <p className="text-purple-600 text-lg">${averageOrder.toFixed(2)}</p>
          <p className="text-xs text-gray-500">Por pedido</p>
        </div>
      </div>

      {/* Sales Chart - Mobile optimized */}
      <div className="bg-white rounded-2xl shadow-sm p-4">
        <div className="mb-4">
          <h2 className="mb-3 text-sm">Historial de Ventas</h2>
          <div className="flex gap-2">
            <button
              onClick={() => setTimeRange('day')}
              className={`px-3 py-1.5 rounded-full text-xs transition-all active:scale-95 ${
                timeRange === 'day'
                  ? 'bg-orange-600 text-white'
                  : 'bg-gray-100'
              }`}
            >
              Día
            </button>
            <button
              onClick={() => setTimeRange('week')}
              className={`px-3 py-1.5 rounded-full text-xs transition-all active:scale-95 ${
                timeRange === 'week'
                  ? 'bg-orange-600 text-white'
                  : 'bg-gray-100'
              }`}
            >
              Semana
            </button>
            <button
              onClick={() => setTimeRange('month')}
              className={`px-3 py-1.5 rounded-full text-xs transition-all active:scale-95 ${
                timeRange === 'month'
                  ? 'bg-orange-600 text-white'
                  : 'bg-gray-100'
              }`}
            >
              Mes
            </button>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={salesData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" style={{ fontSize: 10 }} />
            <YAxis style={{ fontSize: 10 }} />
            <Tooltip />
            <Line type="monotone" dataKey="revenue" stroke="#ea580c" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Orders Chart - Mobile optimized */}
      <div className="bg-white rounded-2xl shadow-sm p-4">
        <h2 className="mb-4 text-sm">Pedidos por Día</h2>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={salesData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" style={{ fontSize: 10 }} />
            <YAxis style={{ fontSize: 10 }} />
            <Tooltip />
            <Bar dataKey="sales" fill="#ea580c" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Orders Summary - Mobile optimized */}
      <div className="bg-white rounded-2xl shadow-sm p-4 mb-20">
        <h2 className="mb-3 text-sm">Pedidos Recientes</h2>
        <div className="space-y-2">
          {mockOrders.slice(0, 5).map(order => (
            <div key={order.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
              <div className="flex-1 min-w-0 mr-2">
                <div className="text-xs text-gray-500">#{order.id}</div>
                <div className="text-xs text-gray-700 truncate">{order.customerName}</div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className={`px-2 py-0.5 rounded-full text-xs ${
                  order.status === 'delivered' ? 'bg-gray-100 text-gray-600' :
                  order.status === 'ready' ? 'bg-green-100 text-green-600' :
                  order.status === 'preparing' ? 'bg-yellow-100 text-yellow-600' :
                  'bg-blue-100 text-blue-600'
                }`}>
                  {order.status === 'delivered' ? '✓' :
                   order.status === 'ready' ? '✓' :
                   order.status === 'preparing' ? '🔥' : '📝'}
                </span>
                <span className="text-sm">${order.total.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
