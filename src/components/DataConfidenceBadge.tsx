import React from 'react';
import { ConfidenceLevel } from '../types';
import { ShieldCheck, ShieldAlert, AlertTriangle } from 'lucide-react';

interface DataConfidenceBadgeProps {
  confidence: ConfidenceLevel;
  gapCount?: number;
  showText?: boolean;
}

export const DataConfidenceBadge: React.FC<DataConfidenceBadgeProps> = ({
  confidence,
  gapCount = 0,
  showText = true
}) => {
  const getBadgeStyle = () => {
    switch (confidence) {
      case 'VERY_HIGH':
        return {
          bg: 'bg-[#E8EFE6] text-[#2D4526] border-[#C5D6C1]',
          dot: 'bg-[#4A6741]',
          icon: ShieldCheck,
          label: 'Bukti Sangat Tinggi (100% Data Resmi)'
        };
      case 'HIGH':
        return {
          bg: 'bg-[#E8EFE6]/80 text-[#2D4526] border-[#C5D6C1]',
          dot: 'bg-[#4A6741]',
          icon: ShieldCheck,
          label: 'Bukti Tinggi (Data Resmi Lengkap)'
        };
      case 'MEDIUM':
        return {
          bg: 'bg-amber-50 text-amber-900 border-amber-200',
          dot: 'bg-amber-500',
          icon: AlertTriangle,
          label: 'Bukti Sedang (Ada Sebagian Data Gap)'
        };
      case 'LOW':
        return {
          bg: 'bg-orange-50 text-orange-900 border-orange-200',
          dot: 'bg-orange-500',
          icon: ShieldAlert,
          label: 'Bukti Lemah (Memerlukan Survei Tambahan)'
        };
      case 'INSUFFICIENT':
        return {
          bg: 'bg-rose-50 text-rose-900 border-rose-200 animate-pulse',
          dot: 'bg-rose-600',
          icon: ShieldAlert,
          label: 'Bukti Tidak Cukup (DATA GAP Kritis)'
        };
    }
  };

  const style = getBadgeStyle();
  const Icon = style.icon;

  return (
    <span
      className={`inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-md text-xs font-semibold border ${style.bg}`}
      title={`Tingkat Kepercayaan Data: ${style.label} (${gapCount} Data Gap)`}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" />
      {showText && <span>{style.label}</span>}
      {gapCount > 0 && (
        <span className="ml-1 opacity-75 font-normal">({gapCount} Gap)</span>
      )}
    </span>
  );
};
