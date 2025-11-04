import React, { useState } from 'react';
import { mockOrders } from '../../data/mockData';
import { Pizza, Download, Filter } from 'lucide-react';

export function PizzaReports() {
  const [dateFilter, setDateFilter] = useState<'all' | 'today' | 'week' | 'month'>('all');

  const filterOrders = () => {
    const now = new Date();
    
    return mockOrders.filter(order => {
      const orderDate = new Date(order.createdAt);
      
      switch (dateFilter) {
        case 'today':
          return orderDate.toDateString() === now.toDateString();
        case 'week':
          const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          return orderDate >= weekAgo;
        case 'month':
          const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
          return orderDate >= monthAgo;
        default:
          return true;
      }
    });
  };

  const filteredOrders = filterOrders();
  const allPizzas = filteredOrders.flatMap(order => 
    order.pizzas.map(pizza => ({
      ...pizza,
      orderId: order.id,
      orderDate: order.createdAt,
      customerName: order.customerName,
    }))
  );

  // Calculate ingredient frequency
  const ingredientStats: Record<string, { count: number; revenue: number }> = {};
  
  allPizzas.forEach(pizza => {
    [pizza.dough, pizza.sauce, pizza.cheese, ...pizza.meats, ...pizza.vegetables, ...pizza.premium]
      .filter(Boolean)
      .forEach(ingredient => {
        if (ingredient) {
          if (!ingredientStats[ingredient.name]) {
            ingredientStats[ingredient.name] = { count: 0, revenue: 0 };
          }
          ingredientStats[ingredient.name].count++;
          ingredientStats[ingredient.name].revenue += ingredient.price;
        }
      });
  });

  const sortedIngredients = Object.entries(ingredientStats)
    .sort((a, b) => b[1].count - a[1].count);

  const handleExport = () => {
    const csvContent = [
      ['Pizza', 'Pedido', 'Cliente', 'Fecha', 'Precio', 'Ingredientes'].join(','),
      ...allPizzas.map(pizza => [
        `"${pizza.name || 'Pizza Personalizada'}"`,
        pizza.orderId,
        `"${pizza.customerName}"`,
        new Date(pizza.orderDate).toLocaleDateString('es-ES'),
        pizza.totalPrice.toFixed(2),
        `"${[pizza.dough.name, pizza.sauce.name, pizza.cheese?.name, 
          ...pizza.meats.map(m => m.name), 
          ...pizza.vegetables.map(v => v.name),
          ...pizza.premium.map(p => p.name)
        ].filter(Boolean).join(', ')}"`,
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `reporte-pizzas-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1>Reporte de Pizzas Generadas</h1>
        <button
          onClick={handleExport}
          className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition-colors"
        >
          <Download className="w-5 h-5" />
          Exportar CSV
        </button>
      </div>

      {/* Filter */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-3">
          <Filter className="w-5 h-5 text-gray-600" />
          <span className="text-gray-600">Filtrar por:</span>
          <div className="flex gap-2">
            <button
              onClick={() => setDateFilter('all')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                dateFilter === 'all' ? 'bg-orange-600 text-white' : 'bg-gray-100 hover:bg-gray-200'
              }`}
            >
              Todos
            </button>
            <button
              onClick={() => setDateFilter('today')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                dateFilter === 'today' ? 'bg-orange-600 text-white' : 'bg-gray-100 hover:bg-gray-200'
              }`}
            >
              Hoy
            </button>
            <button
              onClick={() => setDateFilter('week')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                dateFilter === 'week' ? 'bg-orange-600 text-white' : 'bg-gray-100 hover:bg-gray-200'
              }`}
            >
              Última Semana
            </button>
            <button
              onClick={() => setDateFilter('month')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                dateFilter === 'month' ? 'bg-orange-600 text-white' : 'bg-gray-100 hover:bg-gray-200'
              }`}
            >
              Último Mes
            </button>
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Total Pizzas</span>
            <Pizza className="w-5 h-5 text-orange-600" />
          </div>
          <p className="text-orange-600">{allPizzas.length}</p>
          <p className="text-sm text-gray-500">Generadas en el periodo</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Ingresos</span>
            <span className="text-2xl">💰</span>
          </div>
          <p className="text-green-600">
            ${allPizzas.reduce((sum, p) => sum + p.totalPrice, 0).toFixed(2)}
          </p>
          <p className="text-sm text-gray-500">Total en pizzas</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Precio Promedio</span>
            <span className="text-2xl">📊</span>
          </div>
          <p className="text-blue-600">
            ${(allPizzas.reduce((sum, p) => sum + p.totalPrice, 0) / allPizzas.length || 0).toFixed(2)}
          </p>
          <p className="text-sm text-gray-500">Por pizza</p>
        </div>
      </div>

      {/* Ingredient Statistics */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="mb-4">Estadísticas de Ingredientes</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4">Ingrediente</th>
                <th className="text-left py-3 px-4">Veces Usado</th>
                <th className="text-left py-3 px-4">Ingresos Generados</th>
                <th className="text-left py-3 px-4">Porcentaje</th>
              </tr>
            </thead>
            <tbody>
              {sortedIngredients.map(([name, stats]) => (
                <tr key={name} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">{name}</td>
                  <td className="py-3 px-4">{stats.count}</td>
                  <td className="py-3 px-4 text-green-600">${stats.revenue.toFixed(2)}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[200px]">
                        <div
                          className="bg-orange-600 h-2 rounded-full"
                          style={{ width: `${(stats.count / allPizzas.length) * 100}%` }}
                        />
                      </div>
                      <span className="text-sm text-gray-600">
                        {((stats.count / allPizzas.length) * 100).toFixed(1)}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pizzas List */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="mb-4">Lista de Pizzas ({allPizzas.length})</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4">Nombre</th>
                <th className="text-left py-3 px-4">Cliente</th>
                <th className="text-left py-3 px-4">Fecha</th>
                <th className="text-left py-3 px-4">Precio</th>
                <th className="text-left py-3 px-4">Ingredientes</th>
              </tr>
            </thead>
            <tbody>
              {allPizzas.map((pizza, index) => (
                <tr key={`${pizza.orderId}-${index}`} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">{pizza.name || 'Pizza Personalizada'}</td>
                  <td className="py-3 px-4">{pizza.customerName}</td>
                  <td className="py-3 px-4">
                    {new Date(pizza.orderDate).toLocaleDateString('es-ES')}
                  </td>
                  <td className="py-3 px-4 text-orange-600">${pizza.totalPrice.toFixed(2)}</td>
                  <td className="py-3 px-4">
                    <details>
                      <summary className="cursor-pointer text-blue-600 hover:text-blue-700">
                        Ver ingredientes
                      </summary>
                      <ul className="mt-2 pl-4 space-y-1 text-sm text-gray-600">
                        <li>• {pizza.dough.name}</li>
                        <li>• {pizza.sauce.name}</li>
                        {pizza.cheese && <li>• {pizza.cheese.name}</li>}
                        {pizza.meats.map(m => <li key={m.id}>• {m.name}</li>)}
                        {pizza.vegetables.map(v => <li key={v.id}>• {v.name}</li>)}
                        {pizza.premium.map(p => <li key={p.id}>• {p.name}</li>)}
                      </ul>
                    </details>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
