import { Skills as SkillsType } from '@/types/portfolio';

interface SkillsProps {
  data: SkillsType;
  onEdit: () => void;
}

export function Skills({ data, onEdit }: SkillsProps) {
  if (!data || !data.technical) {
    return (
      <section id="skills-section" className="mb-20">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-4xl font-bold text-primary" data-testid="text-skills-title">Skills</h2>
          <button 
            className="edit-button" 
            onClick={onEdit}
            data-testid="button-edit-skills"
          >
            <i className="fas fa-edit mr-2"></i>Edit
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map(i => (
            <div key={i} className="animate-pulse">
              <div className="h-32 bg-muted rounded-lg"></div>
            </div>
          ))}
        </div>
      </section>
    );
  }
  return (
    <section id="skills-section" className="mb-20">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-4xl font-bold text-primary" data-testid="text-skills-title">Skills</h2>
        <button 
          className="edit-button" 
          onClick={onEdit}
          data-testid="button-edit-skills"
        >
          <i className="fas fa-edit mr-2"></i>Edit
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="tech-card p-6 rounded-lg">
          <h3 className="text-xl font-semibold text-secondary mb-4" data-testid="text-technical-skills-title">
            <i className="fas fa-cogs mr-2"></i>Technical Skills
          </h3>
          <div className="flex flex-wrap gap-2">
            {data.technical.map((skill, index) => (
              <span 
                key={index} 
                className="skill-tag"
                data-testid={`text-technical-skill-${index}`}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
        
        <div className="tech-card p-6 rounded-lg">
          <h3 className="text-xl font-semibold text-secondary mb-4" data-testid="text-languages-title">
            <i className="fas fa-code mr-2"></i>Programming Languages
          </h3>
          <div className="flex flex-wrap gap-2">
            {data.languages.map((language, index) => (
              <span 
                key={index} 
                className="skill-tag"
                data-testid={`text-language-${index}`}
              >
                {language}
              </span>
            ))}
          </div>
        </div>
        
        <div className="tech-card p-6 rounded-lg">
          <h3 className="text-xl font-semibold text-secondary mb-4" data-testid="text-tools-title">
            <i className="fas fa-tools mr-2"></i>Tools & Software
          </h3>
          <div className="flex flex-wrap gap-2">
            {data.tools.map((tool, index) => (
              <span 
                key={index} 
                className="skill-tag"
                data-testid={`text-tool-${index}`}
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
