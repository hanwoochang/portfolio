import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  UploadCloud,
  Download,
  ExternalLink,
  Trash2,
} from 'lucide-react';
import { COVER_LETTER_DOC_KEY, usePortfolio } from '../context/PortfolioContext';
import { EditableText } from './EditableText';
import { ProjectDocument } from '../types/portfolio';
import {
  formatFileSize,
  getFileExtensionBadge,
  isSupportedDocument,
  readFileAsDataUrl,
} from '../utils/imageUpload';

interface CoverLetterModalProps {
  isModalOpen: boolean;
  onCloseModal: () => void;
}

export const AspirationFooter: React.FC<CoverLetterModalProps> = ({
  isModalOpen,
  onCloseModal,
}) => {
  const {
    isEditMode,
    coverLetter,
    updateCoverLetterSection,
    projectDocs,
    addProjectDocuments,
    updateProjectDocument,
    removeProjectDocument,
  } = usePortfolio();

  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const attachedDocs = projectDocs[COVER_LETTER_DOC_KEY] ?? [];

  useEffect(() => {
    if (!isModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseModal();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isModalOpen, onCloseModal]);

  const handleFiles = async (files: FileList | File[]) => {
    const validFiles = Array.from(files).filter((f) => isSupportedDocument(f));
    if (validFiles.length === 0) return;

    setIsUploading(true);
    try {
      const uploaded: ProjectDocument[] = await Promise.all(
        validFiles.map(async (file) => {
          const dataUrl = await readFileAsDataUrl(file);
          return {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            name: file.name,
            mimeType: file.type || 'application/octet-stream',
            size: file.size,
            dataUrl,
          };
        }),
      );
      addProjectDocuments(COVER_LETTER_DOC_KEY, uploaded);
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleOpenPdf = async (doc: ProjectDocument) => {
    if (!doc.dataUrl.startsWith('data:')) {
      window.open(doc.dataUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    try {
      const res = await fetch(doc.dataUrl);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      window.open(url, '_blank', 'noopener,noreferrer');
    } catch {
      const link = document.createElement('a');
      link.href = doc.dataUrl;
      link.download = doc.name;
      link.click();
    }
  };

  return (
    <AnimatePresence>
      {isModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onCloseModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-coverletter-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-console-border bg-console-surface p-6 shadow-2xl sm:p-8"
          >
            {/* Unified Scrollable Content */}
            <div className="-mr-4 min-h-0 flex-1 overflow-y-auto pr-4 sm:-mr-6 sm:pr-6">
              {/* Header */}
              <div className="flex items-start justify-between gap-4 border-b border-console-border pb-4">
              <div>
                <span className="font-mono text-xs font-semibold text-genians-amber">
                  COVER LETTER // GENIANS
                </span>
                <h2 id="modal-coverletter-title" className="mt-1 text-xl font-bold text-white sm:text-2xl">
                  자기소개서 (지니언스 보안 솔루션 엔지니어 인턴십)
                </h2>
              </div>
              <button
                type="button"
                onClick={onCloseModal}
                aria-label="모달 닫기"
                className="rounded-lg border border-console-border bg-console-elevated p-2 text-gray-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Cover Letter File Attachment Area */}
            <div className="mt-5 space-y-2.5">
              {attachedDocs.length > 0 && (
                <div className="grid gap-2 sm:grid-cols-2">
                  {attachedDocs.map((doc) => {
                    const extBadge = getFileExtensionBadge(doc.name);
                    const isPdf = extBadge === 'PDF';
                    return (
                      <div
                        key={doc.id}
                        className="flex items-center justify-between gap-2 rounded-xl border border-console-border bg-console-bg/80 p-3"
                      >
                        <div className="flex min-w-0 flex-1 items-center gap-2.5">
                          <span className="shrink-0 rounded border border-genians-amber/40 bg-genians-amber/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-genians-amber">
                            {extBadge}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="truncate text-xs font-medium text-gray-200">
                              <EditableText
                                value={doc.name}
                                onChange={(val) =>
                                  updateProjectDocument(COVER_LETTER_DOC_KEY, doc.id, val)
                                }
                              />
                            </div>
                            <div className="font-mono text-[10px] text-gray-500">
                              {formatFileSize(doc.size)}
                            </div>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-1">
                          {isPdf && !isEditMode && (
                            <button
                              type="button"
                              onClick={() => void handleOpenPdf(doc)}
                              title="PDF 새 탭에서 보기"
                              className="rounded-lg border border-console-border bg-console-surface p-1.5 text-gray-300 transition-colors hover:border-genians-teal hover:text-genians-teal"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                            </button>
                          )}
                          <a
                            href={doc.dataUrl}
                            download={doc.name}
                            title="파일 다운로드"
                            className="rounded-lg border border-console-border bg-console-surface p-1.5 text-gray-300 transition-colors hover:border-genians-green hover:text-genians-green"
                          >
                            <Download className="h-3.5 w-3.5" />
                          </a>
                          {isEditMode && (
                            <button
                              type="button"
                              onClick={() => removeProjectDocument(COVER_LETTER_DOC_KEY, doc.id)}
                              aria-label="파일 삭제"
                              className="rounded-lg border border-console-border bg-console-surface p-1.5 text-gray-400 transition-colors hover:border-red-400 hover:text-red-400"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {isEditMode && (
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setIsDragging(true);
                  }}
                  onDragLeave={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setIsDragging(false);
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setIsDragging(false);
                    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                      void handleFiles(e.dataTransfer.files);
                    }
                  }}
                  onClick={() => fileInputRef.current?.click()}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      fileInputRef.current?.click();
                    }
                  }}
                  className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-5 text-center transition-colors ${
                    isDragging
                      ? 'border-genians-green bg-genians-green/10'
                      : 'border-genians-amber/50 bg-console-bg/70 hover:border-genians-green/70'
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".hwp,.hwpx,.pdf,.doc,.docx,.txt,.md"
                    multiple
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files && e.target.files.length > 0) {
                        void handleFiles(e.target.files);
                      }
                    }}
                  />
                  <UploadCloud className="h-6 w-6 text-genians-amber" />
                  <p className="mt-1.5 text-xs font-medium text-gray-200">
                    {isUploading
                      ? '파일 업로드 중...'
                      : '자기소개서 원본 파일(HWP · PDF · DOCX)을 드래그 앤 드롭 또는 클릭하여 첨부'}
                  </p>
                </div>
              )}
            </div>

            {/* Cover Letter 4 Sections */}
            <div className="mt-6 space-y-4">
              {coverLetter.map((sec, idx) => (
                <article
                  key={sec.id}
                  className="rounded-xl border border-console-border bg-console-bg/70 p-5"
                >
                  <div className="mb-2 flex items-center gap-2">
                    <span className="rounded border border-genians-green/40 bg-genians-green/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-genians-green">
                      0{idx + 1}. {sec.category}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white">
                    <EditableText
                      value={sec.title}
                      onChange={(val) =>
                        updateCoverLetterSection(sec.id, (prev) => ({ ...prev, title: val }))
                      }
                    />
                  </h3>
                  <div className="mt-3 whitespace-pre-line text-sm leading-relaxed text-gray-300">
                    <EditableText
                      value={sec.body}
                      onChange={(val) =>
                        updateCoverLetterSection(sec.id, (prev) => ({ ...prev, body: val }))
                      }
                      multiline
                      rows={6}
                    />
                  </div>
                </article>
              ))}
            </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
