import React, { useState } from 'react';
import { mockOrders, generateMockSalesData } from '../../data/mockData';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { DollarSign, CreditCard, Wallet, Download } from 'lucide-react';

export function PaymentReports() {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('month');

  const totalRevenue = mockOrders.reduce((sum, order) => sum + order.total, 0);
  const cardPayments = mockOrders.filter(o => o.paymentMethod === 'card');
  const cashPayments = mockOrders.filter(o => o.paymentMethod === 'cash');
  
  const cardRevenue = cardPayments.reduce((sum, o) => sum + o.total, 0);
  const cashRevenue = cashPayments.reduce((sum, o) => sum + o.total, 0);

  const salesData = generateMockSalesData(
    timeRange === 'week' ? 7 : timeRange === 'month' ? 30 : 365
  );

  const paymentMethodData = [
    { method: 'Tarjeta', amount: cardRevenue, count: cardPayments.length },
    { method: 'Efectivo', amount: cashRevenue, count: cashPayments.length },
  ];

  const handleExportReport = () => {
    const csvContent = [
      ['Método de Pago', 'Cantidad de Transacciones', 'Total Recaudado'].join(','),
      ...paymentMethodData.map(item => [
        item.method,
        item.count,
        item.amount.toFixed(2),
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `reporte-pagos-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1>Reporte de Montos a Cobrar</h1>
        <button
          onClick={handleExportReport}
          className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg transition-colors"
        >
          <Download className="w-5 h-5" />
          Exportar Reporte
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Ingresos Totales</span>
            <DollarSign className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-green-600">${totalRevenue.toFixed(2)}</p>
          <p className="text-sm text-gray-500">{mockOrders.length} transacciones</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Pagos con Tarjeta</span>
            <CreditCard className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-blue-600">${cardRevenue.toFixed(2)}</p>
          <p className="text-sm text-gray-500">
            {cardPayments.length} pedidos ({((cardPayments.length / mockOrders.length) * 100).toFixed(1)}%)
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Pagos en Efectivo</span>
            <Wallet className="w-5 h-5 text-orange-600" />
          </div>
          <p className="text-orange-600">${cashRevenue.toFixed(2)}</p>
          <p className="text-sm text-gray-500">
            {cashPayments.length} pedidos ({((cashPayments.length / mockOrders.length) * 100).toFixed(1)}%)
          </p>
        </div>
      </div>

      {/* Revenue Trend */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex justify-between items-center mb-6">
          <h2>Tendencia de Ingresos</h2>
          <div className="flex gap-2">
            <button
              onClick={() => setTimeRange('week')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                timeRange === 'week' ? 'bg-orange-600 text-white' : 'bg-gray-100 hover:bg-gray-200'
              }`}
            >
              Semana
            </button>
            <button
              onClick={() => setTimeRange('month')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                timeRange === 'month' ? 'bg-orange-600 text-white' : 'bg-gray-100 hover:bg-gray-200'
              }`}
            >
              Mes
            </button>
            <button
              onClick={() => setTimeRange('year')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                timeRange === 'year' ? 'bg-orange-600 text-white' : 'bg-gray-100 hover:bg-gray-200'
              }`}
            >
              Año
            </button>
          </div>
        </div>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={salesData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="revenue" stroke="#22c55e" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Payment Methods Comparison */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="mb-6">Comparación de Métodos de Pago</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={paymentMethodData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="method" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="amount" fill="#ea580c" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Detailed Breakdown */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="mb-4">Desglose Detallado</h2>
        <div className="space-y-4">
          {/* Card Payments */}
          <div className="border-l-4 border-blue-600 pl-4">
            <div className="flex justify-between items-center mb-2">
              <h3 className="flex items-center gap-2">
                <CreditCard className="w-5 h-5" />
                Pagos con Tarjeta (Stripe)
              </h3>
              <span className="text-blue-600">${cardRevenue.toFixed(2)}</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
              <div>
                <p>Transacciones: {cardPayments.length}</p>
              </div>
              <div>
                <p>Ticket promedio: ${(cardRevenue / cardPayments.length || 0).toFixed(2)}</p>
              </div>
              <div>
                <p>Comisión estimada (2.9%): ${(cardRevenue * 0.029).toFixed(2)}</p>
              </div>
            </div>
          </div>

          {/* Cash Payments */}
          <div className="border-l-4 border-orange-600 pl-4">
            <div className="flex justify-between items-center mb-2">
              <h3 className="flex items-center gap-2">
                <Wallet className="w-5 h-5" />
                Pagos en Efectivo
              </h3>
              <span className="text-orange-600">${cashRevenue.toFixed(2)}</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
              <div>
                <p>Transacciones: {cashPayments.length}</p>
              </div>
              <div>
                <p>Ticket promedio: ${(cashRevenue / cashPayments.length || 0).toFixed(2)}</p>
              </div>
              <div>
                <p>Sin comisiones bancarias</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="mb-4">Transacciones Recientes</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4">ID Pedido</th>
                <th className="text-left py-3 px-4">Cliente</th>
                <th className="text-left py-3 px-4">Fecha</th>
                <th className="text-left py-3 px-4">Método</th>
                <th className="text-left py-3 px-4">Monto</th>
                <th className="text-left py-3 px-4">Estado</th>
              </tr>
            </thead>
            <tbody>
              {mockOrders.slice(0, 10).map(order => (
                <tr key={order.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4">#{order.id}</td>
                  <td className="py-3 px-4">{order.customerName}</td>
                  <td className="py-3 px-4">
                    {new Date(order.createdAt).toLocaleDateString('es-ES')}
                  </td>
                  <td className="py-3 px-4">
                    <span className={`flex items-center gap-2 ${
                      order.paymentMethod === 'card' ? 'text-blue-600' : 'text-orange-600'
                    }`}>
                      {order.paymentMethod === 'card' ? (
                        <CreditCard className="w-4 h-4" />
                      ) : (
                        <Wallet className="w-4 h-4" />
                      )}
                      {order.paymentMethod === 'card' ? 'Tarjeta' : 'Efectivo'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-green-600">${order.total.toFixed(2)}</td>
                  <td className="py-3 px-4">
                    <span className={`px-3 py-1 rounded-full text-sm ${
                      order.status === 'delivered' ? 'bg-gray-100 text-gray-600' :
                      order.status === 'ready' ? 'bg-green-100 text-green-600' :
                      order.status === 'preparing' ? 'bg-yellow-100 text-yellow-600' :
                      'bg-blue-100 text-blue-600'
                    }`}>
                      {order.status}
                    </span>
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
