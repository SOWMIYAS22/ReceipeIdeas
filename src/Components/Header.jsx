import React from 'react';
import { ChefHat } from 'lucide-react';

const Header = () => {
  return (
    <div className="bg-white shadow-sm border-b border-orange-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ChefHat className="w-8 h-8 sm:w-10 sm:h-10 text-orange-600" />
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800">Recipe Ideas</h1>
              <p className="text-sm sm:text-base text-gray-600 mt-1">Find the perfect meal for your busy schedule</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;