
import React, { useState, useMemo, useEffect } from 'react';
import type { CustomCake, CakeOption, Decoration } from '../types';
import { FLAVORS, SIZES, SHAPES, DECORATIONS } from '../constants';
import { BackIcon, CheckIcon } from './Icons';

interface BuildCakeScreenProps {
  onAddToCart: (item: CustomCake) => void;
  onBack: () => void;
  initialConfig?: Partial<CustomCake> | null;
}

// FIX: Correctly typed OptionButton as a React.FC to resolve the TypeScript error with the 'key' prop and removed unnecessary generics.
interface OptionButtonProps {
  option: CakeOption;
  selected: boolean;
  onSelect: (opt: React.SetStateAction<CakeOption>) => void;
}

const OptionButton: React.FC<OptionButtonProps> = ({ option, selected, onSelect }) => (
  <button
    onClick={() => onSelect(option)}
    className={`relative p-3 w-20 h-20 flex flex-col items-center justify-center rounded-2xl border-2 transition-all text-center ${selected ? 'bg-red-500 text-white border-red-500 shadow-lg' : 'bg-white text-red-900 border-red-200'}`}
  >
    <span className="font-bold text-lg">{option.name}</span>
    <span className="text-xs">${option.price.toFixed(2)}</span>
    {selected && <div className="absolute top-1 right-1 bg-white text-red-500 rounded-full p-0.5"><CheckIcon className="w-3 h-3"/></div>}
  </button>
);

const BuildCakeScreen: React.FC<BuildCakeScreenProps> = ({ onAddToCart, onBack, initialConfig }) => {
  const [flavor, setFlavor] = useState<CakeOption>(FLAVORS[0]);
  const [size, setSize] = useState<CakeOption>(SIZES[1]);
  const [shape, setShape] = useState<CakeOption>(SHAPES[0]);
  const [selectedDecorations, setSelectedDecorations] = useState<Decoration[]>([]);
  const [baseName, setBaseName] = useState('Custom Cake');

  useEffect(() => {
    if (initialConfig) {
      setBaseName(initialConfig.baseName || 'Custom Cake');
      if (initialConfig.flavor) setFlavor(initialConfig.flavor);
      if (initialConfig.size) setSize(initialConfig.size);
      if (initialConfig.shape) setShape(initialConfig.shape);
      if (initialConfig.decorations) setSelectedDecorations(initialConfig.decorations);
    }
  }, [initialConfig]);


  const toggleDecoration = (decoration: Decoration) => {
    setSelectedDecorations(prev =>
      prev.find(d => d.id === decoration.id)
        ? prev.filter(d => d.id !== decoration.id)
        : [...prev, decoration]
    );
  };

  const total = useMemo(() => {
    const decorationsTotal = selectedDecorations.reduce((sum, d) => sum + d.price, 0);
    return flavor.price + size.price + shape.price + decorationsTotal;
  }, [flavor, size, shape, selectedDecorations]);

  const handleSubmit = () => {
    const customCake: CustomCake = { baseName, flavor, size, shape, decorations: selectedDecorations };
    onAddToCart(customCake);
  };

  return (
    <div className="bg-pink-50 min-h-screen">
      <header className="bg-red-200 p-4 sticky top-0 z-10 shadow-md flex items-center">
        <button onClick={onBack} className="text-red-800">
          <BackIcon className="h-6 w-6" />
        </button>
        <h1 className="text-xl font-bold text-red-900 text-center flex-grow">Build your own cake</h1>
      </header>
      
      <main className="p-4 space-y-6 pb-28">
        <div className="text-center">
            <img src="https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Custom Cake" className="w-40 h-40 rounded-full mx-auto shadow-lg border-4 border-white object-cover"/>
            <h2 className="text-2xl font-bold mt-4 text-red-900">{baseName}</h2>
            <p className="text-red-700">Select your flavor below</p>
        </div>

        <section>
          <h3 className="text-lg font-bold text-red-900 mb-3">Flavor</h3>
          <div className="flex justify-around">
            {FLAVORS.map(f => <OptionButton key={f.id} option={f} selected={flavor.id === f.id} onSelect={setFlavor} />)}
          </div>
        </section>

        <section>
          <h3 className="text-lg font-bold text-red-900 mb-3">Size</h3>
          <div className="flex justify-around">
            {SIZES.map(s => <OptionButton key={s.id} option={s} selected={size.id === s.id} onSelect={setSize} />)}
          </div>
        </section>

         <section>
          <h3 className="text-lg font-bold text-red-900 mb-3">Shape</h3>
          <div className="flex justify-around">
            {SHAPES.map(s => <OptionButton key={s.id} option={s} selected={shape.id === s.id} onSelect={setShape} />)}
          </div>
        </section>

        <section>
          <h3 className="text-lg font-bold text-red-900 mb-3">Decorations</h3>
          <div className="grid grid-cols-3 gap-4">
            {DECORATIONS.map(dec => (
              <button 
                key={dec.id} 
                onClick={() => toggleDecoration(dec)}
                className={`relative p-2 flex flex-col items-center bg-white rounded-2xl border-2 transition-all ${selectedDecorations.some(d => d.id === dec.id) ? 'border-red-500' : 'border-red-200'}`}
              >
                <img src={dec.image} alt={dec.name} className="w-16 h-12 rounded-lg object-cover mb-2"/>
                <p className="text-xs text-red-800 text-center h-8">{dec.name}</p>
                <div className="mt-1 bg-red-400 text-white text-xs font-bold px-2 py-0.5 rounded-full">${dec.price.toFixed(2)}</div>
                {selectedDecorations.some(d => d.id === dec.id) && <div className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-0.5"><CheckIcon className="w-3 h-3"/></div>}
              </button>
            ))}
          </div>
        </section>

      </main>

      <footer className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-4 bg-white/80 backdrop-blur-sm border-t border-red-200">
        <button onClick={handleSubmit} className="w-full bg-red-500 text-white font-bold py-4 text-lg rounded-xl shadow-lg hover:bg-red-600 transition-all">
          Add to Cart - ${total.toFixed(2)}
        </button>
      </footer>
    </div>
  );
};

export default BuildCakeScreen;