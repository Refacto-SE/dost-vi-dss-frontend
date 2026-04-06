import { allDashboardData, DashboardData } from "@/types/dashboard";

// automated - generates multiple mockData

//============================= controls mock data values
const projectAmount = 50;
const from = 2026;
const to = 2026;
//=============================

const years = Array.from({ length: to - from + 1 }, (_, i) => from + i);

const sectors = [
  {
    sector: "Manufacturing",
    proponents: ["Aries Machine Shop"],
    years: years,
  },
  {
    sector: "Energy",
    proponents: ["GreenTech Energy"],
    years: years,
  },
  {
    sector: "Public Services",
    proponents: ["City Health Department", "City Library Council"],
    years: years,
  },
  {
    sector: "Handicrafts",
    proponents: ["Metal Works Shop", "Furniture Store"],
    years: years,
  },
  {
    sector: "Agriculture",
    proponents: ["Blue Waters Farm", "Red Eagle Plantation"],
    years: years,
  },
  {
    sector: "Others",
    proponents: ["Capital Meatshop", "Water Refill Station"],
    years: years,
  },
];

function randomDate(year: number, month: number) {
  const daysInMonth = new Date(year, month, 0).getDate();
  const day = Math.floor(Math.random() * daysInMonth) + 1;
  const hour = 8 + Math.floor(Math.random() * 10);
  const minute = Math.floor(Math.random() * 60);

  return new Date(year, month - 1, day, hour, minute).toISOString();
}

function randomFactorScores() {
  const randomLabel = (): "High" | "Medium" | "Low" => {
    const labels: Array<"High" | "Medium" | "Low"> = ["High", "Medium", "Low"];
    return labels[Math.floor(Math.random() * labels.length)];
  };

  return [
    { factor_name: "Technical Viability", success_label: randomLabel() },
    { factor_name: "Financial Viability", success_label: randomLabel() },
    { factor_name: "Market Potential", success_label: randomLabel() },
    { factor_name: "Management Capability", success_label: randomLabel() },
    { factor_name: "Socio-Economic Impact", success_label: randomLabel() },
    {
      factor_name: "Environmental and Health Impact & Gender Sensitivity",
      success_label: randomLabel(),
    },
  ];
}

export const mockProjects: DashboardData[] = Array.from(
  { length: projectAmount },
  (_, i) => {
    const sectorObj = sectors[Math.floor(Math.random() * sectors.length)];
    const year =
      sectorObj.years[Math.floor(Math.random() * sectorObj.years.length)];
    const monthPool = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
    const month = monthPool[Math.floor(Math.random() * monthPool.length)];

    const proponent =
      sectorObj.proponents[
        Math.floor(Math.random() * sectorObj.proponents.length)
      ];

    return {
      confidence_score: 45 + Math.random() * 30,
      evaluated_at: randomDate(year, month),
      project_id: `${sectorObj.sector.toLowerCase().replace(" ", "-")}-${year}-${month}-${i}`,
      project_title: `${sectorObj.sector} Project ${i + 1}`,
      proponent_name: proponent,
      sector: sectorObj.sector,
      success_score: 55 + Math.floor(Math.random() * 35),
      status_label: [
        "At Risk",
        "Needs Revision",
        "Moderate Risk",
        "Likely Successful",
      ][Math.floor(Math.random() * 4)],
      section_factors: randomFactorScores(),
    };
  }
);

export const mockDashboardData: DashboardData[] = mockProjects.flatMap((p) =>
  allDashboardData([p])
);
