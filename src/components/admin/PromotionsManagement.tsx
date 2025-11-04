import React, { useState } from 'react';
import { mockPromotions, Promotion } from '../../data/mockData';
import { Plus, Edit2, Trash2, Check, X, Percent } from 'lucide-react';

export function PromotionsManagement() {
  const [promotions, setPromotions] = useState<Promotion[]>(mockPromotions);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState<Partial<Promotion>>({
    name: '',
    description: '',
    discount: 0,
    active: true,
    startDate: new Date(),
    endDate: new Date(),
  });

  const handleEdit = (promotion: Promotion) => {
    setEditingId(promotion.id);
    setFormData(promotion);
  };

  const handleSave = () => {
    if (editingId) {
      setPromotions(promotions.map(promo =>
        promo.id === editingId ? { ...promo, ...formData } as Promotion : promo
      ));
      setEditingId(null);
    }
    resetForm();
  };

  const handleAdd = () => {
    if (!formData.name || !formData.description || !formData.discount) {
      alert('Por favor completa todos los campos');
      return;
    }

    const newPromotion: Promotion = {
      id: `pr${Date.now()}`,
      name: formData.name,
      description: formData.description,
      discount: formData.discount,
      active: formData.active || true,
      startDate: formData.startDate || new Date(),
      endDate: formData.endDate || new Date(),
    };

    setPromotions([...promotions, newPromotion]);
    setShowAddForm(false);
    resetForm();
  };

  const handleDelete = (id: string) => {
    if (confirm('¿Estás seguro de eliminar esta promoción?')) {
      setPromotions(promotions.filter(promo => promo.id !== id));
    }
  };

  const toggleActive = (id: string) => {
    setPromotions(promotions.map(promo =>
      promo.id === id ? { ...promo, active: !promo.active } : promo
    ));
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      discount: 0,
      active: true,
      startDate: new Date(),
      endDate: new Date(),
    });
  };

  const handleCancel = () => {
    setEditingId(null);
    setShowAddForm(false);
    resetForm();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1>Gestión de Promociones</h1>
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg transition-colors"
        >
          <Plus className="w-5 h-5" />
          Agregar Promoción
        </button>
      </div>

      {/* Add/Edit Form */}
      {(showAddForm || editingId) && (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="mb-4">{editingId ? 'Editar' : 'Nueva'} Promoción</h2>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-2">Nombre</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder="Ej: 2x1 en Martes"
                />
              </div>
              <div>
                <label className="block mb-2">Descuento (%)</label>
                <div className="relative">
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={formData.discount}
                    onChange={(e) => setFormData({ ...formData, discount: parseFloat(e.target.value) })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                  <Percent className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>
              </div>
            </div>

            <div>
              <label className="block mb-2">Descripción</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Describe la promoción..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-2">Fecha de inicio</label>
                <input
                  type="date"
                  value={formData.startDate ? new Date(formData.startDate).toISOString().split('T')[0] : ''}
                  onChange={(e) => setFormData({ ...formData, startDate: new Date(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block mb-2">Fecha de fin</label>
                <input
                  type="date"
                  value={formData.endDate ? new Date(formData.endDate).toISOString().split('T')[0] : ''}
                  onChange={(e) => setFormData({ ...formData, endDate: new Date(e.target.value) })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>

            <div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.active}
                  onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                />
                <span>Promoción activa</span>
              </label>
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <button
              onClick={editingId ? handleSave : handleAdd}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition-colors"
            >
              <Check className="w-4 h-4" />
              {editingId ? 'Guardar Cambios' : 'Crear Promoción'}
            </button>
            <button
              onClick={handleCancel}
              className="flex items-center gap-2 bg-gray-200 hover:bg-gray-300 px-6 py-2 rounded-lg transition-colors"
            >
              <X className="w-4 h-4" />
              Cancelar
            </button>
          </div>
        </div>
      )}

      {/* Promotions List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {promotions.map(promotion => (
          <div key={promotion.id} className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3>{promotion.name}</h3>
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    promotion.active
                      ? 'bg-green-100 text-green-600'
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {promotion.active ? 'Activa' : 'Inactiva'}
                  </span>
                </div>
                <p className="text-gray-600 mb-3">{promotion.description}</p>
                <div className="flex items-center gap-2 mb-2">
                  <Percent className="w-5 h-5 text-orange-600" />
                  <span className="text-orange-600">{promotion.discount}% de descuento</span>
                </div>
                <div className="text-sm text-gray-500">
                  <p>Inicio: {new Date(promotion.startDate).toLocaleDateString('es-ES')}</p>
                  <p>Fin: {new Date(promotion.endDate).toLocaleDateString('es-ES')}</p>
                </div>
              </div>
            </div>

            <div className="flex gap-2 pt-4 border-t">
              <button
                onClick={() => toggleActive(promotion.id)}
                className={`flex-1 px-4 py-2 rounded-lg transition-colors ${
                  promotion.active
                    ? 'bg-gray-100 hover:bg-gray-200'
                    : 'bg-green-100 text-green-600 hover:bg-green-200'
                }`}
              >
                {promotion.active ? 'Desactivar' : 'Activar'}
              </button>
              <button
                onClick={() => handleEdit(promotion)}
                className="p-2 text-blue-600 hover:bg-blue-50 rounded"
              >
                <Edit2 className="w-5 h-5" />
              </button>
              <button
                onClick={() => handleDelete(promotion.id)}
                className="p-2 text-red-600 hover:bg-red-50 rounded"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {promotions.length === 0 && (
        <div className="bg-white rounded-lg shadow-sm p-12 text-center">
          <Percent className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-gray-600 mb-2">No hay promociones</h3>
          <p className="text-gray-500">Crea tu primera promoción para atraer clientes</p>
        </div>
      )}
    </div>
  );
}
