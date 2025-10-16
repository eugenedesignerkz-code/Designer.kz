import React, { useState, useEffect, useCallback } from 'react';
import type { Service, Currency, Rates } from '../types';
import { formatCurrency } from '../utils';

interface OrderFormModalProps {
  onClose: () => void;
  order: {
    services: Service[];
    baseTotal: number;
    totalCost: number;
    isRush: boolean;
    currency: Currency;
  };
  rates: Rates | null;
}

export const OrderFormModal: React.FC<OrderFormModalProps> = ({ onClose, order, rates }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const handleEsc = useCallback((event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      onClose();
    }
  }, [onClose]);

  useEffect(() => {
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('keydown', handleEsc);
    };
  }, [handleEsc]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !rates) return;

    const servicesList = order.services.map(s => `- ${s.name}`).join('\n');
    const rushFee = order.totalCost - order.baseTotal;

    let summaryText = '';
    if (order.isRush) {
      summaryText = `
Промежуточный итог: ${formatCurrency(order.baseTotal, order.currency)}
Наценка за срочность: + ${formatCurrency(rushFee, order.currency)}`;
    }

    const message = `
Здравствуйте!

Хочу сделать заказ на следующие услуги:
${servicesList}
${summaryText}
*Итого: ${formatCurrency(order.totalCost, order.currency)}*

Мои данные:
Имя: ${name}
Телефон: ${phone}
    `;

    const whatsappNumber = '77012040571';
    const encodedMessage = encodeURIComponent(message.trim());
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div 
        className="bg-slate-800 border border-slate-700 rounded-xl shadow-2xl p-6 md:p-8 w-full max-w-md animate-slide-in-up"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 id="modal-title" className="text-2xl font-bold text-gray-100">Оформление заказа</h2>
          <button onClick={onClose} aria-label="Close" className="text-slate-400 hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-1">Ваше имя</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
              placeholder="Иван"
            />
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-slate-300 mb-1">Номер телефона</label>
            <input
              type="tel"
              id="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="w-full bg-slate-700 border border-slate-600 rounded-md py-2 px-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500"
              placeholder="+7 (___) ___-__-__"
            />
          </div>
          <div className="pt-4">
            <button 
              type="submit"
              disabled={!name || !phone}
              className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-slate-800 disabled:bg-slate-600 disabled:cursor-not-allowed"
            >
              Отправить в WhatsApp
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};


const style = document.createElement('style');
style.innerHTML = `
  @keyframes fade-in {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes slide-in-up {
    from { transform: translateY(20px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
  }
  .animate-fade-in {
    animation: fade-in 0.3s ease-out forwards;
  }
  .animate-slide-in-up {
    animation: slide-in-up 0.4s ease-out forwards;
  }
`;
document.head.appendChild(style);