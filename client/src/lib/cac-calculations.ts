import { CACInput, CACResults } from "@shared/schema";

export function calculateCAC(inputs: CACInput): CACResults {
  const totalAcquisitionCost = 
    inputs.marketingCosts + 
    inputs.salesCommissions + 
    inputs.softwareCosts + 
    inputs.otherAcquisitionCosts;
  
  const totalCAC = inputs.customersAcquired > 0 
    ? totalAcquisitionCost / inputs.customersAcquired 
    : 0;

  const marketingCAC = inputs.customersAcquired > 0 
    ? inputs.marketingCosts / inputs.customersAcquired 
    : 0;

  const salesCAC = inputs.customersAcquired > 0 
    ? inputs.salesCommissions / inputs.customersAcquired 
    : 0;

  return {
    marketingCAC,
    salesCAC,
    totalCAC,
    totalAcquisitionCost,
  };
}

export const CAC_SAMPLE_DATA: CACInput = {
  marketingCosts: 5000,
  salesCommissions: 2000,
  softwareCosts: 500,
  otherAcquisitionCosts: 250,
  customersAcquired: 100,
};
