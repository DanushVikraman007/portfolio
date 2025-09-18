import { useState, useEffect } from 'react';
import { PortfolioData, SectionName } from '@/types/portfolio';

interface EditModalProps {
  isOpen: boolean;
  sectionName: SectionName | null;
  portfolioData: PortfolioData;
  onClose: () => void;
  onSave: (data: Partial<PortfolioData>) => void;
}

export function EditModal({ isOpen, sectionName, portfolioData, onClose, onSave }: EditModalProps) {
  const [formData, setFormData] = useState<any>({});

  useEffect(() => {
    if (sectionName && portfolioData) {
      setFormData(getInitialFormData(sectionName, portfolioData));
    }
  }, [sectionName, portfolioData]);

  const getInitialFormData = (section: SectionName, data: PortfolioData) => {
    switch (section) {
      case 'header':
        return {
          name: data.name,
          summary: data.summary,
          phone: data.contact.phone,
          email: data.contact.email,
          linkedin: data.contact.linkedin,
          github: data.contact.github
        };
      case 'projects':
        return { projects: [...data.projects] };
      case 'skills':
        return {
          technical: data.skills.technical.join(', '),
          languages: data.skills.languages.join(', '),
          tools: data.skills.tools.join(', ')
        };
      case 'education':
        return { education: [...data.education] };
      case 'certifications':
        return { certifications: [...data.certifications] };
      case 'extracurricular':
        return { extracurricular: [...data.extracurricular] };
      default:
        return {};
    }
  };

  const handleInputChange = (field: string, value: string, index?: number) => {
    setFormData((prev: any) => {
      if (index !== undefined) {
        const newArray = [...prev[field]];
        newArray[index] = value;
        return { ...prev, [field]: newArray };
      }
      return { ...prev, [field]: value };
    });
  };

  const handleObjectInputChange = (field: string, subField: string, value: string, index?: number) => {
    setFormData((prev: any) => {
      if (index !== undefined) {
        const newArray = [...prev[field]];
        newArray[index] = { ...newArray[index], [subField]: value };
        return { ...prev, [field]: newArray };
      }
      return { ...prev, [field]: { ...prev[field], [subField]: value } };
    });
  };

  const addItem = (field: string, defaultItem: any) => {
    setFormData((prev: any) => ({
      ...prev,
      [field]: [...prev[field], defaultItem]
    }));
  };

  const removeItem = (field: string, index: number) => {
    setFormData((prev: any) => ({
      ...prev,
      [field]: prev[field].filter((_: any, i: number) => i !== index)
    }));
  };

  const handleSave = () => {
    let updatedData: Partial<PortfolioData> = {};

    switch (sectionName) {
      case 'header':
        updatedData = {
          name: formData.name,
          summary: formData.summary,
          contact: {
            phone: formData.phone,
            email: formData.email,
            linkedin: formData.linkedin,
            github: formData.github
          }
        };
        break;
      case 'projects':
        updatedData = { projects: formData.projects };
        break;
      case 'skills':
        updatedData = {
          skills: {
            technical: formData.technical.split(',').map((s: string) => s.trim()).filter(Boolean),
            languages: formData.languages.split(',').map((s: string) => s.trim()).filter(Boolean),
            tools: formData.tools.split(',').map((s: string) => s.trim()).filter(Boolean)
          }
        };
        break;
      case 'education':
        updatedData = { education: formData.education };
        break;
      case 'certifications':
        updatedData = { certifications: formData.certifications };
        break;
      case 'extracurricular':
        updatedData = { extracurricular: formData.extracurricular };
        break;
    }

    onSave(updatedData);
  };

  if (!isOpen || !sectionName) return null;

  const renderFormContent = () => {
    switch (sectionName) {
      case 'header':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Name</label>
              <input
                type="text"
                className="form-input w-full"
                value={formData.name || ''}
                onChange={(e) => handleInputChange('name', e.target.value)}
                data-testid="input-edit-name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Summary</label>
              <textarea
                className="form-input w-full h-24"
                value={formData.summary || ''}
                onChange={(e) => handleInputChange('summary', e.target.value)}
                data-testid="input-edit-summary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Phone</label>
              <input
                type="text"
                className="form-input w-full"
                value={formData.phone || ''}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                data-testid="input-edit-phone"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Email</label>
              <input
                type="email"
                className="form-input w-full"
                value={formData.email || ''}
                onChange={(e) => handleInputChange('email', e.target.value)}
                data-testid="input-edit-email"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">LinkedIn</label>
              <input
                type="url"
                className="form-input w-full"
                value={formData.linkedin || ''}
                onChange={(e) => handleInputChange('linkedin', e.target.value)}
                data-testid="input-edit-linkedin"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">GitHub</label>
              <input
                type="url"
                className="form-input w-full"
                value={formData.github || ''}
                onChange={(e) => handleInputChange('github', e.target.value)}
                data-testid="input-edit-github"
              />
            </div>
          </div>
        );

      case 'projects':
        return (
          <div className="space-y-4">
            <div className="max-h-96 overflow-y-auto space-y-6">
              {formData.projects?.map((project: any, index: number) => (
                <div key={index} className="p-4 border border-border rounded-lg">
                  <div className="space-y-3">
                    <input
                      type="text"
                      className="form-input w-full"
                      placeholder="Project Title"
                      value={project.title || ''}
                      onChange={(e) => handleObjectInputChange('projects', 'title', e.target.value, index)}
                      data-testid={`input-edit-project-title-${index}`}
                    />
                    <textarea
                      className="form-input w-full h-20"
                      placeholder="Project Description"
                      value={project.desc || ''}
                      onChange={(e) => handleObjectInputChange('projects', 'desc', e.target.value, index)}
                      data-testid={`input-edit-project-desc-${index}`}
                    />
                    <input
                      type="text"
                      className="form-input w-full"
                      placeholder="Tools (comma separated)"
                      value={project.tools?.join(', ') || ''}
                      onChange={(e) => {
                        const tools = e.target.value.split(',').map((t: string) => t.trim()).filter(Boolean);
                        const updatedProject = { ...project, tools };
                        setFormData((prev: any) => ({
                          ...prev,
                          projects: prev.projects.map((p: any, i: number) => i === index ? updatedProject : p)
                        }));
                      }}
                      data-testid={`input-edit-project-tools-${index}`}
                    />
                    <input
                      type="url"
                      className="form-input w-full"
                      placeholder="Link (optional)"
                      value={project.link || ''}
                      onChange={(e) => handleObjectInputChange('projects', 'link', e.target.value, index)}
                      data-testid={`input-edit-project-link-${index}`}
                    />
                    <button
                      onClick={() => removeItem('projects', index)}
                      className="bg-destructive text-destructive-foreground px-3 py-1 rounded text-sm"
                      data-testid={`button-remove-project-${index}`}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => addItem('projects', { title: '', desc: '', tools: [] })}
              className="bg-secondary text-secondary-foreground px-4 py-2 rounded"
              data-testid="button-add-project"
            >
              Add Project
            </button>
          </div>
        );

      case 'skills':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Technical Skills (comma separated)</label>
              <input
                type="text"
                className="form-input w-full"
                value={formData.technical || ''}
                onChange={(e) => handleInputChange('technical', e.target.value)}
                data-testid="input-edit-technical-skills"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Programming Languages (comma separated)</label>
              <input
                type="text"
                className="form-input w-full"
                value={formData.languages || ''}
                onChange={(e) => handleInputChange('languages', e.target.value)}
                data-testid="input-edit-languages"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Tools & Software (comma separated)</label>
              <input
                type="text"
                className="form-input w-full"
                value={formData.tools || ''}
                onChange={(e) => handleInputChange('tools', e.target.value)}
                data-testid="input-edit-tools"
              />
            </div>
          </div>
        );

      case 'education':
        return (
          <div className="space-y-4">
            <div className="max-h-96 overflow-y-auto space-y-6">
              {formData.education?.map((edu: any, index: number) => (
                <div key={index} className="p-4 border border-border rounded-lg">
                  <div className="space-y-3">
                    <input
                      type="text"
                      className="form-input w-full"
                      placeholder="Degree"
                      value={edu.degree || ''}
                      onChange={(e) => handleObjectInputChange('education', 'degree', e.target.value, index)}
                      data-testid={`input-edit-education-degree-${index}`}
                    />
                    <input
                      type="text"
                      className="form-input w-full"
                      placeholder="School/Institution"
                      value={edu.school || ''}
                      onChange={(e) => handleObjectInputChange('education', 'school', e.target.value, index)}
                      data-testid={`input-edit-education-school-${index}`}
                    />
                    <input
                      type="text"
                      className="form-input w-full"
                      placeholder="Grade/CGPA"
                      value={edu.grade || ''}
                      onChange={(e) => handleObjectInputChange('education', 'grade', e.target.value, index)}
                      data-testid={`input-edit-education-grade-${index}`}
                    />
                    <button
                      onClick={() => removeItem('education', index)}
                      className="bg-destructive text-destructive-foreground px-3 py-1 rounded text-sm"
                      data-testid={`button-remove-education-${index}`}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={() => addItem('education', { degree: '', school: '', grade: '' })}
              className="bg-secondary text-secondary-foreground px-4 py-2 rounded"
              data-testid="button-add-education"
            >
              Add Education
            </button>
          </div>
        );

      case 'certifications':
        return (
          <div className="space-y-4">
            <div className="max-h-96 overflow-y-auto space-y-3">
              {formData.certifications?.map((cert: string, index: number) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    className="form-input flex-1"
                    placeholder="Certification"
                    value={cert}
                    onChange={(e) => handleInputChange('certifications', e.target.value, index)}
                    data-testid={`input-edit-certification-${index}`}
                  />
                  <button
                    onClick={() => removeItem('certifications', index)}
                    className="bg-destructive text-destructive-foreground px-3 py-2 rounded text-sm"
                    data-testid={`button-remove-certification-${index}`}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
            <button
              onClick={() => addItem('certifications', '')}
              className="bg-secondary text-secondary-foreground px-4 py-2 rounded"
              data-testid="button-add-certification"
            >
              Add Certification
            </button>
          </div>
        );

      case 'extracurricular':
        return (
          <div className="space-y-4">
            <div className="max-h-96 overflow-y-auto space-y-3">
              {formData.extracurricular?.map((activity: string, index: number) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    className="form-input flex-1"
                    placeholder="Activity"
                    value={activity}
                    onChange={(e) => handleInputChange('extracurricular', e.target.value, index)}
                    data-testid={`input-edit-extracurricular-${index}`}
                  />
                  <button
                    onClick={() => removeItem('extracurricular', index)}
                    className="bg-destructive text-destructive-foreground px-3 py-2 rounded text-sm"
                    data-testid={`button-remove-extracurricular-${index}`}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
            <button
              onClick={() => addItem('extracurricular', '')}
              className="bg-secondary text-secondary-foreground px-4 py-2 rounded"
              data-testid="button-add-extracurricular"
            >
              Add Activity
            </button>
          </div>
        );

      default:
        return <p className="text-muted-foreground">Edit form for this section coming soon...</p>;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-lg w-full max-w-2xl p-6 max-h-[80vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-foreground capitalize" data-testid="text-edit-modal-title">
            Edit {sectionName}
          </h3>
          <button 
            onClick={onClose} 
            className="text-muted-foreground hover:text-foreground"
            data-testid="button-close-modal"
          >
            <i className="fas fa-times text-2xl"></i>
          </button>
        </div>
        
        <div className="mb-6">
          {renderFormContent()}
        </div>
        
        <div className="flex gap-4">
          <button 
            onClick={handleSave} 
            className="neon-button px-6 py-2 rounded-lg flex-1"
            data-testid="button-save-changes"
          >
            <i className="fas fa-save mr-2"></i>Save Changes
          </button>
          <button 
            onClick={onClose} 
            className="bg-muted text-muted-foreground px-6 py-2 rounded-lg hover:bg-border transition-colors"
            data-testid="button-cancel-edit"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
