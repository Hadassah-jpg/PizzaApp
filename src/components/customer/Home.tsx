import React from 'react';
import { Pizza, ChefHat, Clock, Award } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export function Home({ onNavigate }: HomeProps) {
  return (
    <div className="bg-white">
      {/* Hero Section - Mobile optimized */}
      <div className="relative h-[350px] overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1705079895550-60f462c08461?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaXp6YSUyMG1hcmdoZXJpdGElMjBmb29kfGVufDF8fHx8MTc2MjI0MzE3MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Delicious pizza"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/40 flex items-center justify-center">
          <div className="text-center text-white px-6">
            <h1 className="mb-3">Crea Tu Pizza Perfecta</h1>
            <p className="mb-6 text-sm">
              Ingredientes premium y diseño personalizado
            </p>
            <button
              onClick={() => onNavigate('builder')}
              className="bg-orange-600 hover:bg-orange-700 active:scale-95 text-white px-8 py-3 rounded-full shadow-lg transition-all"
            >
              Construir Mi Pizza
            </button>
          </div>
        </div>
      </div>

      {/* Features Section - Mobile optimized */}
      <div className="px-4 py-8">
        <div className="space-y-6">
          <div className="flex gap-4 items-start">
            <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center flex-shrink-0">
              <Pizza className="w-7 h-7 text-orange-600" />
            </div>
            <div>
              <h3 className="mb-1">Personalización Total</h3>
              <p className="text-gray-600 text-sm">
                Elige cada ingrediente para crear tu pizza única
              </p>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center flex-shrink-0">
              <ChefHat className="w-7 h-7 text-orange-600" />
            </div>
            <div>
              <h3 className="mb-1">Ingredientes Premium</h3>
              <p className="text-gray-600 text-sm">
                Selección cuidadosa de los mejores ingredientes frescos
              </p>
            </div>
          </div>

          <div className="flex gap-4 items-start">
            <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center flex-shrink-0">
              <Clock className="w-7 h-7 text-orange-600" />
            </div>
            <div>
              <h3 className="mb-1">Entrega Rápida</h3>
              <p className="text-gray-600 text-sm">
                Tu pizza lista en minutos, seguimiento en tiempo real
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* How it Works - Mobile optimized */}
      <div className="bg-gray-50 py-8">
        <div className="px-4">
          <h2 className="text-center mb-8">Cómo Funciona</h2>
          <div className="space-y-6">
            <div className="flex gap-4 items-center">
              <div className="w-12 h-12 bg-orange-600 text-white rounded-full flex items-center justify-center flex-shrink-0">
                1
              </div>
              <div>
                <h4 className="mb-1">Elige la Masa</h4>
                <p className="text-gray-600 text-sm">Tradicional, delgada, integral o sin gluten</p>
              </div>
            </div>

            <div className="flex gap-4 items-center">
              <div className="w-12 h-12 bg-orange-600 text-white rounded-full flex items-center justify-center flex-shrink-0">
                2
              </div>
              <div>
                <h4 className="mb-1">Selecciona Salsa</h4>
                <p className="text-gray-600 text-sm">Tomate, BBQ, Alfredo o Pesto</p>
              </div>
            </div>

            <div className="flex gap-4 items-center">
              <div className="w-12 h-12 bg-orange-600 text-white rounded-full flex items-center justify-center flex-shrink-0">
                3
              </div>
              <div>
                <h4 className="mb-1">Agrega Ingredientes</h4>
                <p className="text-gray-600 text-sm">Carnes, quesos, vegetales y premium</p>
              </div>
            </div>

            <div className="flex gap-4 items-center">
              <div className="w-12 h-12 bg-orange-600 text-white rounded-full flex items-center justify-center flex-shrink-0">
                4
              </div>
              <div>
                <h4 className="mb-1">Ordena y Disfruta</h4>
                <p className="text-gray-600 text-sm">Paga y recibe tu pizza caliente</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section - Mobile optimized */}
      <div className="px-4 py-12 text-center">
        <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Award className="w-8 h-8 text-orange-600" />
        </div>
        <h2 className="mb-3">¿Listo para Empezar?</h2>
        <p className="mb-6 text-gray-600 text-sm px-4">
          Únete a miles de clientes satisfechos y crea tu pizza perfecta hoy
        </p>
        <button
          onClick={() => onNavigate('builder')}
          className="bg-orange-600 hover:bg-orange-700 active:scale-95 text-white px-8 py-3 rounded-full shadow-lg transition-all"
        >
          Comenzar Ahora
        </button>
      </div>
    </div>
  );
}
