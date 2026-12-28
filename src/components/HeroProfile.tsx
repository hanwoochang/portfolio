import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Phone,
  Cake,
  Mail,
  GraduationCap,
  Shield,
  Award,
  Github,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { EditableText } from './EditableText';

interface HeroProfileProps {
  onOpenProfile: () => void;
}

export const HeroProfile: React.FC<HeroProfileProps> = ({ onOpenProfile }) => {
  const { profile, updateProfile, isEditMode } = usePortfolio();

  return (
    <motion.div
      whileHover={{ scale: isEditMode ? 1 : 1.015 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      onClick={onOpenProfile}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenProfile();
        }
      }}
      className="group flex h-full cursor-pointer flex-col justify-between rounded-2xl border border-console-border bg-console-surface/90 p-5 transition-colors hover:border-genians-green hover:bg-console-elevated hover:shadow-xl hover:shadow-genians-green/10 focus:outline-none focus:ring-2 focus:ring-genians-green"
    >
      {/* Top Header */}
      <div className="min-h-0 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 border-b border-console-border pb-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-genians-green/40 bg-genians-green/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-genians-green">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-genians-green" />
              RESUME SUMMARY
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-gray-400 transition-colors group-hover:text-genians-green">
              세부사항
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>

          {/* Profile Photo & Identity Header */}
          {profile.photoUrl && (
            <div className="mt-3.5 flex items-center gap-3.5 border-b border-console-border/80 pb-3.5">
              <img
                src={profile.photoUrl}
                alt={`${profile.name} 증명사진`}
                className="h-24 w-[76px] shrink-0 rounded-xl border border-console-border bg-console-bg object-cover object-top shadow-md"
              />
              <div className="min-w-0 flex-1 space-y-1">
                <div className="text-base font-bold text-white">
                  <EditableText
                    value={profile.name}
                    onChange={(val) => updateProfile((prev) => ({ ...prev, name: val }))}
                  />
                </div>
                <div className="font-mono text-xs text-genians-teal">
                  <EditableText
                    value={profile.englishName}
                    onChange={(val) => updateProfile((prev) => ({ ...prev, englishName: val }))}
                  />
                </div>
                <div className="truncate text-[11px] text-gray-400">
                  {profile.targetCompany} · {profile.roleTitle}
                </div>
              </div>
            </div>
          )}

          {/* Resume Fields in Requested Order */}
          <div className="mt-3 space-y-2 text-xs">
            {/* 3. 전화번호 */}
            <div className="flex items-center justify-between gap-3">
              <span className="flex shrink-0 items-center gap-1.5 text-gray-400">
                <Phone className="h-3.5 w-3.5 text-genians-teal" />
                전화번호
              </span>
              <span className="text-right font-mono text-gray-200">
                <EditableText
                  value={profile.phone}
                  onChange={(val) => updateProfile((prev) => ({ ...prev, phone: val }))}
                  inputClassName="text-right"
                />
              </span>
            </div>

            {/* 4. 생년월일 */}
            <div className="flex items-center justify-between gap-3">
              <span className="flex shrink-0 items-center gap-1.5 text-gray-400">
                <Cake className="h-3.5 w-3.5 text-genians-teal" />
                생년월일
              </span>
              <span className="text-right font-mono text-gray-200">
                <EditableText
                  value={profile.birthDate}
                  onChange={(val) => updateProfile((prev) => ({ ...prev, birthDate: val }))}
                  inputClassName="text-right"
                />
              </span>
            </div>

            {/* 5. 이메일 */}
            <div className="flex items-center justify-between gap-3">
              <span className="flex shrink-0 items-center gap-1.5 text-gray-400">
                <Mail className="h-3.5 w-3.5 text-genians-teal" />
                이메일
              </span>
              <span className="truncate text-right font-mono text-gray-200">
                <EditableText
                  value={profile.email}
                  onChange={(val) => updateProfile((prev) => ({ ...prev, email: val }))}
                  inputClassName="text-right"
                />
              </span>
            </div>

            {/* 6. 학력 사항 (고등학교 / 대학교) */}
            <div className="border-t border-console-border/80 pt-2.5">
              <div className="mb-1.5 flex items-center gap-1.5 font-semibold text-gray-300">
                <GraduationCap className="h-3.5 w-3.5 text-genians-green" />
                학력 사항
              </div>
              <div className="space-y-1.5 pl-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="shrink-0 text-gray-400">고등학교</span>
                  <span className="truncate text-right text-gray-200">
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
                      inputClassName="text-right"
                    />
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="shrink-0 text-gray-400">대학교</span>
                  <span className="truncate text-right text-gray-200">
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
                      inputClassName="text-right"
                    />
                  </span>
                </div>
              </div>
            </div>

            {/* 7. 병역 */}
            <div className="flex items-center justify-between gap-3 border-t border-console-border/80 pt-2.5">
              <span className="flex shrink-0 items-center gap-1.5 font-semibold text-gray-300">
                <Shield className="h-3.5 w-3.5 text-genians-green" />
                병역
              </span>
              <span className="text-right text-gray-200">
                <EditableText
                  value={profile.military.status}
                  onChange={(val) =>
                    updateProfile((prev) => ({
                      ...prev,
                      military: { ...prev.military, status: val },
                    }))
                  }
                  inputClassName="text-right"
                />
              </span>
            </div>

            {/* 8. 자격 사항 */}
            <div className="border-t border-console-border/80 pt-2.5">
              <div className="mb-1.5 flex items-center justify-between">
                <span className="flex items-center gap-1.5 font-semibold text-gray-300">
                  <Award className="h-3.5 w-3.5 text-genians-green" />
                  자격 사항
                </span>
                <span className="text-[10px] text-gray-500">클릭 시 취득일 확인</span>
              </div>
              <div className="flex flex-wrap gap-1.5 pl-5">
                {profile.certifications.map((cert, idx) => (
                  <span
                    key={idx}
                    className="rounded-md border border-console-border bg-console-bg/70 px-2 py-0.5 text-[11px] text-gray-200"
                  >
                    {cert.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-4 flex items-center justify-between gap-2 border-t border-console-border pt-3">
        <span className="text-[11px] font-medium text-genians-green">
          클릭하여 졸업·병역·취득일 세부정보 보기
        </span>
        <a
          href={profile.links.github}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center gap-1.5 rounded-lg border border-console-border bg-console-bg px-2.5 py-1 text-xs text-gray-300 transition-colors hover:border-genians-teal/60 hover:text-genians-teal"
        >
          <Github className="h-3.5 w-3.5" />
          GitHub
        </a>
      </div>
    </motion.div>
  );
};
