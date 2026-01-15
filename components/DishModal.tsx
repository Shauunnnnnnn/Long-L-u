import React, { useEffect, useState } from 'react';
import { Dish, RecipeData } from '../types';
import { fetchDishDetails } from '../services/geminiService';
import { X, Clock, BarChart, ChefHat, Scroll, Sparkles } from 'lucide-react';
import { ChefChat } from './ChefChat';

interface DishModalProps {
  dish: Dish;
  onClose: () => void;
}

export const DishModal: React.FC<DishModalProps> = ({ dish, onClose }) => {
  const [data, setData] = useState<RecipeData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const loadDetails = async () => {
      try {
        setLoading(true);
        const result = await fetchDishDetails(dish.name);
        if (isMounted) setData(result);
      } catch (err) {
        if (isMounted) setError(true);
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    loadDetails();
    return () => { isMounted = false; };
  }, [dish.name]);

  if (!dish) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div 
        className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      <div className="relative w-full max-w-5xl h-[90vh] bg-rice-paper rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row animate-fadeInUp">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/50 hover:bg-white rounded-full transition-colors backdrop-blur-md"
        >
          <X className="w-6 h-6 text-gray-800" />
        </button>

        {/* Left Side: Image & Chat */}
        <div className="w-full md:w-2/5 h-64 md:h-full relative flex flex-col bg-stone-100">
           <div className="h-64 md:h-1/2 w-full relative">
                <img 
                    src={dish.imageUrl} 
                    alt={dish.name} 
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                    <h2 className="text-3xl font-serif font-bold">{dish.vietnameseName}</h2>
                </div>
           </div>
           
           <div className="hidden md:flex flex-1 p-6 flex-col justify-end bg-stone-100">
                <ChefChat dishName={dish.name} />
           </div>
        </div>

        {/* Right Side: Content */}
        <div className="w-full md:w-3/5 h-full overflow-y-auto p-6 md:p-10 custom-scrollbar bg-rice-paper">
          {loading ? (
            <div className="h-full flex flex-col items-center justify-center space-y-6 text-bamboo-green">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-bamboo-green/30 border-t-bamboo-green rounded-full animate-spin"></div>
                <ChefHat className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-bamboo-green" />
              </div>
              <p className="font-serif text-xl animate-pulse">Summoning the Chef...</p>
            </div>
          ) : error || !data ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <p className="text-red-500 text-lg mb-4">The kitchen is closed (API Error).</p>
              <button 
                onClick={onClose}
                className="px-6 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700"
              >
                Close
              </button>
            </div>
          ) : (
            <div className="space-y-8 animate-fadeIn">
              
              <div className="space-y-4">
                <h1 className="text-4xl font-serif font-bold text-gray-900">{dish.name}</h1>
                <div className="flex flex-wrap gap-4 text-sm font-medium text-gray-600">
                  <div className="flex items-center bg-stone-100 px-3 py-1 rounded-full">
                    <Clock className="w-4 h-4 mr-2 text-bamboo-green" />
                    {data.cookingTime}
                  </div>
                  <div className="flex items-center bg-stone-100 px-3 py-1 rounded-full">
                    <BarChart className="w-4 h-4 mr-2 text-viet-gold" />
                    {data.difficulty}
                  </div>
                  <div className="flex items-center bg-stone-100 px-3 py-1 rounded-full">
                    <Sparkles className="w-4 h-4 mr-2 text-purple-500" />
                    {data.flavorProfile}
                  </div>
                </div>
              </div>

              <div className="prose prose-stone max-w-none">
                <h3 className="flex items-center text-xl font-serif font-bold text-gray-800 mb-3">
                   <Scroll className="w-5 h-5 mr-2 text-bamboo-green" />
                   The Story
                </h3>
                <p className="text-gray-700 leading-relaxed italic border-l-4 border-viet-gold pl-4 bg-yellow-50/50 py-2 rounded-r-lg">
                  {data.history}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-serif font-bold text-gray-800 mb-4 border-b pb-2">Ingredients</h3>
                  <ul className="space-y-2">
                    {data.ingredients.map((ing, i) => (
                      <li key={i} className="flex items-start text-gray-700">
                        <span className="w-2 h-2 mt-2 mr-3 bg-bamboo-green rounded-full flex-shrink-0" />
                        {ing}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-serif font-bold text-gray-800 mb-4 border-b pb-2">Instructions</h3>
                  <ol className="space-y-4">
                    {data.steps.map((step, i) => (
                      <li key={i} className="flex gap-4">
                        <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-stone-100 text-bamboo-green font-bold rounded-full text-sm font-serif">
                          {i + 1}
                        </span>
                        <p className="text-gray-700 mt-1">{step}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
              
              {/* Mobile Chat Display */}
              <div className="md:hidden pt-8 border-t border-gray-200">
                 <ChefChat dishName={dish.name} />
              </div>

            </div>
          )}
        </div>
      </div>
    </div>
  );
};