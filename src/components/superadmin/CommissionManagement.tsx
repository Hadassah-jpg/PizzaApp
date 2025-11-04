import React, { useState } from 'react';
import { mockOrders } from '../../data/mockData';
import { Percent, DollarSign, TrendingUp, Settings } from 'lucide-react';

interface CommissionRate {
  id: string;
  name: string;
  rate: number; // percentage
  type: 'stripe' | 'delivery' | 'platform';
  description: string;
}

export function CommissionManagement() {
  const [commissionRates, setCommissionRates] = useState<CommissionRate[]>([
    {
      id: 'stripe',
      name: 'Comisión Stripe',
      rate: 2.9,
      type: 'stripe',
      description: 'Comisión por procesamiento de pagos con tarjeta',
    },
    {
      id: 'delivery',
      name: 'Comisión Delivery',
      rate: 15,
      type: 'delivery',
      description: 'Porcentaje para servicio de entrega',
    },
    {
      id: 'platform',
      name: 'Comisión Plataforma',
      rate: 10,
      type: 'platform',
      description: 'Comisión de la plataforma por uso del sistema',
    },
  ]);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState<number>(0);

  const totalRevenue = mockOrders.reduce((sum, order) => sum + order.total, 0);
  const cardRevenue = mockOrders
    .filter(o => o.paymentMethod === 'card')
    .reduce((sum, o) => sum + o.total, 0);

  const calculateCommission = (type: 'stripe' | 'delivery' | 'platform') => {
    const rate = commissionRates.find(r => r.type === type);
    if (!rate) return 0;

    if (type === 'stripe') {
      return cardRevenue * (rate.rate / 100);
    }
    return totalRevenue * (rate.rate / 100);
  };

  const handleEdit = (commission: CommissionRate) => {
    setEditingId(commission.id);
    setEditValue(commission.rate);
  };

  const handleSave = (id: string) => {
    setCommissionRates(commissionRates.map(c =>
      c.id === id ? { ...c, rate: editValue } : c
    ));
    setEditingId(null);
  };

  const stripeCommission = calculateCommission('stripe');
  const deliveryCommission = calculateCommission('delivery');
  const platformCommission = calculateCommission('platform');
  const totalCommissions = stripeCommission + deliveryCommission + platformCommission;
  const netRevenue = totalRevenue - totalCommissions;

  return (
    <div className="space-y-6">
      <h1>Gestión de Comisiones</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Ingresos Brutos</span>
            <DollarSign className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-green-600">${totalRevenue.toFixed(2)}</p>
          <p className="text-sm text-gray-500">Total recaudado</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Total Comisiones</span>
            <Percent className="w-5 h-5 text-red-600" />
          </div>
          <p className="text-red-600">${totalCommissions.toFixed(2)}</p>
          <p className="text-sm text-gray-500">
            {((totalCommissions / totalRevenue) * 100).toFixed(1)}% del total
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Ingresos Netos</span>
            <TrendingUp className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-blue-600">${netRevenue.toFixed(2)}</p>
          <p className="text-sm text-gray-500">Después de comisiones</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Margen Neto</span>
            <span className="text-2xl">📊</span>
          </div>
          <p className="text-purple-600">
            {((netRevenue / totalRevenue) * 100).toFixed(1)}%
          </p>
          <p className="text-sm text-gray-500">Margen después de comisiones</p>
        </div>
      </div>

      {/* Commission Settings */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center gap-2 mb-6">
          <Settings className="w-6 h-6 text-gray-600" />
          <h2>Configuración de Comisiones</h2>
        </div>

        <div className="space-y-4">
          {commissionRates.map(commission => {
            const amount = calculateCommission(commission.type);
            const isEditing = editingId === commission.id;

            return (
              <div key={commission.id} className="border-l-4 border-orange-600 pl-6 pr-4 py-4 bg-gray-50 rounded-r-lg">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="mb-1">{commission.name}</h3>
                    <p className="text-gray-600 text-sm">{commission.description}</p>
                  </div>
                  <div className="text-right">
                    {isEditing ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          step="0.1"
                          min="0"
                          max="100"
                          value={editValue}
                          onChange={(e) => setEditValue(parseFloat(e.target.value))}
                          className="w-20 px-3 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
                        />
                        <span>%</span>
                        <button
                          onClick={() => handleSave(commission.id)}
                          className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
                        >
                          Guardar
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
                        >
                          Cancelar
                        </button>
                      </div>
                    ) : (
                      <>
                        <p className="text-orange-600 mb-1">{commission.rate}%</p>
                        <button
                          onClick={() => handleEdit(commission)}
                          className="text-sm text-blue-600 hover:text-blue-700"
                        >
                          Editar
                        </button>
                      </>
                    )}
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 text-sm">
                  <div className="bg-white p-3 rounded">
                    <p className="text-gray-600 mb-1">Base de cálculo</p>
                    <p>
                      ${commission.type === 'stripe' ? cardRevenue.toFixed(2) : totalRevenue.toFixed(2)}
                    </p>
                  </div>
                  <div className="bg-white p-3 rounded">
                    <p className="text-gray-600 mb-1">Comisión generada</p>
                    <p className="text-red-600">${amount.toFixed(2)}</p>
                  </div>
                  <div className="bg-white p-3 rounded">
                    <p className="text-gray-600 mb-1">Transacciones</p>
                    <p>
                      {commission.type === 'stripe'
                        ? mockOrders.filter(o => o.paymentMethod === 'card').length
                        : mockOrders.length
                      } pedidos
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Commission Breakdown */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="mb-4">Desglose de Comisiones</h2>
        <div className="space-y-3">
          <div className="flex justify-between items-center p-4 bg-red-50 rounded-lg">
            <span>Comisión Stripe (pagos con tarjeta)</span>
            <span className="text-red-600">-${stripeCommission.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center p-4 bg-red-50 rounded-lg">
            <span>Comisión Delivery</span>
            <span className="text-red-600">-${deliveryCommission.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center p-4 bg-red-50 rounded-lg">
            <span>Comisión Plataforma</span>
            <span className="text-red-600">-${platformCommission.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center p-4 bg-gray-100 rounded-lg border-t-2 border-gray-300">
            <strong>Total Comisiones</strong>
            <strong className="text-red-600">-${totalCommissions.toFixed(2)}</strong>
          </div>
          <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg border-t-2 border-green-300">
            <strong>Ingresos Netos</strong>
            <strong className="text-green-600">${netRevenue.toFixed(2)}</strong>
          </div>
        </div>
      </div>

      {/* Visual Breakdown */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h2 className="mb-4">Distribución Visual</h2>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between mb-2">
              <span>Ingresos Netos</span>
              <span className="text-green-600">${netRevenue.toFixed(2)} ({((netRevenue / totalRevenue) * 100).toFixed(1)}%)</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="bg-green-600 h-4 rounded-full"
                style={{ width: `${(netRevenue / totalRevenue) * 100}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <span>Comisión Stripe</span>
              <span className="text-red-600">${stripeCommission.toFixed(2)} ({((stripeCommission / totalRevenue) * 100).toFixed(1)}%)</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="bg-red-600 h-4 rounded-full"
                style={{ width: `${(stripeCommission / totalRevenue) * 100}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <span>Comisión Delivery</span>
              <span className="text-orange-600">${deliveryCommission.toFixed(2)} ({((deliveryCommission / totalRevenue) * 100).toFixed(1)}%)</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="bg-orange-600 h-4 rounded-full"
                style={{ width: `${(deliveryCommission / totalRevenue) * 100}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <span>Comisión Plataforma</span>
              <span className="text-purple-600">${platformCommission.toFixed(2)} ({((platformCommission / totalRevenue) * 100).toFixed(1)}%)</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="bg-purple-600 h-4 rounded-full"
                style={{ width: `${(platformCommission / totalRevenue) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
