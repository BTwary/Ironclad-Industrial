import { jsPDF } from 'jspdf';
import type { Product } from '../types';

export function downloadProductDatasheet(product: Product) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 16;
  let y = 18;

  doc.setFillColor(11, 31, 51);
  doc.rect(0, 0, pageWidth, 34, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('IRONCLAD INDUSTRIAL SUPPLY', margin, 16);

  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text('Gulf Coast industrial supply — portfolio demonstration', margin, 23);

  y = 46;
  doc.setTextColor(15, 42, 68);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.text(product.name, margin, y);

  y += 8;
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 116, 139);
  doc.text(
    `SKU ${product.sku}  •  ${product.category.replace(/-/g, ' ')}`,
    margin,
    y
  );

  y += 12;
  doc.setFillColor(249, 115, 22);
  doc.rect(margin, y - 4, pageWidth - margin * 2, 8, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text(
    'DEMONSTRATION DATASHEET — NOT CERTIFIED ENGINEERING DATA',
    margin + 2,
    y + 1.5
  );

  y += 14;
  doc.setTextColor(30, 41, 59);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  const descriptionLines = doc.splitTextToSize(
    product.longDescription,
    pageWidth - margin * 2
  );
  doc.text(descriptionLines, margin, y);
  y += descriptionLines.length * 5 + 6;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('Technical specifications', margin, y);
  y += 6;
  doc.setFontSize(9);

  product.specs.forEach((spec) => {
    if (y > 265) {
      doc.addPage();
      y = 20;
    }
    doc.setFont('helvetica', 'bold');
    doc.text(spec.label, margin, y);
    doc.setFont('helvetica', 'normal');
    doc.text(spec.value, margin + 65, y);
    y += 6;
  });

  if (y > 240) {
    doc.addPage();
    y = 20;
  }

  y += 4;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('Applications', margin, y);
  y += 6;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);

  product.applications.forEach((app) => {
    if (y > 270) {
      doc.addPage();
      y = 20;
    }
    doc.text(`• ${app}`, margin, y);
    y += 5;
  });

  y += 6;
  if (y > 250) {
    doc.addPage();
    y = 20;
  }

  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  const disclaimer =
    'This datasheet is a portfolio demonstration. Specifications, dimensions and performance values are fictional sample data and must not be used for engineering, procurement, lifting or safety decisions. Verify all product data with a qualified supplier.';
  doc.text(
    doc.splitTextToSize(disclaimer, pageWidth - margin * 2),
    margin,
    y
  );

  doc.save(product.datasheetName);
}