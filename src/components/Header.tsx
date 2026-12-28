import React, { useState } from 'react';
import { ShieldCheck, Github, FileText, Pencil, Check, RotateCcw, Copy } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

interface HeaderProps {
  onOpenAspiration: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenAspiration }) => {
  const { isEditMode, setIsEditMode, profile, resetAll, exportAllJson } = usePortfolio();
  const [copied, setCopied] = useState(false);

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(exportAllJson());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback: ignore if clipboard blocked
    }
  };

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

          <button
            type="button"
            onClick={() => setIsEditMode((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-all ${
              isEditMode
                ? 'border-genians-green bg-genians-green text-console-bg shadow-md shadow-genians-green/20'
                : 'border-console-border bg-console-surface text-gray-200 hover:border-genians-amber/60 hover:text-genians-amber'
            }`}
          >
            {isEditMode ? (
              <>
                <Check className="h-3.5 w-3.5" />
                수정 완료
              </>
            ) : (
              <>
                <Pencil className="h-3.5 w-3.5" />
                수정 모드
              </>
            )}
          </button>
        </div>
      </div>

      {isEditMode && (
        <div className="border-t border-genians-amber/30 bg-genians-amber/10 px-4 py-1.5 sm:px-6">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-medium text-genians-amber">
              ● 수정 모드 활성화됨 — 화면 및 상세 모달의 문구를 직접 수정하면 브라우저에 자동 저장됩니다.
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyJson}
                className="inline-flex items-center gap-1 rounded-md border border-console-border bg-console-surface px-2 py-0.5 text-[11px] text-gray-200 hover:border-genians-teal hover:text-genians-teal"
              >
                <Copy className="h-3 w-3" />
                {copied ? 'JSON 복사됨!' : '데이터 JSON 복사'}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (window.confirm('수정한 모든 문구를 초기 원본 상태로 되돌리시겠습니까?')) {
                    resetAll();
                  }
                }}
                className="inline-flex items-center gap-1 rounded-md border border-console-border bg-console-surface px-2 py-0.5 text-[11px] text-gray-300 hover:border-red-400/60 hover:text-red-300"
              >
                <RotateCcw className="h-3 w-3" />
                초기화
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
