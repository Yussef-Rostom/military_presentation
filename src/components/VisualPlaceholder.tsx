import React from 'react';
import { Network, Plane, Fingerprint, Activity, Radio, UserCheck, Briefcase, Globe2, BrainCircuit, Cpu, ShieldAlert } from 'lucide-react';
import type { PlaceholderType } from '../data/slides';

interface VisualPlaceholderProps {
  type: PlaceholderType;
}

export const VisualPlaceholder: React.FC<VisualPlaceholderProps> = ({ type }) => {
  const renderContent = () => {
    switch (type) {
      case 'network':
        return <BrainCircuit className="w-32 h-32 md:w-48 md:h-48 text-brand-primary drop-shadow-[0_0_15px_rgba(212,175,55,0.3)]" />;
      case 'drone':
        return <Plane className="w-32 h-32 md:w-48 md:h-48 text-slate-300 drop-shadow-[0_0_15px_rgba(203,213,225,0.3)]" />;
      case 'deepfake':
        return <Fingerprint className="w-32 h-32 md:w-48 md:h-48 text-brand-secondary drop-shadow-[0_0_15px_rgba(197,160,89,0.3)]" />;
      case 'split-xray':
        return (
          <div className="flex gap-8 items-center">
            <Activity className="w-20 h-20 md:w-28 md:h-28 text-slate-500" />
            <div className="w-px h-24 bg-brand-primary/30" />
            <Cpu className="w-20 h-20 md:w-28 md:h-28 text-brand-primary drop-shadow-[0_0_15px_rgba(212,175,55,0.3)]" />
          </div>
        );
      case 'audio-wave':
        return <Radio className="w-32 h-32 md:w-48 md:h-48 text-slate-400 drop-shadow-[0_0_15px_rgba(148,163,184,0.3)]" />;
      case 'robot-cv':
        return (
          <div className="flex flex-col items-center gap-6">
            <ShieldAlert className="w-24 h-24 md:w-32 md:h-32 text-brand-primary drop-shadow-[0_0_15px_rgba(212,175,55,0.3)]" />
            <UserCheck className="w-16 h-16 md:w-20 md:h-20 text-slate-300" />
          </div>
        );
      case 'donkey-work':
        return <Briefcase className="w-32 h-32 md:w-48 md:h-48 text-brand-secondary drop-shadow-[0_0_15px_rgba(197,160,89,0.3)]" />;
      case 'smart-city':
        return <Globe2 className="w-32 h-32 md:w-48 md:h-48 text-slate-300 drop-shadow-[0_0_15px_rgba(203,213,225,0.3)]" />;
      default:
         return <Network className="w-32 h-32 text-slate-500" />;
    }
  };

  return (
    <div className="w-full h-full min-h-[300px] md:min-h-[400px] surface-panel flex items-center justify-center p-8 bg-gradient-to-br from-slate-800/50 to-slate-900/50">
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center">
        {renderContent()}
      </div>
    </div>
  );
};
