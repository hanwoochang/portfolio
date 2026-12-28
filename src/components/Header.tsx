import React from 'react';
import { ShieldCheck, Github, FileText } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

interface HeaderProps {
  onOpenAspiration: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenAspiration }) => {
  const { profile } = usePortfolio();

  return (
    <header className="shrink-0 border-b border-console-border/80 bg-console-bg/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-2.5 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-genians-green/40 bg-genians-green/10 text-genians-green">
            <ShieldCheck className="h-4 w-4" />
          </div>
          <div className="flex flex-wrap items-baseline gap-x-2.5">
            <span className="font-mono text-xs font-semibold tracking-wider text-genians-green">
              PORTFOLIO // ZTNA
            </span>
            <span className="hidden text-xs text-gray-400 sm:inline">
              {profile.targetCompany} · {profile.roleTitle}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenAspiration}
            className="inline-flex items-center gap-1.5 rounded-lg border border-genians-amber/40 bg-genians-amber/10 px-2.5 py-1 text-xs font-medium text-genians-amber transition-transform hover:scale-[1.03]"
          >
            <FileText className="h-3.5 w-3.5" />
            자기소개서
          </button>

          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-console-border bg-console-surface px-2.5 py-1 text-xs font-medium text-gray-200 transition-colors hover:border-genians-green/50 hover:text-genians-green"
          >
            <Github className="h-3.5 w-3.5" />
            GitHub
          </a>
        </div>
      </div>
    </header>
  );
};
