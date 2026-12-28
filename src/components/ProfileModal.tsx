import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  User,
  Mail,
  Phone,
  Cake,
  GraduationCap,
  Shield,
  Award,
  Github,
  ExternalLink,
  Briefcase,
  MapPin,
  Plus,
  Trash2,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { EditableText } from './EditableText';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({ isOpen, onClose }) => {
  const { profile, updateProfile, isEditMode } = usePortfolio();

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleCertFieldChange = (
    idx: number,
    field: 'name' | 'acquiredDate' | 'issuer',
    val: string,
  ) => {
    updateProfile((prev) => ({
      ...prev,
      certifications: prev.certifications.map((c, i) =>
        i === idx ? { ...c, [field]: val } : c,
      ),
    }));
  };

  const handleAddCert = () => {
    updateProfile((prev) => ({
      ...prev,
      certifications: [
        ...prev.certifications,
        { name: '새 자격증', acquiredDate: '202X.XX.XX', issuer: '발급기관 입력' },
      ],
    }));
  };

  const handleRemoveCert = (idx: number) => {
    updateProfile((prev) => ({
      ...prev,
      certifications: prev.certifications.filter((_, i) => i !== idx),
    }));
  };

  const handleActivityChange = (idx: number, val: string) => {
    updateProfile((prev) => ({
      ...prev,
      activities: prev.activities.map((a, i) => (i === idx ? val : a)),
    }));
  };

  const handleAddActivity = () => {
    updateProfile((prev) => ({
      ...prev,
      activities: [...prev.activities, '새 활동 입력'],
    }));
  };

  const handleRemoveActivity = (idx: number) => {
    updateProfile((prev) => ({
      ...prev,
      activities: prev.activities.filter((_, i) => i !== idx),
    }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-profile-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-console-border bg-console-surface p-6 shadow-2xl sm:p-8"
          >
            {/* Unified Scrollable Content */}
            <div className="-mr-4 min-h-0 flex-1 overflow-y-auto pr-4 sm:-mr-6 sm:pr-6">
              {/* Header */}
              <div className="flex items-start justify-between gap-4 border-b border-console-border pb-5">
              <div className="flex flex-1 items-center gap-4">
                {profile.photoUrl && (
                  <img
                    src={profile.photoUrl}
                    alt={`${profile.name} 증명사진`}
                    className="h-28 w-[88px] shrink-0 rounded-xl border border-console-border bg-console-bg object-cover object-top shadow-md"
                  />
                )}
                <div className="min-w-0 flex-1">
                  <span className="inline-block rounded-md border border-genians-green/40 bg-genians-green/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-genians-green">
                    RESUME // DETAIL
                  </span>
                  <h2 id="modal-profile-title" className="mt-2 text-2xl font-bold text-white">
                    <EditableText
                      value={profile.name}
                      onChange={(val) => updateProfile((prev) => ({ ...prev, name: val }))}
                    />
                  </h2>
                  <div className="mt-1 flex flex-wrap items-center gap-1.5 text-sm text-genians-teal">
                    <EditableText
                      value={profile.targetCompany}
                      onChange={(val) => updateProfile((prev) => ({ ...prev, targetCompany: val }))}
                      inputClassName="w-36"
                    />
                    <span>·</span>
                    <EditableText
                      value={profile.roleTitle}
                      onChange={(val) => updateProfile((prev) => ({ ...prev, roleTitle: val }))}
                      inputClassName="w-56"
                    />
                  </div>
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

            {/* Core Identity */}
            <div className="mt-5 rounded-xl border border-genians-green/30 bg-genians-green/5 p-4 text-sm leading-relaxed text-gray-200">
              <EditableText
                value={profile.coreIdentity}
                onChange={(val) => updateProfile((prev) => ({ ...prev, coreIdentity: val }))}
                multiline
                rows={2}
              />
            </div>

            {/* Basic Info Grid */}
            <div className="mt-5 grid gap-3 rounded-xl border border-console-border bg-console-bg/60 p-4 text-sm sm:grid-cols-2">
              <div className="flex items-center gap-2.5">
                <User className="h-4 w-4 shrink-0 text-genians-teal" />
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] text-gray-500">한문이름</div>
                  <div className="text-xs text-gray-200">
                    <EditableText
                      value={profile.hanjaName}
                      onChange={(val) => updateProfile((prev) => ({ ...prev, hanjaName: val }))}
                    />
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <User className="h-4 w-4 shrink-0 text-genians-teal" />
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] text-gray-500">영문이름</div>
                  <div className="font-mono text-xs text-gray-200">
                    <EditableText
                      value={profile.englishName}
                      onChange={(val) => updateProfile((prev) => ({ ...prev, englishName: val }))}
                    />
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Cake className="h-4 w-4 shrink-0 text-genians-teal" />
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] text-gray-500">생년월일</div>
                  <div className="font-mono text-xs text-gray-200">
                    <EditableText
                      value={profile.birthDate}
                      onChange={(val) => updateProfile((prev) => ({ ...prev, birthDate: val }))}
                    />
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-genians-teal" />
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] text-gray-500">전화번호</div>
                  <div className="font-mono text-xs text-gray-200">
                    <EditableText
                      value={profile.phone}
                      onChange={(val) => updateProfile((prev) => ({ ...prev, phone: val }))}
                    />
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-genians-teal" />
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] text-gray-500">이메일</div>
                  <div className="font-mono text-xs text-gray-200">
                    <EditableText
                      value={profile.email}
                      onChange={(val) => updateProfile((prev) => ({ ...prev, email: val }))}
                    />
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-genians-teal" />
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] text-gray-500">거주지</div>
                  <div className="text-xs text-gray-200">
                    <EditableText
                      value={profile.location}
                      onChange={(val) => updateProfile((prev) => ({ ...prev, location: val }))}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Education Details */}
            <div className="mt-5">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
                <GraduationCap className="h-4 w-4 text-genians-green" />
                학력 사항 (재학/졸업 기간 및 전공)
              </h3>
              <div className="mt-2 space-y-2.5">
                {/* High School */}
                <div className="rounded-xl border border-console-border bg-console-elevated/60 p-4 text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-white">
                      <EditableText
                        value={profile.education.highSchool.schoolName}
                        onChange={(val) =>
                          updateProfile((prev) => ({
                            ...prev,
                            education: {
                              ...prev.education,
                              highSchool: { ...prev.education.highSchool, schoolName: val },
                            },
                          }))
                        }
                      />
                    </span>
                    <span className="rounded bg-console-bg px-2 py-0.5 font-mono text-xs text-genians-teal">
                      <EditableText
                        value={profile.education.highSchool.period}
                        onChange={(val) =>
                          updateProfile((prev) => ({
                            ...prev,
                            education: {
                              ...prev.education,
                              highSchool: { ...prev.education.highSchool, period: val },
                            },
                          }))
                        }
                        inputClassName="w-36"
                      />
                    </span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-300">
                    <EditableText
                      value={profile.education.highSchool.majorOrTrack}
                      onChange={(val) =>
                        updateProfile((prev) => ({
                          ...prev,
                          education: {
                            ...prev.education,
                            highSchool: { ...prev.education.highSchool, majorOrTrack: val },
                          },
                        }))
                      }
                      inputClassName="w-56"
                    />
                    <span className="text-genians-green">
                      <EditableText
                        value={profile.education.highSchool.status}
                        onChange={(val) =>
                          updateProfile((prev) => ({
                            ...prev,
                            education: {
                              ...prev.education,
                              highSchool: { ...prev.education.highSchool, status: val },
                            },
                          }))
                        }
                        inputClassName="w-24 text-right"
                      />
                    </span>
                  </div>
                </div>

                {/* University */}
                <div className="rounded-xl border border-console-border bg-console-elevated/60 p-4 text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-white">
                      <EditableText
                        value={profile.education.university.schoolName}
                        onChange={(val) =>
                          updateProfile((prev) => ({
                            ...prev,
                            education: {
                              ...prev.education,
                              university: { ...prev.education.university, schoolName: val },
                            },
                          }))
                        }
                      />
                    </span>
                    <span className="rounded bg-console-bg px-2 py-0.5 font-mono text-xs text-genians-teal">
                      <EditableText
                        value={profile.education.university.period}
                        onChange={(val) =>
                          updateProfile((prev) => ({
                            ...prev,
                            education: {
                              ...prev.education,
                              university: { ...prev.education.university, period: val },
                            },
                          }))
                        }
                        inputClassName="w-36"
                      />
                    </span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-300">
                    <EditableText
                      value={profile.education.university.majorOrTrack}
                      onChange={(val) =>
                        updateProfile((prev) => ({
                          ...prev,
                          education: {
                            ...prev.education,
                            university: { ...prev.education.university, majorOrTrack: val },
                          },
                        }))
                      }
                      inputClassName="w-64"
                    />
                    <span className="text-genians-green">
                      <EditableText
                        value={profile.education.university.status}
                        onChange={(val) =>
                          updateProfile((prev) => ({
                            ...prev,
                            education: {
                              ...prev.education,
                              university: { ...prev.education.university, status: val },
                            },
                          }))
                        }
                        inputClassName="w-24 text-right"
                      />
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Military */}
            <div className="mt-5">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
                <Shield className="h-4 w-4 text-genians-green" />
                병역 사항
              </h3>
              <div className="mt-2 rounded-xl border border-console-border bg-console-elevated/60 p-4 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-white">
                    <EditableText
                      value={profile.military.status}
                      onChange={(val) =>
                        updateProfile((prev) => ({
                          ...prev,
                          military: { ...prev.military, status: val },
                        }))
                      }
                      inputClassName="w-40"
                    />
                  </span>
                  <span className="rounded bg-console-bg px-2 py-0.5 font-mono text-xs text-genians-teal">
                    <EditableText
                      value={profile.military.period}
                      onChange={(val) =>
                        updateProfile((prev) => ({
                          ...prev,
                          military: { ...prev.military, period: val },
                        }))
                      }
                      inputClassName="w-36"
                    />
                  </span>
                </div>
                <div className="mt-1.5 text-xs text-gray-300">
                  <EditableText
                    value={profile.military.branchAndRank}
                    onChange={(val) =>
                      updateProfile((prev) => ({
                        ...prev,
                        military: { ...prev.military, branchAndRank: val },
                      }))
                    }
                  />
                </div>
              </div>
            </div>

            {/* Certifications with Acquired Date & Issuer */}
            <div className="mt-5">
              <div className="flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Award className="h-4 w-4 text-genians-green" />
                  자격 사항 (취득일 · 발급기관)
                </h3>
                {isEditMode && (
                  <button
                    type="button"
                    onClick={handleAddCert}
                    className="inline-flex items-center gap-1 rounded-md border border-genians-green/40 bg-genians-green/10 px-2 py-0.5 text-xs text-genians-green hover:bg-genians-green/20"
                  >
                    <Plus className="h-3 w-3" />
                    추가
                  </button>
                )}
              </div>
              <div className="mt-2 space-y-2">
                {profile.certifications.map((cert, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col justify-between gap-2 rounded-xl border border-console-border bg-console-elevated/60 p-3.5 text-sm sm:flex-row sm:items-center"
                  >
                    <div className="flex items-center gap-2 font-medium text-white">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-genians-green" />
                      <EditableText
                        value={cert.name}
                        onChange={(val) => handleCertFieldChange(idx, 'name', val)}
                      />
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-gray-300">
                      <span className="rounded bg-console-bg px-2 py-0.5 font-mono text-genians-teal">
                        <EditableText
                          value={cert.acquiredDate}
                          onChange={(val) => handleCertFieldChange(idx, 'acquiredDate', val)}
                          inputClassName="w-28"
                        />
                      </span>
                      <span className="text-gray-400">
                        <EditableText
                          value={cert.issuer}
                          onChange={(val) => handleCertFieldChange(idx, 'issuer', val)}
                          inputClassName="w-36"
                        />
                      </span>
                      {isEditMode && (
                        <button
                          type="button"
                          onClick={() => handleRemoveCert(idx)}
                          aria-label="자격증 삭제"
                          className="rounded p-1 text-gray-500 hover:text-red-400"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Activities */}
            <div className="mt-5">
              <div className="flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Briefcase className="h-4 w-4 text-genians-teal" />
                  주요 활동 및 기록
                </h3>
                {isEditMode && (
                  <button
                    type="button"
                    onClick={handleAddActivity}
                    className="inline-flex items-center gap-1 rounded-md border border-genians-teal/40 bg-genians-teal/10 px-2 py-0.5 text-xs text-genians-teal hover:bg-genians-teal/20"
                  >
                    <Plus className="h-3 w-3" />
                    추가
                  </button>
                )}
              </div>
              <ul className="mt-2 space-y-1.5 rounded-xl border border-console-border bg-console-elevated/60 p-4 text-sm text-gray-300">
                {profile.activities.map((act, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-genians-teal" />
                    <div className="flex-1">
                      <EditableText
                        value={act}
                        onChange={(val) => handleActivityChange(idx, val)}
                      />
                    </div>
                    {isEditMode && (
                      <button
                        type="button"
                        onClick={() => handleRemoveActivity(idx)}
                        aria-label="활동 삭제"
                        className="rounded p-1 text-gray-500 hover:text-red-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Links */}
            <div className="mt-6 border-t border-console-border pt-5">
              {isEditMode ? (
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <div className="mb-1 text-[11px] text-gray-400">GitHub URL</div>
                    <EditableText
                      value={profile.links.github}
                      onChange={(val) =>
                        updateProfile((prev) => ({
                          ...prev,
                          links: { ...prev.links, github: val },
                        }))
                      }
                      className="font-mono text-xs text-gray-200"
                    />
                  </div>
                  <div>
                    <div className="mb-1 text-[11px] text-gray-400">ZTNA Repo URL</div>
                    <EditableText
                      value={profile.links.mainRepo}
                      onChange={(val) =>
                        updateProfile((prev) => ({
                          ...prev,
                          links: { ...prev.links, mainRepo: val },
                        }))
                      }
                      className="font-mono text-xs text-gray-200"
                    />
                  </div>
                </div>
              ) : (
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={profile.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-genians-green px-3.5 py-2 text-xs font-semibold text-console-bg transition-transform hover:scale-[1.02]"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                    <ExternalLink className="h-3 w-3" />
                  </a>
                  <a
                    href={profile.links.mainRepo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-genians-teal/40 bg-genians-teal/10 px-3.5 py-2 text-xs font-medium text-genians-teal transition-colors hover:bg-genians-teal/20"
                  >
                    <Github className="h-4 w-4" />
                    ZTNA Repository
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              )}
            </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
