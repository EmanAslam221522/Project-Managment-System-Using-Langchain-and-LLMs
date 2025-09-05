import jsPDF from 'jspdf'
import 'jspdf-autotable'

export const exportProjectsToPDF = (projects, title = 'Project Report') => {
  const doc = new jsPDF()
  
  // Add title
  doc.setFontSize(20)
  doc.text(title, 14, 22)
  
  // Add date
  doc.setFontSize(10)
  doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 30)
  
  // Prepare data for table
  const tableData = projects.map(project => [
    project.name,
    project.status,
    project.progress + '%',
    new Date(project.dueDate).toLocaleDateString(),
    project.priority || 'medium'
  ])
  
  // Add table
  doc.autoTable({
    head: [['Project Name', 'Status', 'Progress', 'Due Date', 'Priority']],
    body: tableData,
    startY: 40,
    styles: {
      fontSize: 10,
      cellPadding: 3,
    },
    headStyles: {
      fillColor: [59, 130, 246], // Primary blue
      textColor: 255,
      fontStyle: 'bold',
    },
    alternateRowStyles: {
      fillColor: [248, 250, 252], // Light gray
    },
    columnStyles: {
      0: { cellWidth: 60 },
      1: { cellWidth: 25 },
      2: { cellWidth: 20 },
      3: { cellWidth: 30 },
      4: { cellWidth: 20 },
    }
  })
  
  // Add summary
  const finalY = doc.lastAutoTable.finalY + 20
  doc.setFontSize(12)
  doc.text('Summary:', 14, finalY)
  
  const completed = projects.filter(p => p.status === 'completed').length
  const ongoing = projects.filter(p => p.status === 'ongoing').length
  const pending = projects.filter(p => p.status === 'pending').length
  
  doc.setFontSize(10)
  doc.text(`Total Projects: ${projects.length}`, 14, finalY + 10)
  doc.text(`Completed: ${completed}`, 14, finalY + 20)
  doc.text(`Ongoing: ${ongoing}`, 14, finalY + 30)
  doc.text(`Pending: ${pending}`, 14, finalY + 40)
  
  // Save the PDF
  doc.save(`${title.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.pdf`)
}
