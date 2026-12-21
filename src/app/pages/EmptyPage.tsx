import { Inbox } from "lucide-react";
import { PageHeader } from "../components/ui/PageHeader";
import { ComponentSection } from "../components/ui/ComponentSection";
import { Button } from "../components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "../components/ui/empty";

export const EmptyPage = () => (
  <div className="space-y-10">
    <PageHeader
      title="Empty"
      description="What a page or list shows before it has anything in it."
      badge="Component"
    />

    <ComponentSection
      title="With an action"
      description="Say what will appear here and offer the step that makes it appear."
      source="custom"
      code={`import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty";
import { Button } from "@/components/ui/button";
import { Inbox } from "lucide-react";

<Empty>
  <EmptyHeader>
    <EmptyMedia variant="icon"><Inbox /></EmptyMedia>
    <EmptyTitle>No messages yet</EmptyTitle>
    <EmptyDescription>New messages land here as they arrive.</EmptyDescription>
  </EmptyHeader>
  <EmptyContent><Button size="sm">Write one</Button></EmptyContent>
</Empty>`}
    >
      <Empty>
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <Inbox />
          </EmptyMedia>
          <EmptyTitle>No messages yet</EmptyTitle>
          <EmptyDescription>New messages land here as they arrive.</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button size="sm">Write one</Button>
        </EmptyContent>
      </Empty>
    </ComponentSection>
  </div>
);
