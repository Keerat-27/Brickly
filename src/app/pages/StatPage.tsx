import { PageHeader } from "../components/ui/PageHeader";
import { ComponentSection } from "../components/ui/ComponentSection";
import { Stat, StatDelta, StatGroup, StatHint, StatLabel, StatValue } from "../components/ui/stat";

export const StatPage = () => (
  <div className="space-y-10">
    <PageHeader
      title="Stat"
      description="Key figures with an optional change against an earlier period."
      badge="Component"
    />

    <ComponentSection
      title="Group"
      description="Figures that belong together share one surface. Columns follow the container width."
      source="custom"
      code={`import { Stat, StatDelta, StatGroup, StatLabel, StatValue } from "@/components/ui/stat";

<StatGroup>
  <Stat>
    <StatLabel>Sign-ups</StatLabel>
    <StatValue>1,284</StatValue>
    <StatDelta trend="up">12% vs last month</StatDelta>
  </Stat>
  <Stat>
    <StatLabel>Failed payments</StatLabel>
    <StatValue>9</StatValue>
    <StatDelta trend="down" good>4 fewer</StatDelta>
  </Stat>
</StatGroup>`}
      accessibility="StatDelta reads its direction out (Up, Down, No change), so the arrow and colour are never the only cue."
    >
      <StatGroup className="w-full">
        <Stat>
          <StatLabel>Sign-ups</StatLabel>
          <StatValue>1,284</StatValue>
          <StatDelta trend="up">12% vs last month</StatDelta>
        </Stat>
        <Stat>
          <StatLabel>Failed payments</StatLabel>
          <StatValue>9</StatValue>
          <StatDelta trend="down" good>4 fewer</StatDelta>
        </Stat>
        <Stat>
          <StatLabel>Churn</StatLabel>
          <StatValue>2.1%</StatValue>
          <StatDelta trend="up" good={false}>0.3 points</StatDelta>
        </Stat>
      </StatGroup>
    </ComponentSection>

    <ComponentSection
      title="As a button"
      description="With asChild a figure can filter or navigate, and picks up hover and focus states."
      source="custom"
      code={`import { Stat, StatHint, StatLabel, StatValue } from "@/components/ui/stat";

<Stat asChild>
  <button type="button">
    <StatLabel>Waiting for you</StatLabel>
    <StatValue>7</StatValue>
    <StatHint>Open the queue</StatHint>
  </button>
</Stat>`}
    >
      <Stat asChild className="w-56">
        <button type="button">
          <StatLabel>Waiting for you</StatLabel>
          <StatValue>7</StatValue>
          <StatHint>Open the queue</StatHint>
        </button>
      </Stat>
    </ComponentSection>
  </div>
);
