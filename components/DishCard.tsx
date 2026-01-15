import React from 'react';
import { Dish } from '../types';
import { ArrowRight, Utensils } from 'lucide-react';

interface DishCardProps {
  dish: Dish;
  onClick: (dish: Dish) => void;
}

export const DishCard: React.FC<DishCardProps> = ({ dish, onClick }) => {
  return (
    <div 
      className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer transform hover:-translate-y-1"
      onClick={() => onClick(dish)}
    >
      <div className="relative h-48 sm:h-64 overflow-hidden">
        <img 
          src={dish.imageUrl} 
          alt={dish.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[20%] group-hover:grayscale-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />
        <div className="absolute bottom-4 left-4 text-white">
          <p className="text-sm font-medium tracking-wider uppercase text-viet-gold mb-1">Vietnam</p>
          <h3 className="text-2xl font-serif font-bold">{dish.vietnameseName}</h3>
        </div>
      </div>
      
      <div className="p-6">
        <h4 className="text-xl font-bold text-gray-800 mb-2">{dish.name}</h4>
        <p className="text-gray-600 mb-4 line-clamp-2">{dish.shortDescription}</p>
        
        <div className="flex items-center text-bamboo-green font-semibold group-hover:text-emerald-700 transition-colors">
          <span>Discover Recipe</span>
          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>

      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
        <Utensils className="w-5 h-5 text-bamboo-green" />
      </div>
    </div>
  );
};