import React, { useState } from 'react';
import { mockIngredients, Ingredient } from '../../data/mockData';
import { Plus, Edit2, Trash2, Check, X } from 'lucide-react';

const categoryNames = {
  dough: 'Masa',
  sauce: 'Salsa',
  cheeses: 'Queso',
  meats: 'Carne',
  vegetables: 'Verdura',
  premium: 'Premium',
};

export function IngredientsManagement() {
  const [ingredients, setIngredients] = useState<Ingredient[]>(mockIngredients);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState<Partial<Ingredient>>({
    name: '',
    category: 'meats',
    price: 0,
    available: true,
  });

  const handleEdit = (ingredient: Ingredient) => {
    setEditingId(ingredient.id);
    setFormData(ingredient);
  };

  const handleSave = () => {
    if (editingId) {
      setIngredients(ingredients.map(ing =>
        ing.id === editingId ? { ...ing, ...formData } as Ingredient : ing
      ));
      setEditingId(null);
    }
    setFormData({ name: '', category: 'meats', price: 0, available: true });
  };

  const handleAdd = () => {
    if (!formData.name || !formData.price) {
      alert('Por favor completa todos los campos');
      return;
    }

    const newIngredient: Ingredient = {
      id: `new-${Date.now()}`,
      name: formData.name,
      category: formData.category as Ingredient['category'],
      price: formData.price,
      available: formData.available || true,
    };

    setIngredients([...ingredients, newIngredient]);
    setFormData({ name: '', category: 'meats', price: 0, available: true });
    setShowAddForm(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('¿Estás seguro de eliminar este ingrediente?')) {
      setIngredients(ingredients.filter(ing => ing.id !== id));
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setShowAddForm(false);
    setFormData({ name: '', category: 'meats', price: 0, available: true });
  };

  const categories = Object.keys(categoryNames) as Array<keyof typeof categoryNames>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1>Gestión de Ingredientes</h1>
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-lg transition-colors"
        >
          <Plus className="w-5 h-5" />
          Agregar Ingrediente
        </button>
      </div>

      {/* Add Form */}
      {showAddForm && (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="mb-4">Nuevo Ingrediente</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
            <div>
              <label className="block mb-2">Nombre</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="Nombre del ingrediente"
              />
            </div>
            <div>
              <label className="block mb-2">Categoría</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value as Ingredient['category'] })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{categoryNames[cat]}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block mb-2">Precio ($)</label>
              <input
                type="number"
                step="0.5"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div>
              <label className="block mb-2">Estado</label>
              <label className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.available}
                  onChange={(e) => setFormData({ ...formData, available: e.target.checked })}
                />
                <span>Disponible</span>
              </label>
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleAdd}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition-colors"
            >
              <Check className="w-4 h-4" />
              Guardar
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

      {/* Ingredients List by Category */}
      {categories.map(category => {
        const categoryIngredients = ingredients.filter(ing => ing.category === category);
        
        if (categoryIngredients.length === 0) return null;

        return (
          <div key={category} className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="mb-4">{categoryNames[category]}s</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4">Nombre</th>
                    <th className="text-left py-3 px-4">Precio</th>
                    <th className="text-left py-3 px-4">Estado</th>
                    <th className="text-right py-3 px-4">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {categoryIngredients.map(ingredient => (
                    <tr key={ingredient.id} className="border-b hover:bg-gray-50">
                      {editingId === ingredient.id ? (
                        <>
                          <td className="py-3 px-4">
                            <input
                              type="text"
                              value={formData.name}
                              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                              className="w-full px-3 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
                            />
                          </td>
                          <td className="py-3 px-4">
                            <input
                              type="number"
                              step="0.5"
                              value={formData.price}
                              onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                              className="w-24 px-3 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-orange-500"
                            />
                          </td>
                          <td className="py-3 px-4">
                            <label className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={formData.available}
                                onChange={(e) => setFormData({ ...formData, available: e.target.checked })}
                              />
                              <span>Disponible</span>
                            </label>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex justify-end gap-2">
                              <button
                                onClick={handleSave}
                                className="p-2 text-green-600 hover:bg-green-50 rounded"
                              >
                                <Check className="w-4 h-4" />
                              </button>
                              <button
                                onClick={handleCancel}
                                className="p-2 text-gray-600 hover:bg-gray-100 rounded"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </>
                      ) : (
                        <>
                          <td className="py-3 px-4">{ingredient.name}</td>
                          <td className="py-3 px-4">${ingredient.price.toFixed(2)}</td>
                          <td className="py-3 px-4">
                            <span className={`px-3 py-1 rounded-full text-sm ${
                              ingredient.available
                                ? 'bg-green-100 text-green-600'
                                : 'bg-red-100 text-red-600'
                            }`}>
                              {ingredient.available ? 'Disponible' : 'No disponible'}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex justify-end gap-2">
                              <button
                                onClick={() => handleEdit(ingredient)}
                                className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDelete(ingredient.id)}
                                className="p-2 text-red-600 hover:bg-red-50 rounded"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}
    </div>
  );
}
