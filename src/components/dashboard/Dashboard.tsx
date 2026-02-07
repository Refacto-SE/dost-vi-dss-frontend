import { TopFactorsGraph } from "./top-factors-graph";
import { SuccessRateGraph } from "./success-rate-graph";
import { SuccessRate, TotalProjects } from "./success-rate-total-projects";
import { RecentEvaluations } from "./recent-evaluations";

export function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <SuccessRate />
        <TotalProjects />
      </div>
      <SuccessRateGraph graphData={[]} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TopFactorsGraph />
        <RecentEvaluations />
      </div>
    </div>
  );
}
