import React, { useState } from 'react';
import { mockIngredients, Ingredient, Pizza } from '../../data/mockData';
import { useCart } from '../../contexts/CartContext';
import { Plus, Minus, ShoppingCart, ChevronDown, ChevronUp } from 'lucide-react';

interface PizzaBuilderProps {
  onNavigate: (page: string) => void;
}

export function PizzaBuilder({ onNavigate }: PizzaBuilderProps) {
  const { addToCart } = useCart();
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(['dough', 'sauce'])
  );
  
  const [pizzaName, setPizzaName] = useState('');
  const [selectedDough, setSelectedDough] = useState<Ingredient | null>(null);
  const [selectedSauce, setSelectedSauce] = useState<Ingredient | null>(null);
  const [selectedCheese, setSelectedCheese] = useState<Ingredient | null>(null);
  const [selectedMeats, setSelectedMeats] = useState<Ingredient[]>([]);
  const [selectedVegetables, setSelectedVegetables] = useState<Ingredient[]>([]);
  const [selectedPremium, setSelectedPremium] = useState<Ingredient[]>([]);

  const toggleSection = (section: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(section)) {
      newExpanded.delete(section);
    } else {
      newExpanded.add(section);
    }
    setExpandedSections(newExpanded);
  };

  const toggleIngredient = (ingredient: Ingredient, type: 'meats' | 'vegetables' | 'premium') => {
    const selectedArray = type === 'meats' ? selectedMeats : type === 'vegetables' ? selectedVegetables : selectedPremium;
    const setSelected = type === 'meats' ? setSelectedMeats : type === 'vegetables' ? setSelectedVegetables : setSelectedPremium;

    if (selectedArray.find(i => i.id === ingredient.id)) {
      setSelected(selectedArray.filter(i => i.id !== ingredient.id));
    } else {
      setSelected([...selectedArray, ingredient]);
    }
  };

  const calculateTotal = () => {
    let total = 0;
    if (selectedDough) total += selectedDough.price;
    if (selectedSauce) total += selectedSauce.price;
    if (selectedCheese) total += selectedCheese.price;
    selectedMeats.forEach(m => total += m.price);
    selectedVegetables.forEach(v => total += v.price);
    selectedPremium.forEach(p => total += p.price);
    return total;
  };

  const handleAddToCart = () => {
    if (!selectedDough || !selectedSauce) {
      alert('Por favor selecciona masa y salsa');
      return;
    }

    const pizza: Pizza = {
      id: `pizza-${Date.now()}`,
      name: pizzaName || 'Pizza Personalizada',
      dough: selectedDough,
      sauce: selectedSauce,
      cheese: selectedCheese,
      meats: selectedMeats,
      vegetables: selectedVegetables,
      premium: selectedPremium,
      totalPrice: calculateTotal(),
    };

    addToCart(pizza);
    
    // Reset builder
    setPizzaName('');
    setSelectedDough(null);
    setSelectedSauce(null);
    setSelectedCheese(null);
    setSelectedMeats([]);
    setSelectedVegetables([]);
    setSelectedPremium([]);

    alert('Pizza agregada al carrito!');
  };

  const renderIngredientSection = (
    title: string,
    category: string,
    selected: Ingredient | Ingredient[] | null,
    onSelect: (ingredient: Ingredient) => void,
    multiSelect: boolean = false
  ) => {
    const ingredients = mockIngredients.filter(i => i.category === category && i.available);
    const isExpanded = expandedSections.has(category);

    return (
      <div className="bg-white rounded-2xl shadow-sm mb-4 overflow-hidden">
        <button
          onClick={() => toggleSection(category)}
          className="w-full px-4 py-4 flex items-center justify-between hover:bg-gray-50 active:bg-gray-100 transition-colors"
        >
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <h3 className="text-sm">{title}</h3>
            {!multiSelect && selected && (
              <span className="text-xs text-gray-600 truncate">
                • {(selected as Ingredient).name}
              </span>
            )}
            {multiSelect && Array.isArray(selected) && selected.length > 0 && (
              <span className="px-2 py-0.5 bg-orange-100 text-orange-600 rounded-full text-xs flex-shrink-0">
                {selected.length}
              </span>
            )}
          </div>
          {isExpanded ? <ChevronUp className="w-5 h-5 flex-shrink-0" /> : <ChevronDown className="w-5 h-5 flex-shrink-0" />}
        </button>

        {isExpanded && (
          <div className="px-4 pb-4 grid grid-cols-2 gap-3">
            {ingredients.map(ingredient => {
              const isSelected = multiSelect
                ? Array.isArray(selected) && selected.find(i => i.id === ingredient.id)
                : selected && (selected as Ingredient).id === ingredient.id;

              return (
                <button
                  key={ingredient.id}
                  onClick={() => onSelect(ingredient)}
                  className={`p-3 border-2 rounded-xl text-left transition-all active:scale-95 ${
                    isSelected
                      ? 'border-orange-600 bg-orange-50 shadow-sm'
                      : 'border-gray-200 hover:border-orange-300'
                  }`}
                >
                  <div className="flex justify-between items-start mb-1.5">
                    <h4 className="text-sm">{ingredient.name}</h4>
                    {isSelected && (
                      <div className="w-5 h-5 bg-orange-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-white text-xs">✓</span>
                      </div>
                    )}
                  </div>
                  <p className="text-orange-600 text-sm">${ingredient.price.toFixed(2)}</p>
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="bg-gray-50">
      <div className="px-4 py-6">
        <h1 className="mb-4">Construye Tu Pizza</h1>

        {/* Pizza Name */}
        <div className="bg-white rounded-2xl shadow-sm p-4 mb-4">
          <label className="block mb-2 text-sm">Nombre de tu pizza (opcional)</label>
          <input
            type="text"
            value={pizzaName}
            onChange={(e) => setPizzaName(e.target.value)}
            placeholder="Ej: Mi Pizza Especial"
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 text-base"
          />
        </div>

        {/* Dough Selection */}
        {renderIngredientSection('1. Elige tu Masa', 'dough', selectedDough, setSelectedDough)}

        {/* Sauce Selection */}
        {renderIngredientSection('2. Elige tu Salsa', 'sauce', selectedSauce, setSelectedSauce)}

        {/* Cheese Selection */}
        {renderIngredientSection('3. Elige tu Queso (opcional)', 'cheeses', selectedCheese, setSelectedCheese)}

        {/* Meats Selection */}
        {renderIngredientSection(
          '4. Agrega Carnes',
          'meats',
          selectedMeats,
          (ingredient) => toggleIngredient(ingredient, 'meats'),
          true
        )}

        {/* Vegetables Selection */}
        {renderIngredientSection(
          '5. Agrega Verduras',
          'vegetables',
          selectedVegetables,
          (ingredient) => toggleIngredient(ingredient, 'vegetables'),
          true
        )}

        {/* Premium Selection */}
        {renderIngredientSection(
          '6. Ingredientes Premium',
          'premium',
          selectedPremium,
          (ingredient) => toggleIngredient(ingredient, 'premium'),
          true
        )}

        {/* Summary */}
        <div className="bg-white rounded-2xl shadow-sm p-4 mb-4">
          <h3 className="mb-3">Resumen de tu Pizza</h3>
          <div className="space-y-2.5 mb-3">
            {selectedDough && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-700">Masa: {selectedDough.name}</span>
                <span className="text-gray-900">${selectedDough.price.toFixed(2)}</span>
              </div>
            )}
            {selectedSauce && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-700">Salsa: {selectedSauce.name}</span>
                <span className="text-gray-900">${selectedSauce.price.toFixed(2)}</span>
              </div>
            )}
            {selectedCheese && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-700">Queso: {selectedCheese.name}</span>
                <span className="text-gray-900">${selectedCheese.price.toFixed(2)}</span>
              </div>
            )}
            {selectedMeats.map(meat => (
              <div key={meat.id} className="flex justify-between text-sm">
                <span className="text-gray-700">{meat.name}</span>
                <span className="text-gray-900">${meat.price.toFixed(2)}</span>
              </div>
            ))}
            {selectedVegetables.map(veg => (
              <div key={veg.id} className="flex justify-between text-sm">
                <span className="text-gray-700">{veg.name}</span>
                <span className="text-gray-900">${veg.price.toFixed(2)}</span>
              </div>
            ))}
            {selectedPremium.map(prem => (
              <div key={prem.id} className="flex justify-between text-sm">
                <span className="text-gray-700">{prem.name}</span>
                <span className="text-gray-900">${prem.price.toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="border-t pt-3">
            <div className="flex justify-between">
              <strong>Total</strong>
              <strong className="text-orange-600">${calculateTotal().toFixed(2)}</strong>
            </div>
          </div>
        </div>

        {/* Spacer for bottom nav */}
        <div className="h-24"></div>
      </div>

      {/* Fixed Bottom Bar - Adjusted for bottom nav */}
      <div className="fixed bottom-16 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg z-40">
        <div className="flex gap-3">
          <button
            onClick={() => onNavigate('cart')}
            className="px-5 py-3 border-2 border-orange-600 text-orange-600 rounded-full hover:bg-orange-50 transition-all active:scale-95 flex items-center gap-2"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
          <button
            onClick={handleAddToCart}
            className="flex-1 bg-orange-600 hover:bg-orange-700 active:scale-95 text-white py-3 rounded-full transition-all shadow-lg"
          >
            Agregar - ${calculateTotal().toFixed(2)}
          </button>
        </div>
      </div>
    </div>
  );
}
