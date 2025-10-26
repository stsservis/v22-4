import React from 'react';
import { useState } from 'react';
import { ServiceRecord } from '../types';
import { formatCurrency, formatDate, cleanPrefixes, getCleanedPhoneNumberForDisplay, formatRawPhoneNumberWithColor, hexToRgba } from '../utils/helpers.tsx';
import { XIcon, CalendarIcon, ChevronDownIcon, ChevronUpIcon } from 'lucide-react';

interface ServiceDetailProps {
  service: ServiceRecord;
  onClose: () => void;
  onEdit: (service: ServiceRecord) => void;
  gradientColors: { color1: string; color2: string };
  overlayColor: string;
}

const ServiceDetail: React.FC<ServiceDetailProps> = ({ service, onClose, onEdit, gradientColors, overlayColor }) => {
  const [showFinancials, setShowFinancials] = useState(false);
  
  const cost = service.cost || service.feeCollected || 0;
  const profit = cost - service.expenses;
  const profitShare = profit * 0.35;
  const remainingAmount = profit - profitShare;

  const handlePhoneClick = () => {
    const rawPhone = service.rawCustomerPhoneInput || service.customerPhone || service.phoneNumber || '';
    const cleanedNumber = getCleanedPhoneNumberForDisplay(rawPhone);
    window.location.href = `tel:${cleanedNumber}`;
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'ongoing': return 'Devam Ediyor';
      case 'workshop': return 'Atölyede';
      case 'completed': return 'Tamamlandı';
      default: return status;
    }
  };

  return (
    <div className="fixed top-[var(--header-height)] left-0 right-0 bottom-0 bg-black/50 z-[1001] p-3 flex items-center justify-center">
      <div 
        className="w-full md:w-[70vw] max-w-screen-md max-h-[calc(100vh-var(--header-height)-24px)] flex flex-col overflow-hidden rounded-xl shadow-2xl border border-zinc-700/50"
        style={{ backgroundColor: hexToRgba(gradientColors.color1, 0.9) }}
      >
        <div 
          className="px-4 py-3 flex items-center justify-between flex-shrink-0 backdrop-blur-md border-b border-zinc-700/50"
          style={{ backgroundColor: hexToRgba(gradientColors.color1, 0.6) }}
        >
          <h2 className="text-xl font-bold text-zinc-100 truncate">Servis Detayları</h2>
          <button
            onClick={onClose}
            className="text-zinc-400 hover:text-zinc-100"
          >
            <XIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain">
          <div className="p-4 space-y-5">
            <div className="backdrop-blur-md rounded-xl shadow-lg border border-white/10 p-3 mb-4">
              <h3 className="text-base font-semibold text-zinc-200 mb-2">İletişim Bilgileri</h3>
              <div className="space-y-2">
                <div>
                  <button
                    onClick={handlePhoneClick}
                    className="w-full text-zinc-100 py-1 text-left"
                  >
                    <span className="text-sm break-all text-left overflow-wrap-anywhere">
                      {formatRawPhoneNumberWithColor(cleanPrefixes(service.rawCustomerPhoneInput || service.customerPhone || service.phoneNumber || ''))}
                    </span>
                  </button>
                </div>
                
                <div className="text-sm">
                  <div className="text-zinc-400 font-medium mb-1">Tarih</div>
                  <span className="text-zinc-100">{service.createdAt ? new Date(service.createdAt).toLocaleDateString('tr-TR') : formatDate(service.date || '')}</span>
                </div>
                
                <div className="text-sm">
                  <div className="text-zinc-400 font-medium mb-1">Durum</div>
                  <span className="text-zinc-100">{getStatusText(service.status)}</span>
                </div>
                
                {service.phoneNumberNote && (
                  <div className="text-sm">
                    <div className="text-zinc-400 font-medium mb-1">Telefon Notu</div>
                    <p className="text-zinc-300 break-words whitespace-pre-wrap leading-snug user-select-text">{cleanPrefixes(service.phoneNumberNote)}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="backdrop-blur-md rounded-xl shadow-lg border border-white/10 p-3 mb-4">
              <h3 className="text-base font-semibold text-zinc-200 mb-2">Adres ve Açıklama</h3>
              <div>
                <div className="text-zinc-300 text-sm break-words whitespace-pre-wrap leading-relaxed user-select-text">
                  {(() => {
                    const address = service.address || service.description || '';
                    return cleanPrefixes(address);
                  })()}
                </div>
              </div>
            </div>

            <div className="backdrop-blur-md rounded-xl shadow-lg border border-white/10 p-3 mb-4">
              <button onClick={() => setShowFinancials(!showFinancials)} className="flex justify-between items-center w-full py-1 focus:outline-none cursor-pointer">
                <div>
                  <h3 className="text-base font-semibold text-zinc-200 cursor-pointer">Finansal Bilgiler</h3>
                </div>
                <div className="flex items-center space-x-2">
                  {showFinancials ? (
                    <ChevronUpIcon className="h-5 w-5 text-zinc-400 transform transition-transform" />
                  ) : (
                    <ChevronDownIcon className="h-5 w-5 text-zinc-400 transform transition-transform" />
                  )}
                </div>
              </button>
              
              {showFinancials && (
                <div className="mt-2 space-y-2">
                  <div className="space-y-2 text-xs text-zinc-100">
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-300">Gelir:</span>
                      <span className="text-green-300 break-words">{formatCurrency(cost)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-300">Gider:</span>
                      <span className="text-red-300 break-words">{formatCurrency(service.expenses)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-300">Net Kâr:</span>
                      <span className={`break-words ${profit >= 0 ? 'text-blue-300' : 'text-red-300'}`}>
                        {formatCurrency(profit)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-zinc-300">Kâr Payı (%35):</span>
                      <span className="text-orange-300 break-words">{formatCurrency(profitShare)}</span>
                    </div>
                    {service.deposit && service.deposit > 0 && (
                      <div className="flex justify-between items-center">
                        <span className="text-zinc-300">Kapora:</span>
                        <span className="text-yellow-300 break-words">{formatCurrency(service.deposit)}</span>
                      </div>
                    )}
                    <div className="flex justify-between items-center border-t border-zinc-700 pt-1">
                      <span className="text-zinc-300">Kalan Tutar:</span>
                      <span className={`break-words ${remainingAmount >= 0 ? 'text-green-300' : 'text-red-300'}`}>
                        {formatCurrency(remainingAmount)}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {(service.partsChanged || service.missingParts) && (
              <div className="backdrop-blur-md rounded-xl shadow-lg border border-white/10 p-3 mb-4">
                <h3 className="text-base font-semibold text-zinc-200 mb-2">Ek Bilgiler</h3>
                <div>
                {service.partsChanged && (
                  <div className="mb-2">
                    <p className="text-sm text-zinc-300 mb-2 font-medium">Değiştirilen Parçalar:</p>
                    <p className="text-zinc-300 text-sm break-words whitespace-pre-wrap user-select-text">
                      {service.partsChanged}
                    </p>
                  </div>
                )}
                {service.missingParts && (
                  <div>
                    <p className="text-sm text-zinc-300 mb-2 font-medium">Eksik Parçalar:</p>
                    <p className="text-zinc-300 text-sm break-words whitespace-pre-wrap user-select-text">
                      {service.missingParts}
                    </p>
                  </div>
                )}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex-shrink-0 px-4 pb-12 pt-6 safe-area-inset-bottom mb-4">
          <div 
            className="backdrop-blur-md border-t border-zinc-700/50 p-4 -mx-4 -mb-4"
            style={{ backgroundColor: hexToRgba(gradientColors.color1, 0.6) }}
          >
          <div className="flex justify-end gap-3">
            <button
              onClick={() => onEdit(service)}
              className="detail-button-primary text-sm"
            >
              Düzenle
            </button>
            <button
              onClick={onClose}
              className="detail-button-secondary text-sm"
            >
              Kapat
            </button>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;