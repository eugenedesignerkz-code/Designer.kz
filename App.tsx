import React, { useState, useMemo, useEffect } from 'react';
import { ServiceCard } from './components/ServiceCard';
import { Summary } from './components/Summary';
import { OrderFormModal } from './components/OrderFormModal';
import { DESIGN_SERVICES } from './constants';
import type { Service, Currency, Rates } from './types';
import { convertPrice } from './utils';

const App: React.FC = () => {
  const [selectedServices, setSelectedServices] = useState<Map<string, Service>>(new Map());
  const [isRush, setIsRush] = useState(false);
  const [currency, setCurrency] = useState<Currency>('KZT');
  const [rates, setRates] = useState<Rates | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isFormVisible, setIsFormVisible] = useState(false);

  useEffect(() => {
    const fetchRates = async () => {
      try {
        const date = new Date().toLocaleDateString('ru-RU').split('.').reverse().join('-'); // YYYY-MM-DD
        const formattedDate = new Date(date).toLocaleDateString('ru-RU'); // DD.MM.YYYY
        // Using a proxy to bypass CORS issues when fetching from a browser
        const response = await fetch(`https://api.allorigins.win/get?url=${encodeURIComponent(`https://nationalbank.kz/rss/get_rates.cfm?fdate=${formattedDate}`)}`);
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        const xmlText = data.contents;
        
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(xmlText, "application/xml");
        const items = xmlDoc.getElementsByTagName('item');
        
        const newRates: Rates = { KZT: 1 };
        for (let i = 0; i < items.length; i++) {
          const title = items[i].getElementsByTagName('title')[0].textContent;
          const description = items[i].getElementsByTagName('description')[0].textContent;
          if (title && description && (title === 'RUB' || title === 'USD')) {
            newRates[title] = parseFloat(description);
          }
        }
        
        if (!newRates.RUB || !newRates.USD) {
            throw new Error("Не удалось загрузить курсы валют RUB или USD.");
        }

        setRates(newRates);
      } catch (err) {
        console.error("Failed to fetch rates:", err);
        setError('Не удалось загрузить курсы валют. Цены будут отображаться в рублях.');
        setCurrency('RUB'); // Fallback to RUB
        setRates({ RUB: 1, KZT: 0, USD: 0 }); // Provide fallback rates
      } finally {
        setIsLoading(false);
      }
    };

    fetchRates();
  }, []);

  const handleSelectService = (service: Service) => {
    setSelectedServices(prev => {
      const newMap = new Map(prev);
      if (newMap.has(service.id)) {
        newMap.delete(service.id);
      } else {
        newMap.set(service.id, service);
      }
      return newMap;
    });
  };

  const { baseTotal, totalCost } = useMemo(() => {
    const base = Array.from(selectedServices.values()).reduce((sum, service) => sum + service.price, 0);
    const totalInRub = isRush ? base * 1.5 : base;
    if (!rates) {
        return { baseTotal: 0, totalCost: 0 };
    }
    return { 
        baseTotal: convertPrice(base, 'RUB', currency, rates), 
        totalCost: convertPrice(totalInRub, 'RUB', currency, rates)
    };
  }, [selectedServices, isRush, currency, rates]);

  const CurrencySwitcher: React.FC = () => (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-3 my-8 flex items-center justify-center space-x-2">
      {(['KZT', 'RUB', 'USD'] as Currency[]).map((c) => (
        <button
          key={c}
          onClick={() => !isLoading && !error && setCurrency(c)}
          disabled={isLoading || !!error}
          className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-slate-900 ${
            currency === c 
              ? 'bg-cyan-500 text-white' 
              : 'bg-slate-700 hover:bg-slate-600 text-slate-300'
          } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {c}
        </button>
      ))}
    </div>
  );

  return (
    <>
      <div className="min-h-screen bg-slate-900 text-gray-200 font-sans">
        <div className="container mx-auto px-4 py-8 max-w-2xl">
          <header className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 mb-2">
              Калькулятор дизайнера
            </h1>
            <p className="text-lg text-slate-400">
              Выберите услуги, чтобы рассчитать примерную стоимость проекта.
            </p>
          </header>
          
          <CurrencySwitcher />

          {isLoading && <p className="text-center text-cyan-400">Загрузка актуальных курсов валют...</p>}
          {error && <p className="text-center text-red-400 bg-red-900/50 p-3 rounded-lg">{error}</p>}
          
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 my-8 flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-gray-100">Срочный заказ?</h3>
              <p className="text-sm text-slate-400">Готовность в течение 1-2 дней (+50% к стоимости)</p>
            </div>
            <button
              onClick={() => setIsRush(!isRush)}
              role="switch"
              aria-checked={isRush}
              className={`${
                isRush ? 'bg-cyan-500' : 'bg-slate-700'
              } relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-slate-900`}
            >
              <span
                aria-hidden="true"
                className={`${
                  isRush ? 'translate-x-5' : 'translate-x-0'
                } pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`}
              />
            </button>
          </div>

          <main>
            <div className="grid grid-cols-1 gap-6">
              {DESIGN_SERVICES.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  isSelected={selectedServices.has(service.id)}
                  onSelect={handleSelectService}
                  currency={currency}
                  rates={rates}
                />
              ))}
            </div>
          </main>
          
          {selectedServices.size > 0 && !isLoading && (
            <Summary 
              selectedServices={Array.from(selectedServices.values())} 
              baseTotal={baseTotal}
              totalCost={totalCost} 
              isRush={isRush}
              currency={currency}
              rates={rates}
              onConfirmOrder={() => setIsFormVisible(true)}
            />
          )}

          <footer className="text-center mt-12 text-slate-500 text-sm">
            <p>Цены являются ориентировочными и могут меняться в зависимости от сложности проекта.</p>
          </footer>
        </div>
      </div>
      {isFormVisible && (
        <OrderFormModal
          onClose={() => setIsFormVisible(false)}
          order={{
            services: Array.from(selectedServices.values()),
            baseTotal,
            totalCost,
            isRush,
            currency
          }}
          rates={rates}
        />
      )}
    </>
  );
};

export default App;