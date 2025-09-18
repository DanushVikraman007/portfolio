interface CertificationsProps {
  data: string[];
  onEdit: () => void;
}

export function Certifications({ data, onEdit }: CertificationsProps) {
  if (!data || !Array.isArray(data)) {
    return (
      <section id="certifications-section" className="mb-20">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-4xl font-bold text-primary" data-testid="text-certifications-title">Certifications</h2>
          <button 
            className="edit-button" 
            onClick={onEdit}
            data-testid="button-edit-certifications"
          >
            <i className="fas fa-edit mr-2"></i>Edit
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="animate-pulse">
              <div className="h-16 bg-muted rounded-lg"></div>
            </div>
          ))}
        </div>
      </section>
    );
  }
  return (
    <section id="certifications-section" className="mb-20">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-4xl font-bold text-primary" data-testid="text-certifications-title">Certifications</h2>
        <button 
          className="edit-button" 
          onClick={onEdit}
          data-testid="button-edit-certifications"
        >
          <i className="fas fa-edit mr-2"></i>Edit
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {data.map((cert, index) => (
          <div 
            key={index} 
            className="tech-card p-4 rounded-lg flex items-center"
            data-testid={`card-certification-${index}`}
          >
            <i className="fas fa-certificate text-secondary text-xl mr-4"></i>
            <span className="text-foreground" data-testid={`text-certification-${index}`}>{cert}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
