import React from 'react';
import type { Service, Currency, Rates } from '../types';
import { formatCurrency, convertPrice } from '../utils';

// FIX: Moved icon components from constants.ts to this .tsx file to resolve JSX parsing errors.
export const LogoIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
  </svg>
);

export const BrandingIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.17 48.17 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
  </svg>
);

export const LandingPageIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75" />
  </svg>
);

export const WebsiteIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-.778.099-1.533.284-2.253" />
  </svg>
);

export const SocialMediaIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 0 1-6.364 0 4.5 4.5 0 0 1 0-6.364l6.364-6.364a4.5 4.5 0 0 1 6.364 6.364l-6.364 6.364Zm-4.242-4.242a.75.75 0 0 0-1.06 1.06l4.242 4.243a.75.75 0 0 0 1.06-1.06l-4.242-4.243Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8.25c-1.121 0-2.14.437-2.895 1.182-.755.745-1.182 1.774-1.182 2.895s.427 2.15 1.182 2.895c.755.745 1.774 1.182 2.895 1.182s2.15-.427 2.895-1.182c.745-.755 1.182-1.774 1.182-2.895s-.437-2.15-1.182-2.895A4.083 4.083 0 0 0 12 8.25Z" />
  </svg>
);

export const PresentationIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 0 1-1.125-1.125V6.375m1.125 13.125A1.125 1.125 0 0 0 4.5 18.375h15A1.125 1.125 0 0 0 20.625 19.5m-17.25 0h17.25m-17.25 0h17.25M4.5 6.375v12m15-12v12m-1.125-1.125H5.625m13.875 0c.621 0 1.125-.504 1.125-1.125V4.125c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3 3 3.504 3 4.125v13.125c0 .621.504 1.125 1.125 1.125h14.625Z" />
  </svg>
);

export const IllustrationIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
  </svg>
);

interface ServiceCardProps {
  service: Service;
  isSelected: boolean;
  onSelect: (service: Service) => void;
  currency: Currency;
  rates: Rates | null;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, isSelected, onSelect, currency, rates }) => {
  const { icon: Icon } = service;

  const cardClasses = `
    p-5 rounded-xl border-2 transition-all duration-300 ease-in-out 
    flex items-center gap-5 w-full text-left group
    focus:outline-none focus:ring-2 focus:ring-offset-2
    focus:ring-offset-slate-900 focus:ring-cyan-500
    ${isSelected 
      ? 'bg-slate-700/50 border-cyan-500 shadow-lg shadow-cyan-500/10' 
      : 'bg-slate-800 border-slate-700 hover:border-slate-500 hover:-translate-y-1'
    }
  `;

  const displayedPrice = rates
    ? formatCurrency(convertPrice(service.price, 'RUB', currency, rates), currency)
    : '...';

  return (
    <button
      onClick={() => onSelect(service)}
      aria-pressed={isSelected}
      aria-label={`Select ${service.name}`}
      className={cardClasses}
    >
      <div
        className={`
          flex-shrink-0 w-14 h-14 rounded-full transition-all duration-300 ease-in-out
          flex items-center justify-center
          ${isSelected
            ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/30'
            : 'bg-slate-700 text-cyan-400 group-hover:bg-slate-600'
          }
        `}
      >
        <Icon className="w-7 h-7" />
      </div>

      <div className="flex-grow">
        <h3 className="text-lg font-semibold text-gray-100">{service.name}</h3>
        <p className="text-cyan-400 font-semibold mt-1">
          {displayedPrice}
        </p>
        <p className="text-sm text-slate-400 mt-2">{service.description}</p>
      </div>
    </button>
  );
};