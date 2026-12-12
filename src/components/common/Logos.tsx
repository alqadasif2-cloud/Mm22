import React from 'react';
import { EXNESS_LOGO_DATA_URI, MT5_LOGO_DATA_URI } from './logoAssets';

export const EXNESS_LOGO_URL = EXNESS_LOGO_DATA_URI;
export const METAQUOTES_LOGO_URL = MT5_LOGO_DATA_URI;

export const ExnessLogo: React.FC<{ className?: string }> = ({ className = 'w-11 h-11' }) => {
  return (
    <div
      className={`${className} shrink-0 select-none relative flex items-center justify-center rounded-[10px] overflow-hidden bg-[#ffd200]`}
      style={{ aspectRatio: '1 / 1' }}
      title="Exness"
    >
      <img
        src={EXNESS_LOGO_DATA_URI}
        alt="Exness"
        decoding="sync"
        loading="eager"
        draggable={false}
        className="w-full h-full object-cover"
      />
    </div>
  );
};

export const MetaQuotesLogo: React.FC<{ className?: string }> = ({ className = 'w-11 h-11' }) => {
  return (
    <div
      className={`${className} shrink-0 select-none relative flex items-center justify-center rounded-full overflow-hidden bg-transparent`}
      style={{ aspectRatio: '1 / 1' }}
      title="MetaQuotes MT5"
    >
      <img
        src={MT5_LOGO_DATA_URI}
        alt="MetaQuotes MT5"
        decoding="sync"
        loading="eager"
        draggable={false}
        className="w-full h-full object-contain"
      />
    </div>
  );
};

export const MT5AppLogo: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => {
  return (
    <div
      className={`${className} shrink-0 select-none relative flex items-center justify-center rounded-full overflow-hidden`}
      style={{ aspectRatio: '1 / 1' }}
      title="MetaTrader 5"
    >
      <img
        src={MT5_LOGO_DATA_URI}
        alt="MetaTrader 5"
        decoding="sync"
        loading="eager"
        draggable={false}
        className="w-full h-full object-cover"
      />
    </div>
  );
};
