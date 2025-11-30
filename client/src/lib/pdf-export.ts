import jsPDF from "jspdf";
import type { CVPInput, CVPResults, Recommendation } from "@shared/schema";

interface PDFExportData {
  inputs: CVPInput;
  results: CVPResults;
  recommendations: Recommendation[];
  scenarioName?: string;
}

export function formatCurrencyForPDF(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(value);
}

export function formatPercentForPDF(value: number): string {
  return `${value.toFixed(1)}%`;
}

export function formatNumberForPDF(value: number): string {
  return new Intl.NumberFormat("en-US").format(Math.round(value));
}

export function generateCVPReport(data: PDFExportData): void {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  let yPos = 20;

  doc.setFillColor(59, 130, 246);
  doc.rect(0, 0, pageWidth, 40, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.setFont("helvetica", "bold");
  doc.text("PowerLytix Profit Engine", margin, 28);

  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");
  doc.text("CVP Analysis Report", pageWidth - margin - 55, 28);

  yPos = 55;
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text(`Generated: ${new Date().toLocaleDateString("en-US", { 
    weekday: "long", 
    year: "numeric", 
    month: "long", 
    day: "numeric" 
  })}`, margin, yPos);

  if (data.scenarioName) {
    yPos += 7;
    doc.text(`Scenario: ${data.scenarioName}`, margin, yPos);
  }

  yPos += 15;
  doc.setFillColor(240, 240, 240);
  doc.rect(margin, yPos - 5, pageWidth - 2 * margin, 10, "F");
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Input Parameters", margin + 5, yPos + 2);

  yPos += 15;
  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");

  const inputData = [
    ["Selling Price per Unit", formatCurrencyForPDF(data.inputs.sellingPrice)],
    ["Variable Cost per Unit", formatCurrencyForPDF(data.inputs.variableCost)],
    ["Fixed Costs (Monthly)", formatCurrencyForPDF(data.inputs.fixedCosts)],
    ["Current Monthly Volume", `${formatNumberForPDF(data.inputs.currentVolume)} units`],
  ];

  inputData.forEach(([label, value]) => {
    doc.setFont("helvetica", "normal");
    doc.text(label, margin + 5, yPos);
    doc.setFont("helvetica", "bold");
    doc.text(value, pageWidth - margin - 60, yPos);
    yPos += 8;
  });

  yPos += 10;
  doc.setFillColor(240, 240, 240);
  doc.rect(margin, yPos - 5, pageWidth - 2 * margin, 10, "F");
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Key Metrics", margin + 5, yPos + 2);

  yPos += 15;
  doc.setFontSize(11);

  const isProfitable = data.results.currentProfit >= 0;
  const profitLabel = isProfitable ? "Monthly Profit" : "Monthly Loss";
  const profitValue = formatCurrencyForPDF(Math.abs(data.results.currentProfit));

  const metricsData = [
    ["Contribution Margin", formatCurrencyForPDF(data.results.contributionMargin)],
    ["Contribution Margin %", formatPercentForPDF(data.results.contributionMarginPercent)],
    ["Break-Even Point (Units)", formatNumberForPDF(data.results.breakEvenUnits)],
    ["Break-Even Point (Revenue)", formatCurrencyForPDF(data.results.breakEvenDollars)],
    [profitLabel, profitValue],
    ["Profit Margin", formatPercentForPDF(data.results.profitMargin)],
    ["Safety Margin", formatPercentForPDF(data.results.safetyMargin)],
    ["Safety Margin (Units)", formatNumberForPDF(data.results.safetyMarginUnits)],
  ];

  metricsData.forEach(([label, value], index) => {
    doc.setFont("helvetica", "normal");
    doc.text(label, margin + 5, yPos);
    
    if (index === 4) {
      if (isProfitable) {
        doc.setTextColor(22, 163, 74);
      } else {
        doc.setTextColor(220, 38, 38);
      }
    }
    
    doc.setFont("helvetica", "bold");
    doc.text(value, pageWidth - margin - 60, yPos);
    doc.setTextColor(0, 0, 0);
    yPos += 8;
  });

  yPos += 10;
  doc.setFillColor(240, 240, 240);
  doc.rect(margin, yPos - 5, pageWidth - 2 * margin, 10, "F");
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Financial Summary", margin + 5, yPos + 2);

  yPos += 15;
  doc.setFontSize(11);

  const summaryData = [
    ["Total Revenue", formatCurrencyForPDF(data.results.revenue)],
    ["Total Variable Costs", formatCurrencyForPDF(data.results.totalVariableCosts)],
    ["Total Costs", formatCurrencyForPDF(data.results.totalCosts)],
    ["Net Profit/Loss", `${isProfitable ? "" : "-"}${profitValue}`],
  ];

  summaryData.forEach(([label, value], index) => {
    doc.setFont("helvetica", "normal");
    doc.text(label, margin + 5, yPos);
    
    if (index === 3) {
      if (isProfitable) {
        doc.setTextColor(22, 163, 74);
      } else {
        doc.setTextColor(220, 38, 38);
      }
    }
    
    doc.setFont("helvetica", "bold");
    doc.text(value, pageWidth - margin - 60, yPos);
    doc.setTextColor(0, 0, 0);
    yPos += 8;
  });

  if (data.recommendations.length > 0) {
    yPos += 10;
    doc.setFillColor(240, 240, 240);
    doc.rect(margin, yPos - 5, pageWidth - 2 * margin, 10, "F");
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("Recommendations", margin + 5, yPos + 2);

    yPos += 12;
    doc.setFontSize(10);

    data.recommendations.slice(0, 5).forEach((rec) => {
      if (yPos > 260) {
        doc.addPage();
        yPos = 20;
      }

      doc.setFont("helvetica", "bold");
      const priorityColor = rec.priority === "high" ? [220, 38, 38] : [234, 179, 8];
      doc.setTextColor(priorityColor[0], priorityColor[1], priorityColor[2]);
      doc.text(`[${rec.priority.toUpperCase()}]`, margin + 5, yPos);
      
      doc.setTextColor(0, 0, 0);
      doc.text(rec.title, margin + 30, yPos);
      
      yPos += 6;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      
      const descLines = doc.splitTextToSize(rec.description, pageWidth - 2 * margin - 10);
      doc.text(descLines, margin + 5, yPos);
      yPos += descLines.length * 4.5;
      
      doc.setTextColor(59, 130, 246);
      doc.text(`Impact: ${rec.impact}`, margin + 5, yPos);
      doc.setTextColor(0, 0, 0);
      
      yPos += 10;
      doc.setFontSize(10);
    });
  }

  const pageHeight = doc.internal.pageSize.getHeight();
  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(128, 128, 128);
  doc.text(
    "Generated by PowerLytix Profit Engine - CVP Analysis Made Simple",
    pageWidth / 2,
    pageHeight - 10,
    { align: "center" }
  );

  const fileName = data.scenarioName 
    ? `CVP-Report-${data.scenarioName.replace(/\s+/g, "-")}.pdf`
    : `CVP-Report-${new Date().toISOString().split("T")[0]}.pdf`;
  
  doc.save(fileName);
}
