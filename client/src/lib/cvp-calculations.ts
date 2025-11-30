import type { CVPInput, CVPResults, Recommendation } from "@shared/schema";

export function calculateCVP(input: CVPInput): CVPResults {
  const { sellingPrice, variableCost, fixedCosts, currentVolume } = input;
  
  const contributionMargin = sellingPrice - variableCost;
  const contributionMarginPercent = sellingPrice > 0 
    ? (contributionMargin / sellingPrice) * 100 
    : 0;
  
  const breakEvenUnits = contributionMargin > 0 
    ? Math.ceil(fixedCosts / contributionMargin) 
    : 0;
  const breakEvenDollars = breakEvenUnits * sellingPrice;
  
  const revenue = currentVolume * sellingPrice;
  const totalVariableCosts = currentVolume * variableCost;
  const totalCosts = totalVariableCosts + fixedCosts;
  const currentProfit = revenue - totalCosts;
  
  const profitMargin = revenue > 0 
    ? (currentProfit / revenue) * 100 
    : 0;
  
  const safetyMarginUnits = currentVolume - breakEvenUnits;
  const safetyMargin = currentVolume > 0 
    ? (safetyMarginUnits / currentVolume) * 100 
    : 0;
  
  return {
    contributionMargin,
    contributionMarginPercent,
    breakEvenUnits,
    breakEvenDollars,
    currentProfit,
    profitMargin,
    safetyMargin,
    safetyMarginUnits,
    revenue,
    totalVariableCosts,
    totalCosts,
  };
}

export function generateRecommendations(input: CVPInput, results: CVPResults): Recommendation[] {
  const recommendations: Recommendation[] = [];
  const { sellingPrice, variableCost, fixedCosts, currentVolume } = input;
  const { 
    contributionMarginPercent, 
    currentProfit, 
    safetyMargin, 
    breakEvenUnits,
    profitMargin 
  } = results;

  if (currentProfit < 0) {
    const unitsToBreakEven = breakEvenUnits - currentVolume;
    recommendations.push({
      id: "increase-volume-urgent",
      priority: "high",
      category: "volume",
      title: "Increase Sales Volume",
      description: `You need to sell ${unitsToBreakEven.toLocaleString()} more units to reach break-even.`,
      impact: `Would eliminate $${Math.abs(currentProfit).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} loss`,
      icon: "TrendingUp",
    });

    const priceIncreaseNeeded = currentVolume > 0 
      ? (fixedCosts - (currentVolume * (sellingPrice - variableCost))) / currentVolume
      : 0;
    if (priceIncreaseNeeded > 0 && priceIncreaseNeeded < sellingPrice * 0.3) {
      recommendations.push({
        id: "price-increase",
        priority: "high",
        category: "price",
        title: "Consider Price Increase",
        description: `Increasing price by $${priceIncreaseNeeded.toFixed(2)} would achieve break-even at current volume.`,
        impact: `${((priceIncreaseNeeded / sellingPrice) * 100).toFixed(1)}% price increase needed`,
        icon: "DollarSign",
      });
    }
  }

  if (contributionMarginPercent < 30) {
    const targetMargin = 35;
    const costReductionNeeded = sellingPrice - (sellingPrice * (targetMargin / 100)) - (sellingPrice - variableCost);
    recommendations.push({
      id: "improve-margin",
      priority: "high",
      category: "margin",
      title: "Improve Contribution Margin",
      description: `Your margin of ${contributionMarginPercent.toFixed(1)}% is below the healthy 30%+ threshold.`,
      impact: `Reduce variable costs by $${Math.abs(costReductionNeeded).toFixed(2)} per unit to reach ${targetMargin}%`,
      icon: "PieChart",
    });
  }

  if (safetyMargin < 20 && safetyMargin >= 0) {
    recommendations.push({
      id: "increase-safety",
      priority: "medium",
      category: "volume",
      title: "Build Safety Buffer",
      description: `Your safety margin of ${safetyMargin.toFixed(1)}% leaves little room for sales fluctuations.`,
      impact: "Target 25%+ safety margin for business stability",
      icon: "Shield",
    });
  }

  if (fixedCosts > results.revenue * 0.5 && currentVolume > 0) {
    recommendations.push({
      id: "reduce-fixed-costs",
      priority: "medium",
      category: "cost",
      title: "Evaluate Fixed Costs",
      description: "Fixed costs represent more than 50% of revenue, which is high.",
      impact: `Review $${fixedCosts.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} in fixed expenses for savings`,
      icon: "Scissors",
    });
  }

  if (profitMargin > 0 && profitMargin < 10 && currentProfit > 0) {
    recommendations.push({
      id: "low-profit-margin",
      priority: "medium",
      category: "margin",
      title: "Strengthen Profit Margin",
      description: `Your ${profitMargin.toFixed(1)}% profit margin is thin for sustainable growth.`,
      impact: "Target 15%+ profit margin for healthy business",
      icon: "Target",
    });
  }

  if (variableCost > sellingPrice * 0.7) {
    recommendations.push({
      id: "high-variable-cost",
      priority: "high",
      category: "cost",
      title: "Reduce Variable Costs",
      description: "Variable costs consume over 70% of your selling price.",
      impact: "Negotiate with suppliers or find alternative materials",
      icon: "Package",
    });
  }

  if (currentProfit > 0 && safetyMargin > 30) {
    const potentialVolume = Math.floor(currentVolume * 1.2);
    const potentialProfit = calculateCVP({ ...input, currentVolume: potentialVolume }).currentProfit;
    recommendations.push({
      id: "growth-opportunity",
      priority: "medium",
      category: "volume",
      title: "Growth Opportunity",
      description: "Strong position allows for expansion investment.",
      impact: `20% volume increase could yield $${potentialProfit.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} profit`,
      icon: "Rocket",
    });
  }

  return recommendations.slice(0, 5);
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US').format(value);
}

export function formatPercent(value: number): string {
  return `${value.toFixed(1)}%`;
}

export const SAMPLE_DATA: CVPInput = {
  sellingPrice: 5.00,
  variableCost: 2.50,
  fixedCosts: 3000,
  currentVolume: 2000,
};

export const SCENARIO_COLORS = [
  "hsl(217 91% 55%)",
  "hsl(142 76% 36%)",
  "hsl(262 83% 58%)",
];
