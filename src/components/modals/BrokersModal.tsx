import React, { useState, useMemo } from 'react';
import { ExnessLogo, MetaQuotesLogo } from '../common/Logos';

export interface BrokerOption {
  id: string;
  name: string;
  shortName: string;
  logoType: 'exness' | 'metaquotes';
  defaultServer: string;
  servers: string[];
}

const BROKERS_LIST: BrokerOption[] = [
  {
    id: 'exness',
    name: 'Exness Technologies Ltd',
    shortName: 'Exness',
    logoType: 'exness',
    defaultServer: 'Exness-MT5Trial15',
    servers: ['Exness-MT5Trial15', 'Exness-MT5Trial16', 'Exness-MT5Real35', 'Exness-MT5Real33'],
  },
  {
    id: 'metaquotes',
    name: 'MetaQuotes Ltd.',
    shortName: 'MetaQuotes',
    logoType: 'metaquotes',
    defaultServer: 'MetaQuotes-Demo',
    servers: ['MetaQuotes-Demo'],
  },
];

interface BrokersModalProps {
  open: boolean;
  onClose: () => void;
  onSelectBroker: (broker: BrokerOption) => void;
}

export const BrokersModal: React.FC<BrokersModalProps> = ({
  open,
  onClose,
  onSelectBroker,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [notice, setNotice] = useState<string | null>(null);

  const filteredBrokers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return BROKERS_LIST;
    return BROKERS_LIST.filter(
      (b) =>
        b.name.toLowerCase().includes(q) ||
        b.shortName.toLowerCase().includes(q) ||
        b.servers.some((s) => s.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  if (!open) return null;

  const showTempNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 2600);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#000000] text-white flex flex-col select-none animate-fadeIn">
      {/* Top Header */}
      <header className="h-14 px-3 flex items-center justify-between bg-[#000000] shrink-0">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            aria-label="رجوع"
            className="w-10 h-10 flex items-center justify-center text-white hover:bg-white/10 rounded-full cursor-pointer"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-6 h-6"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
          <h1 className="text-[19px] font-medium text-white">الوسطاء</h1>
        </div>

        <button
          type="button"
          onClick={() => showTempNotice('امسح رمز QR الخاص بالوسيط للاتصال السريع')}
          aria-label="مسح QR"
          className="w-10 h-10 flex items-center justify-center text-white hover:bg-white/10 rounded-full cursor-pointer"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
            <path d="M3 3h8v8H3V3zm2 2v4h4V5H5zm8-2h8v8h-8V3zm2 2v4h4V5h-4zM3 13h8v8H3v-8zm2 2v4h4v-4H5zm13-2h3v2h-3v-2zm-5 0h2v4h-2v-4zm5 4h3v4h-3v-4zm-2-2h2v2h-2v-2zm-3 4h2v2h-2v-2z" />
          </svg>
        </button>
      </header>

      {/* Search Bar */}
      <div className="px-4 py-2.5 border-b border-[#2a2d35] flex items-center gap-3 shrink-0">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-5 h-5 text-[#cfd8dc] shrink-0"
        >
          <circle cx="11" cy="11" r="7" />
          <line x1="20" y1="20" x2="16.2" y2="16.2" />
        </svg>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="أعثر على وسيط"
          className="flex-1 bg-transparent text-white placeholder-[#8e959e] text-[17px] outline-none text-right"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            aria-label="مسح البحث"
            className="text-[#8e959e] hover:text-white text-sm px-1 cursor-pointer"
          >
            ✕
          </button>
        )}
      </div>

      {/* Brokers List */}
      <div className="shrink-0">
        {filteredBrokers.map((broker) => (
          <div
            key={broker.id}
            onClick={() => onSelectBroker(broker)}
            className="px-3.5 py-3 border-b border-[#24272e] flex items-center justify-between gap-3 hover:bg-white/5 active:bg-white/10 cursor-pointer transition-colors"
          >
            <div className="flex items-center gap-3.5 min-w-0 flex-1">
              <div className="shrink-0">
                {broker.logoType === 'exness' ? (
                  <ExnessLogo className="w-11 h-11 rounded-none" />
                ) : (
                  <MetaQuotesLogo className="w-11 h-11" />
                )}
              </div>
              <div className="min-w-0 flex-1 text-right">
                <div className="text-[17px] font-bold text-white leading-tight truncate">
                  {broker.name}
                </div>
                <div className="text-[14px] text-[#3588e8] mt-0.5 leading-tight truncate">
                  {broker.shortName}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showTempNotice(`${broker.name} · ${broker.servers.join(' / ')}`);
              }}
              aria-label="معلومات الوسيط"
              className="p-1.5 text-[#8e959e] hover:text-white rounded-full cursor-pointer shrink-0"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="w-6 h-6">
                <circle cx="12" cy="12" r="9.5" />
                <line x1="12" y1="11" x2="12" y2="16.5" strokeLinecap="round" />
                <circle cx="12" cy="7.8" r="1" fill="currentColor" stroke="none" />
              </svg>
            </button>
          </div>
        ))}
      </div>

      {/* Center Search Prompt & Regulatory Disclaimer */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center overflow-y-auto">
        <svg viewBox="0 0 88 72" fill="none" className="w-24 h-20 text-[#9ea6b0]">
          <circle cx="29" cy="29" r="17" stroke="currentColor" strokeWidth="7" />
          <line x1="16" y1="42" x2="5" y2="53" stroke="currentColor" strokeWidth="7.5" strokeLinecap="round" />
          <rect x="55" y="12" width="24" height="7" rx="1" fill="currentColor" />
          <rect x="55" y="29" width="24" height="7" rx="1" fill="currentColor" />
          <rect x="44" y="46" width="35" height="7" rx="1" fill="currentColor" />
        </svg>

        <h2 className="text-[20px] font-normal text-[#9ea6b0] mt-5">
          استخدم البحث للعثور على شركة
        </h2>

        <p className="text-[13.5px] text-[#7c838d] leading-relaxed mt-3 max-w-[330px]">
          قد يشتمل التطبيق على شركات وساطة قد لا تكون خاضعة للتنظيم في بلدك. توخي الحذر والمسؤولية قبل فتح حساب مع أي شركة وساطة.
        </p>

        {notice && (
          <div className="mt-4 bg-[#1a1d24] border border-[#3588e8] text-white text-xs px-4 py-2 rounded-xl shadow-lg">
            {notice}
          </div>
        )}
      </div>

      {/* Bottom Link */}
      <div className="pb-5 pt-2 px-4 text-center shrink-0">
        <button
          type="button"
          onClick={() => showTempNotice('استخدم حقل البحث أعلاه للعثور على اسم الشركة أو الخادم')}
          className="text-[15px] text-white font-normal hover:underline cursor-pointer"
        >
          لا يمكن العثور على الوسيط الخاص بك؟
        </button>
      </div>
    </div>
  );
};
