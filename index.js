const fs = require('fs');
const PDFDocument = require('pdfkit');

const doc = new PDFDocument({ font: 'Helvetica' });

doc.pipe(fs.createWriteStream('test.pdf'));

doc.font('Helvetica-Bold');

doc.text('Text on first page');

doc.addPage();

doc.text('Text on second page: should be bold');

doc.end();
