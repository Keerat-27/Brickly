import { FileText, Mail } from "lucide-react";
import { PageHeader } from "../components/ui/PageHeader";
import { ComponentSection } from "../components/ui/ComponentSection";
import { Button } from "../components/ui/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "../components/ui/item";

export const ItemPage = () => (
  <div className="space-y-10">
    <PageHeader
      title="Item"
      description="A list row with media, text and actions that wraps instead of overflowing."
      badge="Component"
    />

    <ComponentSection
      title="Divided group"
      description="Rows on one surface, separated by hairlines."
      source="custom"
      code={`import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/item";
import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";

<ItemGroup divided>
  <li>
    <Item>
      <ItemMedia variant="icon"><Mail /></ItemMedia>
      <ItemContent>
        <ItemTitle>Reply to Ada</ItemTitle>
        <ItemDescription>Waiting since Monday</ItemDescription>
      </ItemContent>
      <ItemActions><Button size="sm">Reply</Button></ItemActions>
    </Item>
  </li>
</ItemGroup>`}
    >
      <ItemGroup divided className="w-full max-w-xl">
        <li>
          <Item>
            <ItemMedia variant="icon">
              <Mail />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Reply to Ada</ItemTitle>
              <ItemDescription>Waiting since Monday</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button size="sm">Reply</Button>
            </ItemActions>
          </Item>
        </li>
        <li>
          <Item>
            <ItemMedia variant="icon">
              <FileText />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Review the draft</ItemTitle>
              <ItemDescription>Three comments left</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button size="sm" variant="outline">
                Open
              </Button>
            </ItemActions>
          </Item>
        </li>
      </ItemGroup>
    </ComponentSection>

    <ComponentSection
      title="Interactive rows"
      description="The whole row is the control. aria-current marks the open one."
      source="custom"
      code={`import { Item, ItemContent, ItemGroup, ItemTitle } from "@/components/ui/item";

<ItemGroup>
  <li>
    <Item asChild size="sm" interactive>
      <button type="button" aria-current="true">
        <ItemContent><ItemTitle>Inbox</ItemTitle></ItemContent>
      </button>
    </Item>
  </li>
</ItemGroup>`}
    >
      <ItemGroup className="w-full max-w-xs">
        {["Inbox", "Drafts", "Sent"].map((name, index) => (
          <li key={name}>
            <Item asChild size="sm" interactive>
              <button type="button" aria-current={index === 0 ? "true" : undefined}>
                <ItemContent>
                  <ItemTitle>{name}</ItemTitle>
                </ItemContent>
              </button>
            </Item>
          </li>
        ))}
      </ItemGroup>
    </ComponentSection>
  </div>
);
