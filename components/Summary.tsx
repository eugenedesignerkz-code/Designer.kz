import React from 'react';
import type { Service, Currency, Rates } from '../types';
import { formatCurrency, convertPrice } from '../utils';

interface SummaryProps {
  selectedServices: Service[];
  baseTotal: number; // Already converted
  totalCost: number; // Already converted
  isRush: boolean;
  currency: Currency;
  rates: Rates | null;
  onConfirmOrder: () => void;
}

export const Summary: React.FC<SummaryProps> = ({ selectedServices, baseTotal, totalCost, isRush, currency, rates, onConfirmOrder }) => {
  const rushFee = totalCost - baseTotal;
  
  if (!rates) return null;

  return (
    <div className="sticky bottom-4 mt-10 p-6 rounded-xl bg-slate-800/80 backdrop-blur-sm border border-slate-700 shadow-2xl animate-fade-in-up">
      <h2 className="text-xl font-bold text-gray-100 mb-4 border-b border-slate-700 pb-3">Выбранные услуги</h2>
      <ul className="space-y-3 mb-5">
        {selectedServices.map(service => (
          <li key={service.id} className="flex justify-between items-center text-slate-300">
            <span>{service.name}</span>
            <span className="font-medium text-slate-400">
              {formatCurrency(convertPrice(service.price, 'RUB', currency, rates), currency)}
            </span>
          </li>
        ))}
      </ul>

      {isRush && baseTotal > 0 && (
        <>
          <div className="border-t border-dashed border-slate-700 pt-4 mt-4 flex justify-between items-center">
            <span className="text-slate-400">Промежуточный итог:</span>
            <span className="font-medium text-slate-400">{formatCurrency(baseTotal, currency)}</span>
          </div>
          <div className="pt-2 flex justify-between items-center">
            <span className="text-slate-300">Наценка за срочность (+50%):</span>
            <span className="font-medium text-cyan-400">{`+ ${formatCurrency(rushFee, currency)}`}</span>
          </div>
        </>
      )}

      <div className="border-t-2 border-slate-600 pt-4 mt-4 flex justify-between items-center">
        <span className="text-2xl font-bold text-gray-100">Итого:</span>
        <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
          {formatCurrency(totalCost, currency)}
        </span>
      </div>
      
      <div className="mt-6">
        <button 
          onClick={onConfirmOrder}
          className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-slate-900 text-lg"
        >
          Оформить заказ
        </button>
      </div>
    </div>
  );
};

// Add a simple animation for the summary appearing
const style = document.createElement('style');
style.innerHTML = `
  @keyframes fade-in-up {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  .animate-fade-in-up {
    animation: fade-in-up 0.5s ease-out forwards;
  }
`;
document.head.appendChild(style);