import React, { useState } from 'react';
import { ProjectItem } from '../types/portfolio';
import { ProjectCard } from './ProjectCard';

interface ProjectGridProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

export const ProjectGrid: React.FC<ProjectGridProps> = ({ projects, onSelectProject }) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const mainProjects = projects.filter((p) => p.category === 'main');
  const subProjects = projects.filter((p) => p.category === 'sub');

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3.5">
      {/* Main Projects (Top Row) */}
      <div className="flex min-h-0 flex-[1.25] flex-col">
        <div className="mb-2 flex items-center justify-between">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-genians-green">
            Main Security Projects (클릭하여 상세 보기)
          </span>
          <span className="font-mono text-[11px] text-gray-500">01 — 02</span>
        </div>
        <div className="grid min-h-0 flex-1 gap-3.5 md:grid-cols-2">
          {mainProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              isHovered={hoveredId === project.id}
              isDimmed={hoveredId !== null && hoveredId !== project.id}
              onHoverStart={() => setHoveredId(project.id)}
              onHoverEnd={() => setHoveredId(null)}
              onClick={() => onSelectProject(project)}
            />
          ))}
        </div>
      </div>

      {/* Sub Projects (Bottom Row) */}
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="mb-2 flex items-center justify-between">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-genians-teal">
            Sub Projects · Collaboration / AI / Fullstack
          </span>
          <span className="font-mono text-[11px] text-gray-500">03 — 05</span>
        </div>
        <div className="grid min-h-0 flex-1 gap-3.5 md:grid-cols-3">
          {subProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              isHovered={hoveredId === project.id}
              isDimmed={hoveredId !== null && hoveredId !== project.id}
              onHoverStart={() => setHoveredId(project.id)}
              onHoverEnd={() => setHoveredId(null)}
              onClick={() => onSelectProject(project)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
