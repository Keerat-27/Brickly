import { render, screen } from "@testing-library/react";
import { Card, CardContent } from "@/app/components/ui/card";
import { Progress } from "@/app/components/ui/progress";
import { ToggleGroup, ToggleGroupItem } from "@/app/components/ui/toggle-group";
import { AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogTitle } from "@/app/components/ui/alert-dialog";

describe("Card", () => {
  it("exposes its size so nested slots can tighten", () => {
    render(
      <Card size="sm" data-testid="card">
        <CardContent>Body</CardContent>
      </Card>,
    );
    const card = screen.getByTestId("card");
    expect(card).toHaveAttribute("data-size", "sm");
    expect(card.className).toContain("data-[size=sm]:py-4");
  });
});

describe("Progress", () => {
  it("colours the indicator by variant", () => {
    render(<Progress value={40} variant="destructive" aria-label="Spent" />);
    const indicator = screen
      .getByRole("progressbar", { name: "Spent" })
      .querySelector("[data-slot=progress-indicator]");
    expect(indicator?.className).toContain("bg-destructive");
  });

  it("clamps out-of-range values instead of going indeterminate", () => {
    render(<Progress value={140} aria-label="Over" />);
    const bar = screen.getByRole("progressbar", { name: "Over" });
    expect(bar).toHaveAttribute("aria-valuenow", "100");
  });
});

describe("ToggleGroup", () => {
  it("rounds every segment of the default (segmented) variant", () => {
    render(
      <ToggleGroup type="single" defaultValue="b" aria-label="Period">
        <ToggleGroupItem value="a">A</ToggleGroupItem>
        <ToggleGroupItem value="b">B</ToggleGroupItem>
        <ToggleGroupItem value="c">C</ToggleGroupItem>
      </ToggleGroup>,
    );
    const middle = screen.getByRole("radio", { name: "B" });
    expect(middle).toHaveAttribute("data-state", "on");
    expect(middle.className).toContain("rounded-md");
    expect(middle.className).not.toContain("rounded-none");
  });
});

describe("AlertDialogAction", () => {
  it("accepts a button variant", () => {
    render(
      <AlertDialog open>
        <AlertDialogContent aria-describedby={undefined}>
          <AlertDialogTitle>Delete?</AlertDialogTitle>
          <AlertDialogAction variant="destructive">Delete</AlertDialogAction>
        </AlertDialogContent>
      </AlertDialog>,
    );
    expect(screen.getByRole("button", { name: "Delete" }).className).toContain("bg-destructive");
  });
});

describe("tabsTriggerVariants", () => {
  it("styles aria-current links like the active tab", async () => {
    const { tabsTriggerVariants } = await import("@/app/components/ui/tabs");
    expect(tabsTriggerVariants()).toContain("aria-[current=page]:bg-card");
    expect(tabsTriggerVariants()).toContain("data-[state=active]:bg-card");
  });
});
