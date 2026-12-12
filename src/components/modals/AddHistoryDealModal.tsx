import React, { useState, useEffect, useMemo } from 'react';
import { useTrading, calculateDealProfit } from '../../context/TradingContext';

export const AddHistoryDealModal: React.FC = () => {
  const {
    addHistoryDealModalOpen,
    setAddHistoryDealModalOpen,
    quotes,
    activeAccount,
    addCustomHistoryDeal,
  } = useTrading();

  const [symbol, setSymbol] = useState<string>('XAUUSDm');
  const [symbolDropdownOpen, setSymbolDropdownOpen] = useState<boolean>(false);
  const [symbolSearch, setSymbolSearch] = useState<string>('');
  const [tradeType, setTradeType] = useState<'buy' | 'sell'>('buy');
  const [lots, setLots] = useState<string>('0.01');
  const [openPrice, setOpenPrice] = useState<string>('');
  const [closePrice, setClosePrice] = useState<string>('');
  const [dateStr, setDateStr] = useState<string>('');
  const [timeStr, setTimeStr] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (addHistoryDealModalOpen) {
      setSymbol(quotes.find((q) => q.symbol === 'XAUUSDm')?.symbol || quotes[0]?.symbol || 'XAUUSDm');
      setSymbolDropdownOpen(false);
      setSymbolSearch('');
      setTradeType('buy');
      setLots('0.01');
      setOpenPrice('');
      setClosePrice('');
      setDateStr('');
      setTimeStr('');
      setError(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [addHistoryDealModalOpen]);

  const selectedQuote = useMemo(
    () => quotes.find((q) => q.symbol === symbol) || quotes[0],
    [quotes, symbol]
  );

  const filteredQuotes = useMemo(() => {
    const q = symbolSearch.trim().toLowerCase();
    if (!q) return quotes;
    return quotes.filter(
      (item) =>
        item.symbol.toLowerCase().includes(q) ||
        item.name.toLowerCase().includes(q)
    );
  }, [quotes, symbolSearch]);

  if (!addHistoryDealModalOpen) return null;

  const parsedLots = parseFloat(lots);
  const parsedOpen = parseFloat(openPrice);
  const parsedClose = parseFloat(closePrice);

  const validInputs =
    !isNaN(parsedLots) &&
    parsedLots > 0 &&
    !isNaN(parsedOpen) &&
    parsedOpen > 0 &&
    !isNaN(parsedClose) &&
    parsedClose > 0;

  const estimatedProfit = validInputs
    ? calculateDealProfit(symbol, tradeType, parsedOpen, parsedClose, parsedLots, quotes)
    : 0;

  const nextBalance = parseFloat((activeAccount.balance + estimatedProfit).toFixed(2));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!symbol) {
      setError('الرجاء اختيار رمز العملة أو الأصل');
      return;
    }
    if (isNaN(parsedLots) || parsedLots <= 0) {
      setError('الرجاء إدخال حجم لوت صحيح أكبر من صفر');
      return;
    }
    if (isNaN(parsedOpen) || parsedOpen <= 0) {
      setError('الرجاء إدخال سعر الدخول بشكل صحيح');
      return;
    }
    if (isNaN(parsedClose) || parsedClose <= 0) {
      setError('الرجاء إدخال سعر الخروج بشكل صحيح');
      return;
    }
    if (!dateStr.trim()) {
      setError('الرجاء تحديد تاريخ الصفقة');
      return;
    }
    if (!timeStr.trim()) {
      setError('الرجاء تحديد وقت الصفقة');
      return;
    }

    addCustomHistoryDeal({
      symbol,
      type: tradeType,
      lots: parsedLots,
      openPrice: parsedOpen,
      closePrice: parsedClose,
      dateStr,
      timeStr,
    });
  };

  return (
    <div
      className="fixed inset-0 bg-black/85 flex items-center justify-center p-4 z-50 select-none animate-fadeIn"
      onClick={() => setAddHistoryDealModalOpen(false)}
    >
      <div
        className="bg-[#161920] border border-[#2a2f3a] rounded-2xl w-full max-w-md max-h-[92vh] overflow-y-auto text-right shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 bg-[#101318] border-b border-[#222732] flex items-center justify-between sticky top-0 z-20">
          <button
            type="button"
            onClick={() => setAddHistoryDealModalOpen(false)}
            className="w-8 h-8 rounded-full bg-white/5 text-[#8e9aa8] hover:text-white cursor-pointer"
          >
            ✕
          </button>
          <h3 className="text-base font-bold text-white">إضافة صفقة إلى السجل</h3>
          <div className="w-8" />
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-3.5 text-xs">
          {/* Active Account Info */}
          <div className="bg-[#101318] border border-[#252934] rounded-xl p-3 flex items-center justify-between">
            <div>
              <div className="text-sm font-bold text-white">{activeAccount.name}</div>
              <div className="text-[11px] font-num text-[#8e9aa8] mt-0.5">
                {activeAccount.accountNumber} • {activeAccount.server}
              </div>
            </div>
            <div className="text-left">
              <div className="text-[10.5px] text-[#8e9aa8]">الرصيد الحالي</div>
              <div dir="ltr" className="text-sm font-num font-bold text-white">
                {activeAccount.balance.toFixed(2)} {activeAccount.currency}
              </div>
            </div>
          </div>

          {/* Custom Symbol Picker Dropdown */}
          <div className="relative">
            <label className="text-[#8e9aa8] block mb-1">العملة / الزوج:</label>
            <button
              type="button"
              onClick={() => setSymbolDropdownOpen((v) => !v)}
              className="w-full bg-[#0e1116] border border-[#282d38] hover:border-[#3897f0] rounded-xl px-3 py-2.5 flex items-center justify-between text-white cursor-pointer transition-colors"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-num font-bold text-sm text-white">{selectedQuote?.symbol || symbol}</span>
                <span className="text-[11px] text-[#8e9aa8] truncate">{selectedQuote?.name}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {selectedQuote && (
                  <span dir="ltr" className="text-[11px] font-num text-[#3897f0]">
                    {selectedQuote.bid.toFixed(selectedQuote.digits)}
                  </span>
                )}
                <span className="text-[#8e9aa8] text-xs">{symbolDropdownOpen ? '▲' : '▼'}</span>
              </div>
            </button>

            {symbolDropdownOpen && (
              <div className="absolute left-0 right-0 top-full mt-1.5 bg-[#12151c] border border-[#2d3342] rounded-xl shadow-2xl z-30 overflow-hidden">
                <div className="p-2 border-b border-[#222732]">
                  <input
                    type="text"
                    placeholder="ابحث عن رمز العملة..."
                    value={symbolSearch}
                    onChange={(e) => setSymbolSearch(e.target.value)}
                    className="w-full bg-[#0a0c10] border border-[#252a36] rounded-lg px-2.5 py-1.5 text-white text-xs outline-none focus:border-[#3897f0]"
                  />
                </div>
                <div className="max-h-44 overflow-y-auto divide-y divide-[#1b1f29]">
                  {filteredQuotes.map((q) => {
                    const isSelected = q.symbol === symbol;
                    return (
                      <button
                        key={q.symbol}
                        type="button"
                        onClick={() => {
                          setSymbol(q.symbol);
                          setSymbolDropdownOpen(false);
                          setSymbolSearch('');
                          if (error) setError(null);
                        }}
                        className={`w-full px-3 py-2 flex items-center justify-between hover:bg-white/5 cursor-pointer text-right ${
                          isSelected ? 'bg-[#1a2434] text-[#3897f0]' : 'text-white'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="font-num font-bold text-xs">{q.symbol}</div>
                          <div className="text-[10.5px] text-[#8e9aa8] truncate">{q.name}</div>
                        </div>
                        <span dir="ltr" className="font-num text-[11px] text-[#9ea8b3] shrink-0">
                          {q.bid.toFixed(q.digits)}
                        </span>
                      </button>
                    );
                  })}
                  {filteredQuotes.length === 0 && (
                    <div className="py-4 text-center text-[#8e9aa8] text-[11px]">لا توجد نتائج مطابقة</div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Type (Buy / Sell) & Lot Size */}
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="text-[#8e9aa8] block mb-1">نوع الصفقة:</label>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => setTradeType('buy')}
                  className={`py-2.5 rounded-xl font-num font-bold text-xs border cursor-pointer transition-colors ${
                    tradeType === 'buy'
                      ? 'bg-[#1976d2] border-[#3897f0] text-white'
                      : 'bg-[#0e1116] border-[#282d38] text-[#8e9aa8] hover:text-white'
                  }`}
                >
                  BUY
                </button>
                <button
                  type="button"
                  onClick={() => setTradeType('sell')}
                  className={`py-2.5 rounded-xl font-num font-bold text-xs border cursor-pointer transition-colors ${
                    tradeType === 'sell'
                      ? 'bg-[#d32f2f] border-[#ef5350] text-white'
                      : 'bg-[#0e1116] border-[#282d38] text-[#8e9aa8] hover:text-white'
                  }`}
                >
                  SELL
                </button>
              </div>
            </div>

            <div>
              <label className="text-[#8e9aa8] block mb-1">حجم اللوت:</label>
              <input
                type="number"
                step="0.01"
                min="0.01"
                dir="ltr"
                placeholder="0.01"
                value={lots}
                onChange={(e) => {
                  setLots(e.target.value);
                  if (error) setError(null);
                }}
                className="w-full bg-[#0e1116] border border-[#282d38] focus:border-[#3897f0] rounded-xl px-3 py-2.5 text-white font-num outline-none transition-colors"
              />
            </div>
          </div>

          {/* Entry & Exit Prices */}
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="text-[#8e9aa8] block mb-1">سعر الدخول:</label>
              <input
                type="number"
                step="any"
                min="0"
                dir="ltr"
                placeholder={selectedQuote ? selectedQuote.bid.toFixed(selectedQuote.digits) : '0.00'}
                value={openPrice}
                onChange={(e) => {
                  setOpenPrice(e.target.value);
                  if (error) setError(null);
                }}
                className="w-full bg-[#0e1116] border border-[#282d38] focus:border-[#3897f0] rounded-xl px-3 py-2.5 text-white font-num outline-none transition-colors"
              />
            </div>

            <div>
              <label className="text-[#8e9aa8] block mb-1">سعر الخروج:</label>
              <input
                type="number"
                step="any"
                min="0"
                dir="ltr"
                placeholder={selectedQuote ? selectedQuote.ask.toFixed(selectedQuote.digits) : '0.00'}
                value={closePrice}
                onChange={(e) => {
                  setClosePrice(e.target.value);
                  if (error) setError(null);
                }}
                className="w-full bg-[#0e1116] border border-[#282d38] focus:border-[#3897f0] rounded-xl px-3 py-2.5 text-white font-num outline-none transition-colors"
              />
            </div>
          </div>

          {/* Trade Date & Time (strictly user-specified) */}
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="text-[#8e9aa8] block mb-1">تاريخ الصفقة:</label>
              <input
                type="date"
                dir="ltr"
                value={dateStr}
                onChange={(e) => {
                  setDateStr(e.target.value);
                  if (error) setError(null);
                }}
                className="w-full bg-[#0e1116] border border-[#282d38] focus:border-[#3897f0] rounded-xl px-3 py-2.5 text-white font-num outline-none transition-colors"
              />
            </div>

            <div>
              <label className="text-[#8e9aa8] block mb-1">وقت الصفقة:</label>
              <input
                type="time"
                step="1"
                dir="ltr"
                value={timeStr}
                onChange={(e) => {
                  setTimeStr(e.target.value);
                  if (error) setError(null);
                }}
                className="w-full bg-[#0e1116] border border-[#282d38] focus:border-[#3897f0] rounded-xl px-3 py-2.5 text-white font-num outline-none transition-colors"
              />
            </div>
          </div>

          {/* Calculated Profit/Loss Preview */}
          <div className="bg-[#0e1116] border border-[#222732] rounded-xl p-3 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[#8e9aa8]">الربح / الخسارة المحسوبة:</span>
              <span
                dir="ltr"
                className={`font-num font-bold ${
                  !validInputs
                    ? 'text-[#8e9aa8]'
                    : estimatedProfit >= 0
                    ? 'text-[#2196f3]'
                    : 'text-[#ef5350]'
                }`}
              >
                {validInputs
                  ? `${estimatedProfit >= 0 ? '+' : ''}${estimatedProfit.toFixed(2)} ${activeAccount.currency}`
                  : `0.00 ${activeAccount.currency}`}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#8e9aa8]">رصيد الحساب بعد الصفقة:</span>
              <span
                dir="ltr"
                className={`font-num font-bold ${
                  nextBalance < 0 ? 'text-[#ef5350]' : 'text-white'
                }`}
              >
                {nextBalance.toFixed(2)} {activeAccount.currency}
              </span>
            </div>
          </div>

          {error && (
            <div className="text-[#ef5350] text-[11.5px] font-semibold bg-[#ef5350]/10 border border-[#ef5350]/30 rounded-xl px-3 py-2">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 bg-[#1976d2] hover:bg-[#1565c0] text-white font-bold rounded-xl text-sm cursor-pointer transition-colors"
          >
            إضافة الصفقة إلى السجل
          </button>
        </form>
      </div>
    </div>
  );
};
