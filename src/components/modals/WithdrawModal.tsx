import React, { useState, useEffect } from 'react';
import { useTrading } from '../../context/TradingContext';

function getDefaultDateInput(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getDefaultTimeInput(): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const ss = String(now.getSeconds()).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}

export const WithdrawModal: React.FC = () => {
  const {
    withdrawModalOpen,
    setWithdrawModalOpen,
    activeAccount,
    withdrawFromAccount,
    depositToAccount,
  } = useTrading();

  const [mode, setMode] = useState<'withdraw' | 'deposit'>('withdraw');
  const [amount, setAmount] = useState<string>('');
  const [dateStr, setDateStr] = useState<string>(getDefaultDateInput);
  const [timeStr, setTimeStr] = useState<string>(getDefaultTimeInput);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (withdrawModalOpen) {
      setMode('withdraw');
      setAmount('');
      setDateStr(getDefaultDateInput());
      setTimeStr(getDefaultTimeInput());
      setError(null);
    }
  }, [withdrawModalOpen]);

  if (!withdrawModalOpen) return null;

  const isWithdraw = mode === 'withdraw';
  const parsedAmount = parseFloat(amount);
  const validAmount = !isNaN(parsedAmount) && parsedAmount > 0;
  const remainingBalance = validAmount
    ? parseFloat((activeAccount.balance + (isWithdraw ? -parsedAmount : parsedAmount)).toFixed(2))
    : activeAccount.balance;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validAmount) {
      setError(isWithdraw ? 'الرجاء إدخال مبلغ سحب صحيح أكبر من صفر' : 'الرجاء إدخال مبلغ إيداع صحيح أكبر من صفر');
      return;
    }
    if (!dateStr) {
      setError(isWithdraw ? 'الرجاء تحديد تاريخ السحب' : 'الرجاء تحديد تاريخ الإيداع');
      return;
    }
    if (!timeStr) {
      setError(isWithdraw ? 'الرجاء تحديد وقت السحب' : 'الرجاء تحديد وقت الإيداع');
      return;
    }
    if (isWithdraw) {
      withdrawFromAccount(parsedAmount, dateStr, timeStr);
    } else {
      depositToAccount(parsedAmount, dateStr, timeStr);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/85 flex items-center justify-center p-4 z-50 select-none animate-fadeIn"
      onClick={() => setWithdrawModalOpen(false)}
    >
      <div
        className="bg-[#161920] border border-[#2a2f3a] rounded-2xl w-full max-w-md overflow-hidden text-right shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 bg-[#101318] border-b border-[#222732] flex items-center justify-between">
          <button
            type="button"
            onClick={() => setWithdrawModalOpen(false)}
            className="w-8 h-8 rounded-full bg-white/5 text-[#8e9aa8] hover:text-white cursor-pointer"
          >
            ✕
          </button>
          <h3 className="text-base font-bold text-white">
            {isWithdraw ? 'سحب من رصيد الحساب' : 'إضافة رصيد إلى الحساب'}
          </h3>
          <div className="w-8" />
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-3.5 text-xs">
          {/* Mode Switcher: Withdraw / Deposit */}
          <div className="grid grid-cols-2 gap-1.5 bg-[#0e1116] p-1 rounded-xl border border-[#222732]">
            <button
              type="button"
              onClick={() => {
                setMode('withdraw');
                setError(null);
              }}
              className={`py-2 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                isWithdraw
                  ? 'bg-[#d32f2f] text-white'
                  : 'text-[#8e9aa8] hover:text-white'
              }`}
            >
              سحب من الرصيد
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('deposit');
                setError(null);
              }}
              className={`py-2 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                !isWithdraw
                  ? 'bg-[#1976d2] text-white'
                  : 'text-[#8e9aa8] hover:text-white'
              }`}
            >
              إضافة رصيد
            </button>
          </div>

          {/* Active Account Summary */}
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

          {/* Amount */}
          <div>
            <label className="text-[#8e9aa8] block mb-1">
              {isWithdraw
                ? `مبلغ السحب (${activeAccount.currency}):`
                : `مبلغ الإيداع (${activeAccount.currency}):`}
            </label>
            <input
              type="number"
              step="0.01"
              min="0.01"
              placeholder="0.00"
              dir="ltr"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                if (error) setError(null);
              }}
              className={`w-full bg-[#0e1116] border border-[#282d38] rounded-xl px-3 py-2.5 text-white font-num text-sm outline-none transition-colors ${
                isWithdraw ? 'focus:border-[#ef5350]' : 'focus:border-[#3897f0]'
              }`}
              autoFocus
            />
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="text-[#8e9aa8] block mb-1">
                {isWithdraw ? 'تاريخ السحب:' : 'تاريخ الإيداع:'}
              </label>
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
              <label className="text-[#8e9aa8] block mb-1">
                {isWithdraw ? 'وقت السحب:' : 'وقت الإيداع:'}
              </label>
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

          {/* Preview */}
          <div className="bg-[#0e1116] border border-[#222732] rounded-xl p-3 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[#8e9aa8]">المسجل في السجل:</span>
              <span
                dir="ltr"
                className={`font-num font-bold ${isWithdraw ? 'text-[#ef5350]' : 'text-[#2196f3]'}`}
              >
                {validAmount
                  ? `${isWithdraw ? '-' : '+'}${parsedAmount.toFixed(2)}`
                  : isWithdraw
                  ? '-0.00'
                  : '+0.00'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#8e9aa8]">
                {isWithdraw ? 'الرصيد بعد السحب:' : 'الرصيد بعد الإيداع:'}
              </span>
              <span
                dir="ltr"
                className={`font-num font-bold ${
                  remainingBalance < 0 ? 'text-[#ef5350]' : 'text-white'
                }`}
              >
                {remainingBalance.toFixed(2)} {activeAccount.currency}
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
            className={`w-full py-3 text-white font-bold rounded-xl text-sm cursor-pointer transition-colors ${
              isWithdraw
                ? 'bg-[#d32f2f] hover:bg-[#b71c1c]'
                : 'bg-[#1976d2] hover:bg-[#1565c0]'
            }`}
          >
            {isWithdraw ? 'تأكيد السحب' : 'تأكيد الإيداع'}
          </button>
        </form>
      </div>
    </div>
  );
};
