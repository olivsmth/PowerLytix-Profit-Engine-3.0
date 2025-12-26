import { RPEInput, RPEResults } from "@shared/schema";

export function calculateRPE(inputs: RPEInput): RPEResults {
  // Common calculation: Part-time counts as 0.5 FTE
  const totalFTE = inputs.fullTimeEmployees + (inputs.partTimeEmployees * 0.5) + inputs.contractors;
  const totalHeadcount = inputs.fullTimeEmployees + inputs.partTimeEmployees + inputs.contractors;

  const revenuePerFTE = totalFTE > 0 ? inputs.totalRevenue / totalFTE : 0;
  const revenuePerEmployee = totalHeadcount > 0 ? inputs.totalRevenue / totalHeadcount : 0;

  return {
    totalFTE,
    revenuePerFTE,
    revenuePerEmployee,
  };
}

export const RPE_SAMPLE_DATA: RPEInput = {
  totalRevenue: 500000,
  fullTimeEmployees: 4,
  partTimeEmployees: 2,
  contractors: 1,
};
