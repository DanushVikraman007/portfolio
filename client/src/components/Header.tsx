import { PortfolioData } from '@/types/portfolio';

interface HeaderProps {
  data: PortfolioData;
  onEdit: () => void;
  onDownloadResume: () => void;
}

export function Header({ data, onEdit, onDownloadResume }: HeaderProps) {
  if (!data.name || !data.contact) {
    return (
      <header id="header-section" className="relative overflow-hidden">
        <div className="hero-glow absolute inset-0"></div>
        <div className="container mx-auto px-6 py-20 relative z-10">
          <div className="text-center">
            <div className="animate-pulse">
              <div className="h-20 bg-muted rounded-lg mb-6"></div>
              <div className="h-8 bg-muted rounded-lg mb-8 mx-auto max-w-md"></div>
            </div>
          </div>
        </div>
      </header>
    );
  }
  
  return (
    <header id="header-section" className="relative overflow-hidden">
      <div className="hero-glow absolute inset-0"></div>
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="flex justify-between items-start mb-8">
          <div></div>
          <button 
            className="edit-button" 
            onClick={onEdit}
            data-testid="button-edit-header"
          >
            <i className="fas fa-edit mr-2"></i>Edit
          </button>
        </div>
        
        <div className="text-center max-w-4xl mx-auto">
          <h1 
            className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
            data-testid="text-name"
          >
            {data.name}
          </h1>
          
          <p 
            className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed"
            data-testid="text-summary"
          >
            {data.summary}
          </p>
          
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            <a 
              href={`tel:${data.contact.phone}`} 
              className="flex items-center text-foreground hover:text-primary transition-colors"
              data-testid="link-phone"
            >
              <i className="fas fa-phone mr-2"></i>
              <span>{data.contact.phone}</span>
            </a>
            <a 
              href={`mailto:${data.contact.email}`} 
              className="flex items-center text-foreground hover:text-primary transition-colors"
              data-testid="link-email"
            >
              <i className="fas fa-envelope mr-2"></i>
              <span>{data.contact.email}</span>
            </a>
            <a 
              href={data.contact.linkedin} 
              className="flex items-center text-foreground hover:text-primary transition-colors"
              data-testid="link-linkedin"
            >
              <i className="fab fa-linkedin mr-2"></i>
              <span>LinkedIn</span>
            </a>
            <a 
              href={data.contact.github} 
              className="flex items-center text-foreground hover:text-primary transition-colors"
              data-testid="link-github"
            >
              <i className="fab fa-github mr-2"></i>
              <span>GitHub</span>
            </a>
          </div>
          
          <button 
            onClick={onDownloadResume} 
            className="neon-button px-8 py-4 rounded-lg font-semibold text-lg"
            data-testid="button-download-resume"
          >
            <i className="fas fa-download mr-2"></i>
            Download Resume
          </button>
        </div>
      </div>
    </header>
  );
}
