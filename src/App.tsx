import { useState } from 'react';
import { Header } from './components/Header';
import { HeroProfile } from './components/HeroProfile';
import { ProjectGrid } from './components/ProjectGrid';
import { ProjectModal } from './components/ProjectModal';
import { ProfileModal } from './components/ProfileModal';
import { AspirationFooter } from './components/AspirationFooter';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';

function PortfolioContent() {
  const { projects } = usePortfolio();
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isAspirationOpen, setIsAspirationOpen] = useState(false);

  const selectedProject = projects.find((p) => p.id === selectedProjectId) ?? null;

  return (
    <div className="flex min-h-screen flex-col lg:h-screen lg:overflow-hidden">
      <Header onOpenAspiration={() => setIsAspirationOpen(true)} />

      <main className="mx-auto grid w-full max-w-[1440px] flex-1 gap-4 p-4 sm:p-6 lg:min-h-0 lg:grid-cols-12">
        {/* Left Column: Large Profile Card */}
        <section className="lg:col-span-4 lg:min-h-0">
          <HeroProfile onOpenProfile={() => setIsProfileOpen(true)} />
        </section>

        {/* Right Column: Main & Sub Projects */}
        <section className="flex flex-col lg:col-span-8 lg:min-h-0">
          <ProjectGrid
            projects={projects}
            onSelectProject={(project) => setSelectedProjectId(project.id)}
          />
        </section>
      </main>

      <AspirationFooter
        isModalOpen={isAspirationOpen}
        onCloseModal={() => setIsAspirationOpen(false)}
      />

      <ProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProjectId(null)} />
    </div>
  );
}

export function App() {
  return (
    <PortfolioProvider>
      <PortfolioContent />
    </PortfolioProvider>
  );
}

export default App;
