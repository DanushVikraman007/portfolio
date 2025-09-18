import { useState } from 'react';
import { usePortfolioData } from '@/hooks/usePortfolioData';
import { generatePDF } from '@/utils/pdfGenerator';
import { SectionName } from '@/types/portfolio';

// Components
import { Header } from '@/components/Header';
import { Education } from '@/components/Education';
import { Projects } from '@/components/Projects';
import { Skills } from '@/components/Skills';
import { Certifications } from '@/components/Certifications';
import { Extracurricular } from '@/components/Extracurricular';
import { EditModal } from '@/components/EditModal';

// Hardcoded passkey - change this to customize access
const PASSKEY = 'myPasskey123';

export default function Home() {
  const { portfolioData, updatePortfolioData } = usePortfolioData();
  const [editingSection, setEditingSection] = useState<SectionName | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleEditSection = (sectionName: SectionName) => {
    const passkey = prompt('Enter passkey to edit:');
    if (passkey !== PASSKEY) {
      alert('Invalid passkey!');
      return;
    }
    
    setEditingSection(sectionName);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingSection(null);
  };

  const handleSaveChanges = (updatedData: any) => {
    updatePortfolioData(updatedData);
    handleCloseModal();
  };

  const handleDownloadResume = () => {
    try {
      generatePDF(portfolioData);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please make sure you have an internet connection and try again.');
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header 
        data={portfolioData}
        onEdit={() => handleEditSection('header')}
        onDownloadResume={handleDownloadResume}
      />
      
      <div className="container mx-auto px-6 py-12 max-w-6xl">
        <Education 
          data={portfolioData.education}
          onEdit={() => handleEditSection('education')}
        />
        
        <Projects 
          data={portfolioData.projects}
          onEdit={() => handleEditSection('projects')}
        />
        
        <Skills 
          data={portfolioData.skills}
          onEdit={() => handleEditSection('skills')}
        />
        
        <Certifications 
          data={portfolioData.certifications}
          onEdit={() => handleEditSection('certifications')}
        />
        
        <Extracurricular 
          data={portfolioData.extracurricular}
          onEdit={() => handleEditSection('extracurricular')}
        />
      </div>

      <EditModal
        isOpen={isModalOpen}
        sectionName={editingSection}
        portfolioData={portfolioData}
        onClose={handleCloseModal}
        onSave={handleSaveChanges}
      />
    </div>
  );
}
