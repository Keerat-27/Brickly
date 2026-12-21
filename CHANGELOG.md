# Changelog

## 0.3.0

The pieces every dashboard ends up faking with a `div`.

### Added

- `stat`: `StatGroup`, `Stat`, `StatLabel`, `StatValue`, `StatHint`, `StatDelta`.
  A group shares one surface with hairlines; `StatDelta` separates the direction
  of a change from whether it is good.
- `empty`: `Empty` and its header, media, title, description and content slots.
- `item`: `ItemGroup`, `Item` and slots for list rows, with `outline`, `muted`,
  `size="sm"`, `interactive` and `asChild`.
- `status-dot`, `spinner` and `kbd`.
- `Card` `variant="muted"`: a quiet, borderless surface for supporting content.
- `TabsList` `variant="line"`: underlined tabs for page-level navigation.
- `--body-font` and `--heading-font` tokens, with `font-heading`. Set them once and
  headings, card titles and stats follow.

### Fixed

- `SidebarMenuButton variant="outline"` drew no border: it wrapped full colour
  tokens in `hsl()`.

## 0.2.0

Consistency pass: every overlay, floating surface and segmented control now
follows the same rules, and the props apps kept faking with `className` are
real props.

### Added

- `Card` `size="sm"`: 16px padding and gaps on the card and all its slots.
- `Progress` `variant`: `default`, `success`, `warning`, `destructive`, `muted`.
  Values outside 0–100 are clamped instead of turning the bar indeterminate.
- `Badge` `variant="destructive-soft"`: the tinted error badge that pairs with
  `success`, `warning` and `info` (solid `destructive` stays for counters).
- `Button` `size="icon-lg"` (40px, a comfortable touch target).
- `AlertDialogAction` / `AlertDialogCancel` accept `variant` and `size`
  (e.g. `<AlertDialogAction variant="destructive">`).
- `tabsListVariants` / `tabsTriggerVariants`: the tab styles for link-based navigation.
  The selected style also applies to `aria-current="page"`.
- `--chart-6` / `bg-chart-6`, and `toggleGroupVariants` / `progressIndicatorVariants` exports.

### Fixed

- `Button variant="link"` with a `size` (e.g. `size="sm"`) no longer gets that
  size's height and padding; links stay inline at every size.

### Changed

- **One scrim** for Dialog, AlertDialog, Sheet and Drawer: `bg-black/40`
  (`/60` in dark), no blur.
- **One modal surface**: Dialog, AlertDialog, Sheet and Drawer use
  `bg-popover`, `rounded-xl` and `shadow-lg`; their titles share Dialog's
  `text-lg font-semibold tracking-tight`; Sheet's close button matches Dialog's.
  The Drawer handle is a slimmer 40×6 bar.
- **One floating surface**: Popover, HoverCard, Select, DropdownMenu,
  ContextMenu, Menubar menus and Command are `rounded-lg` with `shadow-md`; all
  menu items are `rounded-md`.
- `ToggleGroup` (default variant) is a segmented control that matches
  `TabsList`: same height, track and raised selected segment. Middle segments
  are no longer square-cornered.
- `Toggle` default variant is transparent when off, so the accent "on" state is
  visible (it was muted-on-accent, nearly identical in light mode).
- `SelectTrigger` drops its shadow to match `Input` and `Textarea`.
- `Progress` track is `bg-muted` for every variant.
- Chart palette: the same six hues in the same order in light and dark
  (blue, teal, amber, violet, red, cyan). Previously series changed colour
  between themes and chart-4/chart-5 were both yellow.
- Dark theme defines `--input-background` and `--switch-background`, and
  `--sidebar-primary` matches `--primary` (it was blue).

## 0.1.0

First npm release.
