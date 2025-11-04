import React, { useState } from 'react';
import { mockIngredients, Ingredient } from '../../data/mockData';
import { Search, Filter } from 'lucide-react';

interface IngredientCatalogProps {
  onNavigate: (page: string) => void;
}

const categoryNames = {
  dough: 'Masas',
  sauce: 'Salsas',
  cheeses: 'Quesos',
  meats: 'Carnes',
  vegetables: 'Verduras',
  premium: 'Premium',
};

export function IngredientCatalog({ onNavigate }: IngredientCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredIngredients = mockIngredients.filter(ingredient => {
    const matchesCategory = selectedCategory === 'all' || ingredient.category === selectedCategory;
    const matchesSearch = ingredient.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch && ingredient.available;
  });

  const categories = Object.keys(categoryNames) as Array<keyof typeof categoryNames>;

  return (
    <div className="bg-gray-50">
      <div className="bg-white shadow-sm sticky top-14 z-10">
        <div className="px-4 py-4">
          <h1 className="mb-3 text-xl">Catálogo</h1>
          
          {/* Search Bar */}
          <div className="relative mb-3">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar ingredientes..."
              className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-base"
            />
          </div>

          {/* Category Filter - Horizontal scroll */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-full whitespace-nowrap text-sm transition-all active:scale-95 ${
                selectedCategory === 'all'
                  ? 'bg-orange-600 text-white shadow-md'
                  : 'bg-gray-100'
              }`}
            >
              Todos
            </button>
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full whitespace-nowrap text-sm transition-all active:scale-95 ${
                  selectedCategory === category
                    ? 'bg-orange-600 text-white shadow-md'
                    : 'bg-gray-100'
                }`}
              >
                {categoryNames[category]}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="px-4 py-4 pb-32">
        {categories.map(category => {
          const categoryIngredients = filteredIngredients.filter(i => i.category === category);
          
          if (categoryIngredients.length === 0) return null;

          return (
            <div key={category} className="mb-6">
              <h2 className="mb-3 text-sm">{categoryNames[category]}</h2>
              <div className="grid grid-cols-2 gap-3">
                {categoryIngredients.map(ingredient => (
                  <div
                    key={ingredient.id}
                    className="bg-white rounded-2xl shadow-sm p-3 hover:shadow-md transition-shadow active:scale-98"
                  >
                    <div className="aspect-square bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl mb-2 flex items-center justify-center">
                      <span className="text-3xl">
                        {category === 'meats' && '🥩'}
                        {category === 'cheeses' && '🧀'}
                        {category === 'vegetables' && '🥬'}
                        {category === 'dough' && '🍞'}
                        {category === 'sauce' && '🍅'}
                        {category === 'premium' && '⭐'}
                      </span>
                    </div>
                    <h4 className="mb-0.5 text-sm">{ingredient.name}</h4>
                    <p className="text-orange-600 text-sm">${ingredient.price.toFixed(2)}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}

        {filteredIngredients.length === 0 && (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Filter className="w-8 h-8 text-gray-300" />
            </div>
            <h3 className="mb-2 text-gray-600">No se encontraron ingredientes</h3>
            <p className="text-gray-500 text-sm">Intenta con otro término de búsqueda o categoría</p>
          </div>
        )}
      </div>

      {/* Fixed Bottom Button - Above bottom nav */}
      <div className="fixed bottom-16 left-0 right-0 bg-white border-t border-gray-200 p-4 z-40">
        <button
          onClick={() => onNavigate('builder')}
          className="w-full bg-orange-600 hover:bg-orange-700 active:scale-95 text-white py-3 rounded-full transition-all shadow-lg"
        >
          Construir Mi Pizza
        </button>
      </div>
    </div>
  );
}
