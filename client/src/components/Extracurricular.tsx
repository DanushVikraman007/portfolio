interface ExtracurricularProps {
  data: string[];
  onEdit: () => void;
}

export function Extracurricular({ data, onEdit }: ExtracurricularProps) {
  if (!data || !Array.isArray(data)) {
    return (
      <section id="extracurricular-section" className="mb-20">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-4xl font-bold text-primary" data-testid="text-extracurricular-title">Extracurricular Activities</h2>
          <button 
            className="edit-button" 
            onClick={onEdit}
            data-testid="button-edit-extracurricular"
          >
            <i className="fas fa-edit mr-2"></i>Edit
          </button>
        </div>
        <div className="space-y-4">
          {[1, 2].map(i => (
            <div key={i} className="animate-pulse">
              <div className="h-20 bg-muted rounded-lg"></div>
            </div>
          ))}
        </div>
      </section>
    );
  }
  const getActivityIcon = (activity: string) => {
    const lowerActivity = activity.toLowerCase();
    if (lowerActivity.includes('swimming')) return 'fas fa-swimmer';
    if (lowerActivity.includes('hackathon') || lowerActivity.includes('competition')) return 'fas fa-trophy';
    if (lowerActivity.includes('sport')) return 'fas fa-running';
    return 'fas fa-star';
  };

  return (
    <section id="extracurricular-section" className="mb-20">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-4xl font-bold text-primary" data-testid="text-extracurricular-title">Extracurricular Activities</h2>
        <button 
          className="edit-button" 
          onClick={onEdit}
          data-testid="button-edit-extracurricular"
        >
          <i className="fas fa-edit mr-2"></i>Edit
        </button>
      </div>
      
      <div className="space-y-4">
        {data.map((activity, index) => (
          <div 
            key={index} 
            className="tech-card p-6 rounded-lg"
            data-testid={`card-extracurricular-${index}`}
          >
            <div className="flex items-center">
              <i className={`${getActivityIcon(activity)} text-accent text-2xl mr-4`}></i>
              <span className="text-lg text-foreground" data-testid={`text-extracurricular-${index}`}>
                {activity}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
