import { render, screen } from "@testing-library/react";
import { Card } from "@/app/components/ui/card";
import { Item, ItemContent, ItemGroup, ItemTitle } from "@/app/components/ui/item";
import { Spinner } from "@/app/components/ui/spinner";
import { Stat, StatDelta, StatLabel, StatValue } from "@/app/components/ui/stat";
import { StatusDot } from "@/app/components/ui/status-dot";
import { Tabs, TabsList, TabsTrigger } from "@/app/components/ui/tabs";

describe("Stat", () => {
  it("renders as the child element with asChild", () => {
    render(
      <Stat asChild>
        <button type="button">
          <StatLabel>Due</StatLabel>
          <StatValue>7</StatValue>
        </button>
      </Stat>,
    );
    expect(screen.getByRole("button", { name: /due\s*7/i })).toHaveAttribute("data-slot", "stat");
  });

  it("reads the direction out and colours by whether it is good", () => {
    render(
      <>
        <StatDelta trend="up">12%</StatDelta>
        <StatDelta trend="down" good>
          4 fewer
        </StatDelta>
        <StatDelta trend="up" good={false}>
          churn
        </StatDelta>
        <StatDelta trend="flat">same</StatDelta>
      </>,
    );
    expect(screen.getByText("12%")).toHaveClass("text-success");
    expect(screen.getByText("4 fewer")).toHaveClass("text-success");
    expect(screen.getByText("churn")).toHaveClass("text-destructive");
    expect(screen.getByText("same")).toHaveClass("text-muted-foreground");
    expect(screen.getByText("Down")).toHaveClass("sr-only");
  });
});

describe("Item", () => {
  it("keeps list semantics and forwards aria-current to the control", () => {
    render(
      <ItemGroup divided>
        <li>
          <Item asChild interactive>
            <button type="button" aria-current="true">
              <ItemContent>
                <ItemTitle>Inbox</ItemTitle>
              </ItemContent>
            </button>
          </Item>
        </li>
      </ItemGroup>,
    );
    expect(screen.getByRole("list")).toHaveAttribute("data-divided", "true");
    expect(screen.getByRole("button", { name: "Inbox" })).toHaveAttribute("aria-current", "true");
  });
});

describe("Indicators", () => {
  it("hides an unlabelled status dot and names a labelled one", () => {
    const { container } = render(
      <>
        <StatusDot />
        <StatusDot variant="success" label="Online" />
      </>,
    );
    expect(container.querySelector("[aria-hidden=true]")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Online" })).toBeInTheDocument();
  });

  it("announces a spinner unless it is hidden", () => {
    const { rerender } = render(<Spinner />);
    expect(screen.getByRole("status", { name: "Loading" })).toBeInTheDocument();
    rerender(<Spinner aria-hidden />);
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });
});

describe("Variants", () => {
  it("exposes the muted card and line tabs as data attributes", () => {
    render(
      <>
        <Card variant="muted" data-testid="card" />
        <Tabs defaultValue="a">
          <TabsList variant="line">
            <TabsTrigger value="a">A</TabsTrigger>
          </TabsList>
        </Tabs>
      </>,
    );
    expect(screen.getByTestId("card")).toHaveAttribute("data-variant", "muted");
    expect(screen.getByRole("tablist")).toHaveAttribute("data-variant", "line");
  });
});
