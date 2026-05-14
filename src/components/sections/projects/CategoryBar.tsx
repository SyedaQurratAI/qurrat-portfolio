import React from 'react';
import { motion } from 'framer-motion';
import { Category, CATEGORIES } from '../../../constants/projects';
import { 
  LayoutGrid, 
  Globe, 
  Bot, 
  Palette, 
  Terminal 
} from 'lucide-react';
import Magnetic from '../../Magnetic';

interface CategoryBarProps {
  activeCategory: Category;
  setActiveCategory: (category: Category) => void;
}

const categoryIcons: Record<Category, React.ReactNode> = {
  'All': <LayoutGrid size={18} />,
  'Web Apps': <Globe size={18} />,
  'AI Solutions': <Bot size={18} />,
  'UI/UX Clones': <Palette size={18} />,
  'CLI Tools': <Terminal size={18} />
};

const CategoryBar: React.FC<CategoryBarProps> = ({ activeCategory, setActiveCategory }) => {
  return (
    <div className="flex flex-col mb-12">
      <div className="flex overflow-x-auto pb-4 scrollbar-hide -mx-6 px-6 md:mx-0 md:px-0 md:justify-center">
        <div className="flex space-x-2 md:space-x-3 bg-gray-900/40 p-1.5 rounded-2xl border border-gray-800/50 backdrop-blur-sm min-w-max">
          {CATEGORIES.map((category) => (
            <Magnetic key={category}>
              <button
                onClick={() => setActiveCategory(category)}
                className={`px-4 md:px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 relative whitespace-nowrap flex items-center gap-2 ${
                  activeCategory === category
                    ? 'text-white'
                    : 'text-gray-400 hover:text-cyan-400/80 hover:bg-gray-800/50'
                }`}
              >
                {activeCategory === category && (
                  <motion.div
                    layoutId="activeCategory"
                    className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-cyan-500 rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.3)]"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10 block md:hidden">
                  {categoryIcons[category]}
                </span>
                <span className="relative z-10 hidden md:block">
                  {category}
                </span>
              </button>
            </Magnetic>
          ))}
        </div>
      </div>
      {/* Small label for active category on mobile */}
      <motion.div 
        className="md:hidden text-center mt-2 text-cyan-400 text-xs font-semibold tracking-wider uppercase"
        key={activeCategory}
        initial={{ opacity: 0, y: -5 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {activeCategory}
      </motion.div>
    </div>
  );
};


export default CategoryBar;
