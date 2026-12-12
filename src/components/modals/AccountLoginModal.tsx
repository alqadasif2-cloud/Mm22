import React, { useState, useEffect, useRef } from 'react';
import { Account } from '../../types/mt5';
import { ExnessLogo, MetaQuotesLogo } from '../common/Logos';

interface AccountLoginModalProps {
  account: Account | null;
  availableServers?: string[];
  onClose: () => void;
  onLoginSuccess: (account: Account, loginNumber: string, server: string) => void;
}

const SAVED_PASSWORDS_KEY = 'mt5_v3_saved_passwords';
const DEFAULT_ACCOUNT_PASSWORD = 'Alqadasi@2es';

function getSavedPasswords(): Record<string, string> {
  try {
    const raw = localStorage.getItem(SAVED_PASSWORDS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') return parsed;
    }
  } catch {}
  return {};
}

export const AccountLoginModal: React.FC<AccountLoginModalProps> = ({
  account,
  availableServers,
  onClose,
  onLoginSuccess,
}) => {
  const [login, setLogin] = useState<string>('');
  const [server, setServer] = useState<string>('');
  const [password, setPassword] = useState<string>(DEFAULT_ACCOUNT_PASSWORD);
  const [savePassword, setSavePassword] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [forgotNotice, setForgotNotice] = useState<string | null>(null);
  const passwordInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!account) return;
    setLogin(account.accountNumber);
    setServer(account.server);
    const saved = getSavedPasswords();
    const savedPw = saved[account.id] ?? DEFAULT_ACCOUNT_PASSWORD;
    setPassword(savedPw);
    setSavePassword(true);
    setErrorMsg(null);
    setForgotNotice(null);
  }, [account]);

  if (!account) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedLogin = login.trim();
    if (!trimmedLogin) {
      setErrorMsg('يرجى إدخال رقم الدخول');
      return;
    }
    if (!password) {
      setErrorMsg('يرجى إدخال كلمة السر');
      passwordInputRef.current?.focus();
      return;
    }

    try {
      const saved = getSavedPasswords();
      const pwKey = account.id || `${server}:${trimmedLogin}`;
      if (savePassword) {
        saved[pwKey] = password;
      } else {
        delete saved[pwKey];
      }
      localStorage.setItem(SAVED_PASSWORDS_KEY, JSON.stringify(saved));
    } catch {}

    onLoginSuccess(account, trimmedLogin, server || account.server);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#000000] text-white flex flex-col select-none animate-fadeIn">
      {/* Top Header */}
      <header className="h-14 px-3 flex items-center gap-3 bg-[#000000] shrink-0">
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
        <h1 className="text-[19px] font-medium text-white">تسجيل الدخول لحساب</h1>
      </header>

      {/* Server & Broker Header */}
      <div className="px-4 pt-3 pb-4 border-b border-[#2c2f36]" dir="ltr">
        <div className="flex items-center gap-3.5">
          <div className="shrink-0">
            {account.logoType === 'exness' ? (
              <ExnessLogo className="w-11 h-11 rounded-none" />
            ) : (
              <MetaQuotesLogo className="w-11 h-11" />
            )}
          </div>
          <div className="min-w-0 flex-1 text-left">
            {availableServers && availableServers.length > 1 ? (
              <select
                value={server}
                onChange={(e) => setServer(e.target.value)}
                aria-label="الخادم"
                className="w-full bg-[#000000] text-[21px] font-normal text-white leading-tight outline-none cursor-pointer truncate appearance-none"
              >
                {availableServers.map((srv) => (
                  <option key={srv} value={srv} className="bg-[#12151a] text-white text-sm">
                    {srv}
                  </option>
                ))}
              </select>
            ) : (
              <h2 className="text-[21px] font-normal text-white leading-tight truncate">
                {server || account.server}
              </h2>
            )}
            <p className="text-[15px] text-[#e1e3e6] mt-0.5 leading-tight truncate">
              {account.broker}
            </p>
          </div>
        </div>
      </div>

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="flex-1 flex flex-col px-4 pt-4 pb-6">
        <div className="space-y-4">
          {/* Login Row */}
          <div className="relative flex items-center justify-between gap-4 pb-2.5 border-b border-[#2c2f36]">
            <label htmlFor="mt5-login-input" className="text-[15px] text-[#8e959e] shrink-0">
              دخول
            </label>
            <input
              id="mt5-login-input"
              type="text"
              inputMode="numeric"
              dir="ltr"
              value={login}
              placeholder="رقم الدخول"
              onChange={(e) => {
                setLogin(e.target.value);
                if (errorMsg) setErrorMsg(null);
              }}
              className="flex-1 bg-transparent text-left text-[17px] font-num text-white placeholder-[#5c636e] outline-none"
            />
            <span className="absolute right-0 bottom-0 w-px h-1.5 bg-[#2c2f36]" />
            <span className="absolute left-0 bottom-0 w-px h-1.5 bg-[#2c2f36]" />
          </div>

          {/* Password Row */}
          <div className="relative flex items-center justify-between gap-4 pb-2.5 border-b border-[#2c2f36]">
            <label htmlFor="mt5-password-input" className="text-[15px] text-[#8e959e] shrink-0">
              كلمة السر
            </label>
            <input
              ref={passwordInputRef}
              id="mt5-password-input"
              type="password"
              dir="ltr"
              value={password}
              placeholder="••••••••"
              onChange={(e) => {
                setPassword(e.target.value);
                if (errorMsg) setErrorMsg(null);
              }}
              className="flex-1 bg-transparent text-left text-[17px] font-num text-white placeholder-[#5c636e] outline-none tracking-widest"
            />
            <span className="absolute right-0 bottom-0 w-px h-1.5 bg-[#2c2f36]" />
            <span className="absolute left-0 bottom-0 w-px h-1.5 bg-[#2c2f36]" />
          </div>

          {/* Save Password Checkbox Row */}
          <button
            type="button"
            onClick={() => setSavePassword((prev) => !prev)}
            className="w-full flex items-center justify-between pt-1 cursor-pointer"
          >
            <span className="text-[15px] text-[#8e959e]">حفظ كلمة السر</span>
            <span
              className={`w-[18px] h-[18px] rounded-[3px] flex items-center justify-center transition-colors ${
                savePassword
                  ? 'bg-[#2176ff] text-white'
                  : 'border-2 border-[#8e959e] bg-transparent'
              }`}
            >
              {savePassword && (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-3.5 h-3.5"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              )}
            </span>
          </button>

          {/* Forgot Password Link */}
          <div className="pt-2 text-center">
            <button
              type="button"
              onClick={() =>
                setForgotNotice('يمكنك استعادة كلمة المرور من مساحة العميل الخاصة بالوسيط.')
              }
              className="text-[15px] text-[#2176ff] hover:underline cursor-pointer"
            >
              هل نسيت كلمة المرور؟
            </button>
          </div>

          {errorMsg && (
            <p className="text-center text-xs text-[#ef5350] pt-1">{errorMsg}</p>
          )}

          {forgotNotice && (
            <p className="text-center text-xs text-[#8e959e] bg-[#12151a] border border-[#242933] rounded-xl px-3 py-2">
              {forgotNotice}
            </p>
          )}
        </div>

        {/* Bottom Primary Login Button */}
        <div className="mt-auto pt-6">
          <button
            type="submit"
            className="w-full py-3.5 rounded-full bg-[#2176ff] hover:bg-[#1a68e8] active:bg-[#1559cc] text-white text-[16px] font-medium cursor-pointer transition-colors"
          >
            تسجيل الدخول
          </button>
        </div>
      </form>
    </div>
  );
};
