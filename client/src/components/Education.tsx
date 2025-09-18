import { Education as EducationType } from '@/types/portfolio';

interface EducationProps {
  data: EducationType[];
  onEdit: () => void;
}

export function Education({ data, onEdit }: EducationProps) {
  if (!data || !Array.isArray(data)) {
    return (
      <section id="education-section" className="mb-20">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-4xl font-bold text-primary" data-testid="text-education-title">Education</h2>
          <button 
            className="edit-button" 
            onClick={onEdit}
            data-testid="button-edit-education"
          >
            <i className="fas fa-edit mr-2"></i>Edit
          </button>
        </div>
        <div className="animate-pulse space-y-6">
          <div className="h-24 bg-muted rounded-lg"></div>
          <div className="h-24 bg-muted rounded-lg"></div>
        </div>
      </section>
    );
  }
  const getIcon = (degree: string) => {
    if (degree.toLowerCase().includes('b.tech') || degree.toLowerCase().includes('bachelor')) {
      return 'fas fa-graduation-cap';
    }
    return 'fas fa-school';
  };

  return (
    <section id="education-section" className="mb-20">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-4xl font-bold text-primary" data-testid="text-education-title">Education</h2>
        <button 
          className="edit-button" 
          onClick={onEdit}
          data-testid="button-edit-education"
        >
          <i className="fas fa-edit mr-2"></i>Edit
        </button>
      </div>
      
      <div className="space-y-6">
        {data.map((edu, index) => (
          <div 
            key={index} 
            className="tech-card p-6 rounded-lg"
            data-testid={`card-education-${index}`}
          >
            <div className="flex flex-col md:flex-row md:justify-between md:items-start">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-foreground mb-2" data-testid={`text-degree-${index}`}>
                  {edu.degree}
                </h3>
                <p className="text-lg text-muted-foreground mb-2" data-testid={`text-school-${index}`}>
                  {edu.school}
                </p>
                <p className="text-secondary font-medium" data-testid={`text-grade-${index}`}>
                  {edu.grade}
                </p>
              </div>
              <div className="mt-4 md:mt-0">
                <i className={`${getIcon(edu.degree)} text-3xl text-accent`}></i>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
