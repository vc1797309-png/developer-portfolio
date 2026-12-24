import { jsPDF } from 'jspdf';
import type { EstimateSnapshot } from '@/components/calculators/CalculatorToolPage';

function toBase64(bytes: Uint8Array) {
  let binary = '';
  const chunkSize = 0x8000;
  for (let offset = 0; offset < bytes.length; offset += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + chunkSize));
  }
  return btoa(binary);
}

function formatValue(value: number | string, currency: EstimateSnapshot['currency'], language: 'ru' | 'en') {
  if (typeof value !== 'number') return value;
  return new Intl.NumberFormat(language === 'ru' ? 'ru-RU' : 'en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}

export async function downloadEstimatePdf(snapshot: EstimateSnapshot) {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 10000);
  let fontBytes: Uint8Array;
  try {
    const fontResponse = await fetch(`${import.meta.env.BASE_URL}fonts/DejaVuSans.ttf`, { signal: controller.signal });
    if (!fontResponse.ok) throw new Error('The local PDF font could not be loaded.');
    fontBytes = new Uint8Array(await fontResponse.arrayBuffer());
  } finally {
    window.clearTimeout(timeoutId);
  }

  const fontData = toBase64(fontBytes);
  const document = new jsPDF({ unit: 'pt', format: 'a4', compress: true });
  const fontFile = 'DejaVuSans.ttf';
  document.addFileToVFS(fontFile, fontData);
  document.addFont(fontFile, 'DejaVuSans', 'normal');
  document.setFont('DejaVuSans', 'normal');

  const language = snapshot.currency === 'RUB' ? 'ru' : 'en';
  const pageWidth = document.internal.pageSize.getWidth();
  const pageHeight = document.internal.pageSize.getHeight();
  const margin = 48;
  const contentWidth = pageWidth - margin * 2;
  let y = 58;

  const writeWrapped = (text: string, fontSize: number, lineHeight = 1.45) => {
    document.setFontSize(fontSize);
    const lines = document.splitTextToSize(text, contentWidth) as string[];
    const lineStep = fontSize * lineHeight;
    if (y + lines.length * lineStep > pageHeight - margin) {
      document.addPage();
      y = margin;
    }
    document.text(lines, margin, y);
    y += lines.length * lineStep;
  };

  document.setTextColor(20, 32, 50);
  writeWrapped(language === 'ru' ? 'Предварительная смета' : 'Preliminary estimate', 20, 1.3);
  y += 5;
  writeWrapped(snapshot.title, 14, 1.4);
  if (snapshot.companyName.trim()) {
    document.setTextColor(91, 106, 126);
    writeWrapped(snapshot.companyName, 10);
  }
  y += 8;

  document.setDrawColor(210, 219, 230);
  document.line(margin, y, pageWidth - margin, y);
  y += 18;
  document.setTextColor(31, 44, 62);

  for (const row of snapshot.rows) {
    if (y > pageHeight - margin - 36) {
      document.addPage();
      y = margin;
    }
    document.setFontSize(11);
    document.text(row.label, margin, y);
    document.text(formatValue(row.value, snapshot.currency, language), pageWidth - margin, y, { align: 'right' });
    y += 25;
  }

  y += 5;
  document.setDrawColor(210, 219, 230);
  document.line(margin, y, pageWidth - margin, y);
  y += 20;
  document.setFontSize(14);
  document.setTextColor(31, 78, 142);
  document.text(
    `${language === 'ru' ? 'Итого' : 'Total'}: ${formatValue(snapshot.total, snapshot.currency, language)}`,
    margin,
    y,
  );
  y += 30;

  document.setTextColor(91, 106, 126);
  writeWrapped(snapshot.summary, 9, 1.5);
  y += 8;
  writeWrapped(
    language === 'ru'
      ? 'Демонстрационная оценка по введённым параметрам. Не является публичной офертой; итоговую стоимость и сроки нужно подтвердить отдельно.'
      : 'Demonstration estimate based on the entered settings. Not an offer; final price and timing must be confirmed separately.',
    8,
    1.5,
  );

  const safeTitle = snapshot.title.toLowerCase().replace(/[^a-zа-яё0-9]+/gi, '-').replace(/^-|-$/g, '');
  document.save(`estimate-${safeTitle || 'project'}.pdf`);
}
