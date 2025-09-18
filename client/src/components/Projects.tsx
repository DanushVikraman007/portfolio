import { Project } from '@/types/portfolio';

interface ProjectsProps {
  data: Project[];
  onEdit: () => void;
}

export function Projects({ data, onEdit }: ProjectsProps) {
  if (!data || !Array.isArray(data)) {
    return (
      <section id="projects-section" className="mb-20">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-4xl font-bold text-primary" data-testid="text-projects-title">Projects</h2>
          <button 
            className="edit-button" 
            onClick={onEdit}
            data-testid="button-edit-projects"
          >
            <i className="fas fa-edit mr-2"></i>Edit
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="animate-pulse">
              <div className="h-48 bg-muted rounded-lg"></div>
            </div>
          ))}
        </div>
      </section>
    );
  }
  const getProjectIcon = (title: string) => {
    const lowerTitle = title.toLowerCase();
    if (lowerTitle.includes('multiplier') || lowerTitle.includes('vedic')) return 'fas fa-microchip';
    if (lowerTitle.includes('sram') || lowerTitle.includes('memory')) return 'fas fa-memory';
    if (lowerTitle.includes('kicad') || lowerTitle.includes('pcb')) return 'fas fa-circuit-board';
    if (lowerTitle.includes('game') || lowerTitle.includes('rock paper scissors')) return 'fas fa-gamepad';
    if (lowerTitle.includes('encryption') || lowerTitle.includes('rsa')) return 'fas fa-lock';
    if (lowerTitle.includes('quantum') || lowerTitle.includes('atom')) return 'fas fa-atom';
    if (lowerTitle.includes('signal') || lowerTitle.includes('transmission')) return 'fas fa-broadcast-tower';
    if (lowerTitle.includes('risc') || lowerTitle.includes('processor')) return 'fas fa-cpu';
    return 'fas fa-project-diagram';
  };

  return (
    <section id="projects-section" className="mb-20">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-4xl font-bold text-primary" data-testid="text-projects-title">Projects</h2>
        <button 
          className="edit-button" 
          onClick={onEdit}
          data-testid="button-edit-projects"
        >
          <i className="fas fa-edit mr-2"></i>Edit
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.map((project, index) => (
          <div 
            key={index} 
            className="tech-card p-6 rounded-lg h-full flex flex-col"
            data-testid={`card-project-${index}`}
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-xl font-semibold text-foreground" data-testid={`text-project-title-${index}`}>
                {project.title}
              </h3>
              <i className={`${getProjectIcon(project.title)} text-2xl text-accent`}></i>
            </div>
            <p className="text-muted-foreground mb-4 flex-1" data-testid={`text-project-desc-${index}`}>
              {project.desc}
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tools.map((tool, toolIndex) => (
                <span 
                  key={toolIndex} 
                  className="tool-tag"
                  data-testid={`text-project-tool-${index}-${toolIndex}`}
                >
                  {tool}
                </span>
              ))}
            </div>
            {project.link && (
              <div className="mt-auto">
                <a 
                  href={project.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:text-secondary transition-colors text-sm"
                  data-testid={`link-project-${index}`}
                >
                  <i className="fas fa-external-link-alt mr-1"></i>View Research Paper
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
