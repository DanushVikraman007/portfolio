import { PortfolioData } from '@/types/portfolio';

declare global {
  interface Window {
    jspdf: {
      jsPDF: new () => any;
    };
  }
}

export function generatePDF(portfolioData: PortfolioData) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  
  let yPos = 30;
  
  // Set fonts and styles
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(24);
  doc.setTextColor(0, 255, 255); // Cyan color
  
  // Header
  doc.text(portfolioData.name, 20, yPos);
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(12);
  doc.setTextColor(80, 80, 80);
  yPos += 15;
  
  // Split summary into multiple lines if too long
  const summaryLines = doc.splitTextToSize(portfolioData.summary, 170);
  doc.text(summaryLines, 20, yPos);
  yPos += summaryLines.length * 6 + 10;
  
  // Contact info
  doc.setFontSize(10);
  doc.text(`Phone: ${portfolioData.contact.phone}`, 20, yPos);
  yPos += 8;
  doc.text(`Email: ${portfolioData.contact.email}`, 20, yPos);
  yPos += 8;
  doc.text(`GitHub: ${portfolioData.contact.github}`, 20, yPos);
  yPos += 8;
  doc.text(`LinkedIn: ${portfolioData.contact.linkedin}`, 20, yPos);
  yPos += 15;
  
  // Education
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(0, 255, 136); // Green color
  doc.text('EDUCATION', 20, yPos);
  yPos += 10;
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(40, 40, 40);
  
  portfolioData.education.forEach(edu => {
    doc.setFont('helvetica', 'bold');
    doc.text(`${edu.degree}`, 20, yPos);
    yPos += 6;
    doc.setFont('helvetica', 'normal');
    doc.text(`${edu.school} - ${edu.grade}`, 25, yPos);
    yPos += 10;
  });
  
  yPos += 5;
  
  // Projects
  if (yPos > 200) {
    doc.addPage();
    yPos = 30;
  }
  
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(0, 255, 136);
  doc.text('PROJECTS', 20, yPos);
  yPos += 10;
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(40, 40, 40);
  
  portfolioData.projects.slice(0, 6).forEach(project => {
    if (yPos > 250) {
      doc.addPage();
      yPos = 30;
    }
    
    doc.setFont('helvetica', 'bold');
    doc.text(project.title, 20, yPos);
    yPos += 6;
    
    doc.setFont('helvetica', 'normal');
    const descLines = doc.splitTextToSize(project.desc, 170);
    doc.text(descLines, 25, yPos);
    yPos += descLines.length * 5 + 3;
    
    doc.text(`Tools: ${project.tools.join(', ')}`, 25, yPos);
    yPos += 10;
  });
  
  // Skills
  if (yPos > 200) {
    doc.addPage();
    yPos = 30;
  } else {
    yPos += 10;
  }
  
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(0, 255, 136);
  doc.text('SKILLS', 20, yPos);
  yPos += 10;
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(40, 40, 40);
  
  doc.text(`Technical: ${portfolioData.skills.technical.join(', ')}`, 20, yPos);
  yPos += 8;
  doc.text(`Languages: ${portfolioData.skills.languages.join(', ')}`, 20, yPos);
  yPos += 8;
  doc.text(`Tools: ${portfolioData.skills.tools.join(', ')}`, 20, yPos);
  yPos += 15;
  
  // Certifications
  if (yPos > 200) {
    doc.addPage();
    yPos = 30;
  }
  
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(0, 255, 136);
  doc.text('CERTIFICATIONS', 20, yPos);
  yPos += 10;
  
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(40, 40, 40);
  
  portfolioData.certifications.forEach(cert => {
    if (yPos > 270) {
      doc.addPage();
      yPos = 30;
    }
    doc.text(`• ${cert}`, 20, yPos);
    yPos += 6;
  });
  
  // Save the PDF
  doc.save(`${portfolioData.name.replace(/\s+/g, '_')}_Resume.pdf`);
}
