import { PageHeader } from "../components/ui/PageHeader";
import { ComponentSection } from "../components/ui/ComponentSection";
import { Button } from "../components/ui/button";
import { Kbd } from "../components/ui/kbd";
import { Spinner } from "../components/ui/spinner";
import { StatusDot } from "../components/ui/status-dot";

export const IndicatorsPage = () => (
  <div className="space-y-10">
    <PageHeader
      title="Indicators"
      description="Small signals: status lights, a loading spinner and keyboard keys."
      badge="Component"
    />

    <ComponentSection
      title="Status dot"
      description="Pair it with words. Add pulse for something happening right now."
      source="custom"
      code={`import { StatusDot } from "@/components/ui/status-dot";

<span className="flex items-center gap-2"><StatusDot variant="success" /> Synced</span>
<span className="flex items-center gap-2"><StatusDot variant="info" pulse /> Rendering</span>`}
      accessibility="Decorative by default. Pass label when no text sits beside the dot."
    >
      <div className="flex flex-wrap gap-6 text-sm">
        <span className="flex items-center gap-2">
          <StatusDot variant="success" /> Synced
        </span>
        <span className="flex items-center gap-2">
          <StatusDot variant="info" pulse /> Rendering
        </span>
        <span className="flex items-center gap-2">
          <StatusDot variant="destructive" /> Failed
        </span>
      </div>
    </ComponentSection>

    <ComponentSection
      title="Spinner"
      source="custom"
      code={`import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

<Button disabled><Spinner aria-hidden /> Saving</Button>`}
    >
      <div className="flex items-center gap-4">
        <Spinner />
        <Button disabled>
          <Spinner aria-hidden /> Saving
        </Button>
      </div>
    </ComponentSection>

    <ComponentSection
      title="Keyboard keys"
      source="custom"
      code={`import { Kbd } from "@/components/ui/kbd";

<Kbd>⌘</Kbd> <Kbd>K</Kbd>`}
    >
      <span className="flex items-center gap-1 text-sm">
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </span>
    </ComponentSection>
  </div>
);
