import React from 'react';
import { mockOrders, mockUsers, mockIngredients } from '../../data/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Users, Pizza, ShoppingBag, TrendingUp } from 'lucide-react';

export function UsageStatistics() {
  const totalUsers = mockUsers.filter(u => u.role === 'customer').length;
  const totalOrders = mockOrders.length;
  const totalPizzas = mockOrders.reduce((sum, order) => sum + order.pizzas.length, 0);
  const totalRevenue = mockOrders.reduce((sum, order) => sum + order.total, 0);

  // Calculate most used ingredients
  const ingredientUsage: Record<string, number> = {};
  mockOrders.forEach(order => {
    order.pizzas.forEach(pizza => {
      [pizza.dough, pizza.sauce, pizza.cheese, ...pizza.meats, ...pizza.vegetables, ...pizza.premium]
        .filter(Boolean)
        .forEach(ingredient => {
          if (ingredient) {
            ingredientUsage[ingredient.name] = (ingredientUsage[ingredient.name] || 0) + 1;
          }
        });
    });
  });

  const topIngredients = Object.entries(ingredientUsage)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([name, count]) => ({ name, count }));

  // Order status distribution
  const statusDistribution = [
    { name: 'Recibido', value: mockOrders.filter(o => o.status === 'received').length },
    { name: 'Preparando', value: mockOrders.filter(o => o.status === 'preparing').length },
    { name: 'Listo', value: mockOrders.filter(o => o.status === 'ready').length },
    { name: 'Entregado', value: mockOrders.filter(o => o.status === 'delivered').length },
  ];

  const COLORS = ['#3b82f6', '#eab308', '#22c55e', '#6b7280'];

  return (
    <div className="space-y-6">
      <h1>Estadísticas de Uso</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Total Usuarios</span>
            <Users className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-blue-600">{totalUsers}</p>
          <p className="text-sm text-gray-500">Clientes registrados</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Pizzas Creadas</span>
            <Pizza className="w-5 h-5 text-orange-600" />
          </div>
          <p className="text-orange-600">{totalPizzas}</p>
          <p className="text-sm text-gray-500">Total personalizadas</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Pedidos Totales</span>
            <ShoppingBag className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-green-600">{totalOrders}</p>
          <p className="text-sm text-gray-500">Órdenes procesadas</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Ingresos Totales</span>
            <TrendingUp className="w-5 h-5 text-purple-600" />
          </div>
          <p className="text-purple-600">${totalRevenue.toFixed(2)}</p>
          <p className="text-sm text-gray-500">Todos los tiempos</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Ingredients Chart */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="mb-6">Ingredientes Más Usados</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topIngredients} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" width={100} />
              <Tooltip />
              <Bar dataKey="count" fill="#ea580c" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Order Status Distribution */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="mb-6">Distribución de Estados</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {statusDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Usage Metrics */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="mb-4">Métricas de Uso</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border-l-4 border-blue-600 pl-4">
            <p className="text-gray-600 mb-1">Promedio pizzas por pedido</p>
            <p className="text-blue-600">{(totalPizzas / totalOrders).toFixed(2)}</p>
          </div>
          <div className="border-l-4 border-orange-600 pl-4">
            <p className="text-gray-600 mb-1">Ticket promedio</p>
            <p className="text-orange-600">${(totalRevenue / totalOrders).toFixed(2)}</p>
          </div>
          <div className="border-l-4 border-green-600 pl-4">
            <p className="text-gray-600 mb-1">Pedidos por usuario</p>
            <p className="text-green-600">{(totalOrders / totalUsers).toFixed(2)}</p>
          </div>
        </div>
      </div>

      {/* User Activity Table */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="mb-4">Actividad de Usuarios</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4">Usuario</th>
                <th className="text-left py-3 px-4">Email</th>
                <th className="text-left py-3 px-4">Pedidos</th>
                <th className="text-left py-3 px-4">Total Gastado</th>
              </tr>
            </thead>
            <tbody>
              {mockUsers.filter(u => u.role === 'customer').map(user => {
                const userOrders = mockOrders.filter(o => o.customerId === user.id);
                const totalSpent = userOrders.reduce((sum, o) => sum + o.total, 0);
                
                return (
                  <tr key={user.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">{user.name}</td>
                    <td className="py-3 px-4">{user.email}</td>
                    <td className="py-3 px-4">{userOrders.length}</td>
                    <td className="py-3 px-4 text-orange-600">${totalSpent.toFixed(2)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
