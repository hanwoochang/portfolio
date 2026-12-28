import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Shield, Network, Code2 } from 'lucide-react';
import { ProjectItem } from '../types/portfolio';
import { usePortfolio } from '../context/PortfolioContext';
import { EditableText } from './EditableText';

interface ProjectCardProps {
  project: ProjectItem;
  isHovered: boolean;
  isDimmed: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onClick: () => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  isHovered,
  isDimmed,
  onHoverStart,
  onHoverEnd,
  onClick,
}) => {
  const { isEditMode, updateProject } = usePortfolio();
  const isMain = project.category === 'main';

  const Icon =
    project.id === 'ztna-platform'
      ? Shield
      : project.id === 'vpn-analysis'
        ? Network
        : Code2;

  return (
    <motion.article
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      onClick={onClick}
      animate={{
        scale: isEditMode ? 1 : isHovered ? 1.03 : isDimmed ? 0.97 : 1,
        opacity: isEditMode ? 1 : isDimmed ? 0.55 : 1,
      }}
      transition={{ type: 'spring', stiffness: 310, damping: 24 }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      className={`group relative flex h-full min-h-0 cursor-pointer flex-col overflow-hidden rounded-2xl border p-5 transition-colors focus:outline-none focus:ring-2 focus:ring-genians-green sm:p-6 ${
        isHovered
          ? isMain
            ? 'border-genians-green bg-console-elevated shadow-xl shadow-genians-green/10'
            : 'border-genians-teal bg-console-elevated shadow-xl shadow-genians-teal/10'
          : 'border-console-border bg-console-surface/90'
      }`}
    >
      <div className="-mr-3 flex min-h-0 flex-1 flex-col justify-between overflow-y-auto pr-3">
        <div>
          <div className="mb-3 flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                isMain
                  ? 'border-genians-green/40 bg-genians-green/10 text-genians-green'
                  : 'border-genians-teal/40 bg-genians-teal/10 text-genians-teal'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <EditableText
                value={project.badge}
                onChange={(val) => updateProject(project.id, (prev) => ({ ...prev, badge: val }))}
                inputClassName="w-28 py-0 px-1 text-[11px]"
              />
            </span>

            <ArrowUpRight className="h-4 w-4 text-gray-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
          </div>

          <h3
            className={`font-bold leading-snug text-white transition-colors group-hover:text-genians-green ${
              isMain ? 'text-lg xl:text-xl' : 'text-base xl:text-lg'
            }`}
          >
            <EditableText
              value={project.title}
              onChange={(val) => updateProject(project.id, (prev) => ({ ...prev, title: val }))}
              multiline={isEditMode}
              rows={2}
            />
          </h3>
        </div>

        <div className="mt-4 flex shrink-0 items-center gap-1.5 overflow-hidden pt-3">
          {project.techStack.slice(0, isMain ? 3 : 2).map((tech) => (
            <span
              key={tech}
              className="truncate whitespace-nowrap rounded-md border border-console-border bg-console-bg/70 px-2 py-0.5 font-mono text-[11px] text-gray-300"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > (isMain ? 3 : 2) && (
            <span className="shrink-0 whitespace-nowrap px-1 py-0.5 font-mono text-[11px] text-gray-500">
              +{project.techStack.length - (isMain ? 3 : 2)}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
};
