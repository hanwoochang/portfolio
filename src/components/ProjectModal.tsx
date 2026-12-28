import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Github,
  ExternalLink,
  ShieldAlert,
  Layers,
  Sparkles,
  UserCheck,
  Plus,
  Trash2,
  UploadCloud,
  FileText,
  Download,
  Youtube,
  Play,
} from 'lucide-react';
import { ProjectDocument, ProjectItem, ProjectVideo } from '../types/portfolio';
import { usePortfolio } from '../context/PortfolioContext';
import { EditableText } from './EditableText';
import {
  formatFileSize,
  getFileExtensionBadge,
  isSupportedDocument,
  readFileAsDataUrl,
  readImageFileAsDataUrl,
} from '../utils/imageUpload';
import {
  extractYouTubeVideoId,
  getYouTubeEmbedUrl,
  getYouTubeThumbnailUrl,
} from '../utils/youtube';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const {
    isEditMode,
    updateProject,
    projectDocs,
    addProjectDocuments,
    updateProjectDocument,
    removeProjectDocument,
  } = usePortfolio();
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [youtubeUrlInput, setYoutubeUrlInput] = useState('');
  const [youtubeTitleInput, setYoutubeTitleInput] = useState('');
  const [youtubeError, setYoutubeError] = useState('');
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setPlayingVideoId(null);
    setYoutubeUrlInput('');
    setYoutubeTitleInput('');
    setYoutubeError('');
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  const handleTechStackStringChange = (projectId: string, raw: string) => {
    const parsed = raw
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    updateProject(projectId, (prev) => ({ ...prev, techStack: parsed }));
  };

  const handleUploadedFiles = async (projectId: string, files: FileList | File[]) => {
    const fileArray = Array.from(files);
    const imageFiles = fileArray.filter((f) => f.type.startsWith('image/'));
    const docFiles = fileArray.filter((f) => !f.type.startsWith('image/') && isSupportedDocument(f));

    if (imageFiles.length === 0 && docFiles.length === 0) return;

    setIsUploading(true);
    try {
      if (imageFiles.length > 0) {
        const uploadedImages = await Promise.all(
          imageFiles.map(async (file) => {
            const src = await readImageFileAsDataUrl(file);
            const defaultCaption = file.name.replace(/\.[^/.]+$/, '');
            return { src, caption: defaultCaption };
          }),
        );

        updateProject(projectId, (prev) => ({
          ...prev,
          images: [...prev.images, ...uploadedImages],
        }));
      }

      if (docFiles.length > 0) {
        const uploadedDocs: ProjectDocument[] = await Promise.all(
          docFiles.map(async (file) => {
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
        addProjectDocuments(projectId, uploadedDocs);
      }
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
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
      // fallback to download
      const link = document.createElement('a');
      link.href = doc.dataUrl;
      link.download = doc.name;
      link.click();
    }
  };

  const handleDrop = async (e: React.DragEvent<HTMLDivElement>, projectId: string) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      await handleUploadedFiles(projectId, e.dataTransfer.files);
    }
  };

  const handleAddYouTubeVideo = (projectId: string) => {
    const videoId = extractYouTubeVideoId(youtubeUrlInput);
    if (!videoId) {
      setYoutubeError('올바른 유튜브 URL을 입력해 주세요. (예: https://youtu.be/... 또는 watch?v=...)');
      return;
    }

    const newVideo: ProjectVideo = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      url: youtubeUrlInput.trim(),
      videoId,
      title: youtubeTitleInput.trim() || '시연 영상 (YouTube)',
    };

    updateProject(projectId, (prev) => ({
      ...prev,
      videos: [...(prev.videos ?? []), newVideo],
    }));

    setYoutubeUrlInput('');
    setYoutubeTitleInput('');
    setYoutubeError('');
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-console-border bg-console-surface p-6 shadow-2xl sm:p-8"
          >
            {/* Unified Scrollable Content */}
            <div className="-mr-4 min-h-0 flex-1 overflow-y-auto pr-4 sm:-mr-6 sm:pr-6">
              {/* Header */}
              <div className="flex items-start justify-between gap-4 border-b border-console-border pb-5">
              <div className="flex-1">
                <span className="inline-block rounded-md border border-genians-green/40 bg-genians-green/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-genians-green">
                  <EditableText
                    value={project.badge}
                    onChange={(val) =>
                      updateProject(project.id, (prev) => ({ ...prev, badge: val }))
                    }
                    inputClassName="w-36 py-0 px-1 text-xs"
                  />
                </span>
                <h2
                  id="modal-project-title"
                  className="mt-2 text-xl font-bold leading-snug text-white sm:text-2xl"
                >
                  <EditableText
                    value={project.title}
                    onChange={(val) =>
                      updateProject(project.id, (prev) => ({ ...prev, title: val }))
                    }
                  />
                </h2>
                <div className="mt-1 text-sm text-genians-teal">
                  <EditableText
                    value={project.subtitle}
                    onChange={(val) =>
                      updateProject(project.id, (prev) => ({ ...prev, subtitle: val }))
                    }
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="모달 닫기"
                className="rounded-lg border border-console-border bg-console-elevated p-2 text-gray-400 transition-colors hover:border-gray-500 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Meta Info */}
            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-gray-400">
              <span className="inline-flex items-center gap-1.5">
                <UserCheck className="h-3.5 w-3.5 shrink-0 text-genians-teal" />
                <EditableText
                  value={project.role}
                  onChange={(val) => updateProject(project.id, (prev) => ({ ...prev, role: val }))}
                  inputClassName="w-64"
                />
              </span>
              {isEditMode ? (
                <div className="flex w-full items-center gap-2">
                  <Github className="h-3.5 w-3.5 shrink-0 text-gray-400" />
                  <EditableText
                    value={project.githubUrl || ''}
                    placeholder="GitHub Repository URL"
                    onChange={(val) =>
                      updateProject(project.id, (prev) => ({ ...prev, githubUrl: val }))
                    }
                    className="font-mono text-xs text-gray-200"
                  />
                </div>
              ) : (
                project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-console-border bg-console-elevated px-2.5 py-1 text-gray-200 transition-colors hover:border-genians-green/60 hover:text-genians-green"
                  >
                    <Github className="h-3.5 w-3.5" />
                    Repository
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )
              )}
            </div>

            {/* Tech Stack */}
            <div className="mt-4">
              {isEditMode ? (
                <div>
                  <div className="mb-1 text-[11px] text-gray-400">
                    기술 스택 (쉼표 `,`로 구분하여 수정)
                  </div>
                  <EditableText
                    value={project.techStack.join(', ')}
                    onChange={(val) => handleTechStackStringChange(project.id, val)}
                    className="font-mono text-xs text-gray-200"
                  />
                </div>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-console-border bg-console-bg px-2.5 py-1 font-mono text-xs text-gray-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Visual Slot (Images + Drag & Drop Upload) */}
            <div className="mt-6 space-y-3">
              {project.images.length > 0 && (
                <div className="grid gap-3 sm:grid-cols-2">
                  {project.images.map((img, idx) => (
                    <figure
                      key={idx}
                      className="group relative overflow-hidden rounded-xl border border-console-border bg-console-bg"
                    >
                      <img
                        src={img.src}
                        alt={img.caption}
                        className="h-48 w-full object-contain bg-black/40"
                      />
                      {isEditMode && (
                        <button
                          type="button"
                          onClick={() =>
                            updateProject(project.id, (prev) => ({
                              ...prev,
                              images: prev.images.filter((_, i) => i !== idx),
                            }))
                          }
                          aria-label="이미지 삭제"
                          className="absolute right-2 top-2 rounded-lg border border-console-border bg-console-bg/90 p-1.5 text-gray-300 transition-colors hover:border-red-400 hover:text-red-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                      <figcaption className="border-t border-console-border px-3 py-2 text-xs text-gray-300">
                        <EditableText
                          value={img.caption}
                          placeholder="이미지 설명 입력"
                          onChange={(val) =>
                            updateProject(project.id, (prev) => ({
                              ...prev,
                              images: prev.images.map((item, i) =>
                                i === idx ? { ...item, caption: val } : item,
                              ),
                            }))
                          }
                        />
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}

              {/* YouTube Videos (Thumbnails & Inline Player) */}
              {(project.videos?.length ?? 0) > 0 && (
                <div className="grid gap-3 sm:grid-cols-2">
                  {(project.videos ?? []).map((video) => {
                    const isPlaying = playingVideoId === video.id;
                    return (
                      <figure
                        key={video.id}
                        className="group relative overflow-hidden rounded-xl border border-console-border bg-console-bg"
                      >
                        <div className="relative aspect-video w-full bg-black">
                          {isPlaying ? (
                            <iframe
                              src={getYouTubeEmbedUrl(video.videoId)}
                              title={video.title}
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                              className="h-full w-full border-0"
                            />
                          ) : (
                            <button
                              type="button"
                              onClick={() => setPlayingVideoId(video.id)}
                              className="relative h-full w-full focus:outline-none"
                              aria-label={`${video.title} 재생`}
                            >
                              <img
                                src={getYouTubeThumbnailUrl(video.videoId)}
                                alt={video.title}
                                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                              />
                              <div className="absolute inset-0 flex items-center justify-center bg-black/35 transition-colors group-hover:bg-black/20">
                                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 text-white shadow-lg transition-transform group-hover:scale-110">
                                  <Play className="ml-0.5 h-5 w-5 fill-current" />
                                </span>
                              </div>
                            </button>
                          )}
                        </div>

                        <div className="absolute right-2 top-2 flex items-center gap-1">
                          <a
                            href={video.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            title="유튜브에서 열기"
                            className="rounded-lg border border-console-border bg-console-bg/90 p-1.5 text-gray-300 transition-colors hover:border-genians-teal hover:text-genians-teal"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                          {isEditMode && (
                            <button
                              type="button"
                              onClick={() => {
                                if (playingVideoId === video.id) setPlayingVideoId(null);
                                updateProject(project.id, (prev) => ({
                                  ...prev,
                                  videos: (prev.videos ?? []).filter((v) => v.id !== video.id),
                                }));
                              }}
                              aria-label="영상 삭제"
                              className="rounded-lg border border-console-border bg-console-bg/90 p-1.5 text-gray-300 transition-colors hover:border-red-400 hover:text-red-400"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>

                        <figcaption className="flex items-center gap-2 border-t border-console-border px-3 py-2 text-xs text-gray-300">
                          <Youtube className="h-3.5 w-3.5 shrink-0 text-red-500" />
                          <div className="min-w-0 flex-1">
                            <EditableText
                              value={video.title}
                              placeholder="영상 제목 입력"
                              onChange={(val) =>
                                updateProject(project.id, (prev) => ({
                                  ...prev,
                                  videos: (prev.videos ?? []).map((v) =>
                                    v.id === video.id ? { ...v, title: val } : v,
                                  ),
                                }))
                              }
                            />
                          </div>
                        </figcaption>
                      </figure>
                    );
                  })}
                </div>
              )}

              {/* Attached Documents (PPT, PDF, Docs) */}
              {(projectDocs[project.id]?.length ?? 0) > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-gray-300">
                    <FileText className="h-3.5 w-3.5 text-genians-teal" />
                    첨부 문서 (PPT · PDF · 보고서)
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {(projectDocs[project.id] ?? []).map((doc) => {
                      const extBadge = getFileExtensionBadge(doc.name);
                      const isPdf = extBadge === 'PDF';
                      return (
                        <div
                          key={doc.id}
                          className="flex items-center justify-between gap-2 rounded-xl border border-console-border bg-console-bg/80 p-3"
                        >
                          <div className="flex min-w-0 flex-1 items-center gap-2.5">
                            <span className="shrink-0 rounded border border-genians-teal/40 bg-genians-teal/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-genians-teal">
                              {extBadge}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="truncate text-xs font-medium text-gray-200">
                                <EditableText
                                  value={doc.name}
                                  onChange={(val) =>
                                    updateProjectDocument(project.id, doc.id, val)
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
                                onClick={() => removeProjectDocument(project.id, doc.id)}
                                aria-label="문서 삭제"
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
                </div>
              )}

              {isEditMode && (
                <div className="space-y-3">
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
                    onDrop={(e) => handleDrop(e, project.id)}
                    onClick={() => fileInputRef.current?.click()}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        fileInputRef.current?.click();
                      }
                    }}
                    className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-4 py-7 text-center transition-colors ${
                      isDragging
                        ? 'border-genians-green bg-genians-green/10'
                        : 'border-genians-amber/50 bg-console-bg/70 hover:border-genians-green/70 hover:bg-console-bg'
                    }`}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*,.pdf,.ppt,.pptx,.doc,.docx,.hwp,.hwpx,.txt,.md"
                      multiple
                      className="hidden"
                      onChange={(e) => {
                        if (e.target.files && e.target.files.length > 0) {
                          void handleUploadedFiles(project.id, e.target.files);
                        }
                      }}
                    />
                    <UploadCloud
                      className={`h-8 w-8 ${
                        isDragging ? 'text-genians-green' : 'text-genians-amber'
                      }`}
                    />
                    <p className="mt-2 text-xs font-medium text-gray-200">
                      {isUploading
                        ? '파일 처리 중...'
                        : '이미지 · PPT · PDF · 문서를 여기에 드래그 앤 드롭하세요'}
                    </p>
                    <p className="mt-1 text-[11px] text-gray-400">
                      또는 클릭하여 파일 선택 (PNG/JPG/WEBP, PPT/PPTX, PDF, DOCX, HWP 등 지원)
                    </p>
                  </div>

                  {/* YouTube Video Add Bar */}
                  <div className="rounded-xl border border-console-border bg-console-bg/70 p-3.5">
                    <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-gray-200">
                      <Youtube className="h-4 w-4 text-red-500" />
                      유튜브 영상 추가 (썸네일 자동 생성)
                    </div>
                    <div className="flex flex-col gap-2 sm:flex-row">
                      <input
                        type="url"
                        value={youtubeUrlInput}
                        onChange={(e) => {
                          setYoutubeUrlInput(e.target.value);
                          if (youtubeError) setYoutubeError('');
                        }}
                        placeholder="YouTube URL (예: https://youtu.be/...)"
                        className="flex-[1.4] rounded-lg border border-console-border bg-console-surface px-3 py-1.5 font-mono text-xs text-gray-200 placeholder:text-gray-500 focus:border-genians-green focus:outline-none"
                      />
                      <input
                        type="text"
                        value={youtubeTitleInput}
                        onChange={(e) => setYoutubeTitleInput(e.target.value)}
                        placeholder="영상 제목 (선택)"
                        className="flex-1 rounded-lg border border-console-border bg-console-surface px-3 py-1.5 text-xs text-gray-200 placeholder:text-gray-500 focus:border-genians-green focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => handleAddYouTubeVideo(project.id)}
                        className="inline-flex shrink-0 items-center justify-center gap-1 rounded-lg bg-genians-green px-3 py-1.5 text-xs font-semibold text-console-bg transition-transform hover:scale-[1.02]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        추가
                      </button>
                    </div>
                    {youtubeError && <p className="mt-1.5 text-[11px] text-red-400">{youtubeError}</p>}
                  </div>
                </div>
              )}
            </div>

            {/* Background */}
            <div className="mt-6">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
                <ShieldAlert className="h-4 w-4 text-genians-amber" />
                프로젝트 배경 및 기획 의도
              </h3>
              <div className="mt-2 rounded-xl border border-console-border bg-console-elevated/60 p-4 text-sm leading-relaxed text-gray-300">
                <EditableText
                  value={project.background}
                  onChange={(val) =>
                    updateProject(project.id, (prev) => ({ ...prev, background: val }))
                  }
                  multiline
                  rows={4}
                />
              </div>
            </div>

            {/* Sections */}
            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Layers className="h-4 w-4 text-genians-teal" />
                  핵심 아키텍처 및 수행 내용
                </h3>
                {isEditMode && (
                  <button
                    type="button"
                    onClick={() =>
                      updateProject(project.id, (prev) => ({
                        ...prev,
                        sections: [
                          ...prev.sections,
                          { title: '새 섹션 제목', items: ['상세 내용을 입력하세요.'] },
                        ],
                      }))
                    }
                    className="inline-flex items-center gap-1 rounded-md border border-genians-teal/40 bg-genians-teal/10 px-2 py-0.5 text-xs text-genians-teal hover:bg-genians-teal/20"
                  >
                    <Plus className="h-3 w-3" />
                    섹션 추가
                  </button>
                )}
              </div>

              {project.sections.map((sec, secIdx) => (
                <div
                  key={secIdx}
                  className="rounded-xl border border-console-border bg-console-bg/60 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="flex-1 text-sm font-semibold text-genians-teal">
                      <EditableText
                        value={sec.title}
                        onChange={(val) =>
                          updateProject(project.id, (prev) => ({
                            ...prev,
                            sections: prev.sections.map((s, i) =>
                              i === secIdx ? { ...s, title: val } : s,
                            ),
                          }))
                        }
                      />
                    </h4>
                    {isEditMode && (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() =>
                            updateProject(project.id, (prev) => ({
                              ...prev,
                              sections: prev.sections.map((s, i) =>
                                i === secIdx
                                  ? { ...s, items: [...s.items, '새 항목을 입력하세요.'] }
                                  : s,
                              ),
                            }))
                          }
                          className="rounded border border-console-border px-1.5 py-0.5 text-[11px] text-genians-green hover:border-genians-green"
                        >
                          + 항목
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            updateProject(project.id, (prev) => ({
                              ...prev,
                              sections: prev.sections.filter((_, i) => i !== secIdx),
                            }))
                          }
                          aria-label="섹션 삭제"
                          className="rounded p-1 text-gray-500 hover:text-red-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>

                  <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-gray-300">
                    {sec.items.map((item, itemIdx) => (
                      <li key={itemIdx} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-genians-green" />
                        <div className="flex-1">
                          <EditableText
                            value={item}
                            onChange={(val) =>
                              updateProject(project.id, (prev) => ({
                                ...prev,
                                sections: prev.sections.map((s, i) =>
                                  i === secIdx
                                    ? {
                                        ...s,
                                        items: s.items.map((it, j) => (j === itemIdx ? val : it)),
                                      }
                                    : s,
                                ),
                              }))
                            }
                            multiline={isEditMode}
                            rows={2}
                          />
                        </div>
                        {isEditMode && (
                          <button
                            type="button"
                            onClick={() =>
                              updateProject(project.id, (prev) => ({
                                ...prev,
                                sections: prev.sections.map((s, i) =>
                                  i === secIdx
                                    ? { ...s, items: s.items.filter((_, j) => j !== itemIdx) }
                                    : s,
                                ),
                              }))
                            }
                            aria-label="항목 삭제"
                            className="mt-1 rounded p-1 text-gray-500 hover:text-red-400"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Insight */}
            <div className="mt-6 rounded-xl border border-genians-green/40 bg-genians-green/10 p-4">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-genians-green">
                <Sparkles className="h-4 w-4" />
                보안 솔루션 엔지니어링 인사이트 &amp; 직무 연계
              </h3>
              <div className="mt-2 text-sm leading-relaxed text-gray-200">
                <EditableText
                  value={project.insight}
                  onChange={(val) =>
                    updateProject(project.id, (prev) => ({ ...prev, insight: val }))
                  }
                  multiline
                  rows={3}
                />
              </div>
            </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
