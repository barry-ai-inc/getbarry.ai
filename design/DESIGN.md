# Barry design system

One look for everything Barry makes: the **Barry app** (`apps/barry-desktop/web`), the **dashboard** (`experimental/dashboard.html`) and the **website** (`experimental/home-v2.html`, `ember.html`). The website's Home v2 is the reference: when in doubt, match it.

## How it works

- **`design/tokens.css` is the single source of truth.** Every colour, font, size, radius, shadow and timing lives there as a CSS variable. Edit only that file.
- **Copies:** run `design/sync.sh` to copy it to `apps/barry-desktop/web/tokens.css` and `experimental/tokens.css`. The app's `./build.sh` also copies it on every build. `design/sync.sh --check` fails if a copy is out of date.
- **Load order:** `tokens.css` first, then the surface's own stylesheet (`app.css`; `styles.css` + `billing.css` + `clinical.css`; `home-v2.css`).
- **Three layers:** primitives (raw values like `--coral-600`), roles (what a value is for, like `--accent`, `--surface`, `--text-mute`) and component settings (`--btn-h`, `--card-radius`). Components use roles. New code never uses a raw hex value for a colour that has a token.
- **Old names still work.** Each surface keeps a short alias block for names it used before (`--ink-2` on the website, `--r-lg` in the dashboard, `--r` in the app). Prefer the token names in new code; retire aliases as you touch the code.

## Principles

1. **White and warm.** White canvas, warm greys, warm near-black ink. Never pure black, never cool grey.
2. **One accent, used sparingly.** Coral is the brand: the logo dot, focus rings, and things that need attention or just arrived. Never a large fill, never data.
3. **Data is indigo.** Charts, bars, meters and measured values use the indigo scale (`--data`, `--indigo-*`).
4. **Soft, round shapes.** Pills for every action, 14px cards, 18px menus.
5. **Type does the work.** Hierarchy comes from size and weight in Instrument Sans, not from colour or decoration.
6. **Quiet motion.** One easing curve, short durations, nothing bounces.

## Colour

### Roles

| Token | Value | Use |
|---|---|---|
| `--bg` | `#FFFFFF` | Page and app canvas, cards on white |
| `--surface` | `#F7F5F0` | Hover fills, chips, trays, banners, the shortcut tray under the composer |
| `--surface-2` | `#F1EEE7` | Pressed and selected states, stronger fills |
| `--surface-soft` | `#FBFAF8` | Sidebars, barely-there panels on white |
| `--cream` | `#F9F8F4` | Text and icons on dark buttons and dark cards |
| `--text` | `#221F1D` | Primary text, dark buttons |
| `--text-2` | `#443E39` | Secondary text, nav links |
| `--text-3` | `#5F5850` | Body copy in cards, descriptions |
| `--text-mute` | `#837A70` | Captions, metadata |
| `--text-faint` | `#A79D92` | Placeholders, disabled, footnotes |
| `--line` | `#E5E0D6` | Default borders and rules |
| `--line-soft` | `#ECE8E1` | Dividers inside cards and menus |
| `--line-strong` | `#DBD5C8` | Inputs, outlined buttons |
| `--accent` | `#E8412F` | Logo dot, focus, attention, "new" |
| `--accent-soft` | `#FEE7E3` | Background for coral tags |
| `--data` | `#524FC0` | Charts and measured values |
| `--data-soft` | `#ECEBFA` | Data tags, chart backgrounds |
| `--ok` / `--ok-soft` | `#2F7A4A` / `#E6F2EA` | Connected, saved, passed |
| `--warn` / `--warn-soft` | `#9A5F14` / `#FBEEDB` | Coming soon, needs setup, warnings |
| `--danger` / `--danger-soft` | `#B4352A` / `#FBE6E1` | Errors, failed, destructive |
| `--info` | `#3B6FD9` | Selection checks in menus |

### Palette (primitives)

- **Paper:** `000 #FFFFFF`, `050 #FBFAF8`, `100 #F9F8F4`, `150 #F7F5F0`, `200 #F1EEE7`, `300 #E9E5DC`, `400 #DBD5C8`, `500 #C3BBAB`.
- **Ink:** `400 #A79D92`, `500 #837A70`, `600 #5F5850`, `700 #443E39`, `800 #2E2A27`, `900 #221F1D`.
- **Coral:** `100 #FEE7E3`, `300 #FD9B90`, `500 #FB5B4E`, `600 #E8412F` (brand), `700 #C7301F`.
- **Ember:** `100 #FBEEDB`, `300 #EFC183`, `500 #D9902F`, `700 #9A5F14`. Barry Ember and warnings.
- **Sage:** `100 #E7EBE1`, `300 #A9B69C`, `500 #6B7A5E`, `700 #4A5740`. Live and healthy.
- **Indigo (data scale):** `100 #ECEBFA` to `900 #26245A`. Light steps for backgrounds and earlier periods, `600` for the main series, `700` to `900` for emphasis.
- **Card tints (website and feature tiles):** blush `#FBE6E1`, coral `#F8DDD7`, sand `#EFE7D8`, paper `#E9E5DC`, sage `#DEE4D7`, stone `#D7DCD2`, indigo `#E4E3F6`, mist `#E6E8EE`.
- **Night (dark cards, code, stages):** `900 #1D1A18`, `800 #2E2A27`, `700 #3A3532`.

### Allowed exceptions

Real product colours stay as they are: connector and app logos, and the file-type tiles (Word blue `#2B5FD9`, Excel green `#1E8A4C`, PowerPoint orange `#D9732F`, PDF red `#E2483A`). One-off illustration colours inside a website mock are fine when they stay inside that one component. The dashboard's live activity timeline marks just-arrived events in coral as they fade to grey; that counts as "new", not as a data series.

## Typography

- **Sans:** Instrument Sans (400 to 700). **Mono:** JetBrains Mono (400 to 500). Both are self-hosted (`assets/fonts/`).
- **Weights:** 400 for body and large website headings; 500 for app and dashboard titles, card titles and emphasis; 600 only for the logo.
- **Numbers:** `font-variant-numeric: tabular-nums` for anything that updates or lines up.

| Token | Size | Weight and tracking | Where |
|---|---|---|---|
| `--fs-display` | 40 to 64px | 500, `-.045em`, line-height 1.05 | Website hero headline |
| `--fs-h1` | 28 to 44px | 400, `-.03em`, 1.1 | Website section headlines (second clause in `.soft`, 55% opacity) |
| `--fs-title` | 28px (dashboard 24 to 30) | 500, `-.025em` | App start screen, dashboard page titles |
| `--fs-h2` | 20px | 500, `-.02em` | Card and panel titles |
| `--fs-h3` | 16px | 500 | Small titles, list headings |
| `--fs-body` | 15px (website 16, dashboard 13.5) | 400, line-height 1.5 | Body copy |
| `--fs-small` | 13px | 400 | Captions, metadata, table cells |
| `--fs-micro` | 11px | Mono 500, uppercase, `.08em` | Labels above sections, group headers, model ids |

## Logo

The wordmark is **Barry** followed by a coral dot: `Barry<i>.</i>` with the dot in `--accent`, weight 600, tracking `-.03em`. The square mark is the **B.** monogram (`apps/barry-desktop/web/assets/logos/barry.png`, from `experimental/assets/img/barry-monogram.png`). Never recolour the dot or put the wordmark on coral.

## Space and layout

- **Grid:** 4px (`--s-1` 4px to `--s-28` 112px).
- **Website:** content width `min(1240px, 100% - 48px)`, sections 112px apart, hero 104px below the nav.
- **App:** sidebar 264px; chat and start screen content 760 to 800px wide; the file preview panel sits on the right and can be resized.
- **Dashboard:** sidebar 236px; dense content, 16 to 20px card padding.

## Radius

| Token | Value | Use |
|---|---|---|
| `--radius-xs` | 6px | Checkboxes, code spans, tiny marks |
| `--radius-sm` | 10px | Inputs, menu rows, list items, sidebar items |
| `--radius-md` | 14px | Cards, tiles, file cards, suggestion cards (`--card-radius`) |
| `--radius-lg` | 18px | Menus, popovers, modals, large panels, image stages (`--menu-radius`) |
| `--radius-xl` | 22px | The chat composer |
| `--radius-pill` | 999px | Buttons, chips, tags, toggles, segmented controls, avatars |

## Elevation

Flat first: separate things with a border or a tint before reaching for a shadow.

| Token | Use |
|---|---|
| `--shadow-1` | Resting cards that need a hint of lift (the dashboard turns it off) |
| `--shadow-2` | Hovered cards, the composer |
| `--shadow-3` | Menus, popovers, modals (includes a hairline ring) |
| `--shadow-float` | Small white cards sitting on a tinted card |

## Motion

- **Easing:** `--ease` = `cubic-bezier(.22, 1, .36, 1)` everywhere.
- **Durations:** `--dur-1` .15s colour, `--dur-2` .25s small moves, `--dur-3` .45s card lift and menus, `--dur-4` .7s entrances.
- **Patterns:** entrances fade up 1.25rem; cards scale to 1.01 on hover; buttons scale to .98 when pressed; menus pop from their anchor.
- **Reduced motion:** all durations drop to 0 and looping animations stop.

## Components

**Buttons.** Always pills (`--btn-radius`).
- Primary: `--text` background, `--cream` text. Secondary: transparent with a `--line-strong` border. On dark: cream fill, or ghost with a translucent cream border.
- Sizes: 32px (`--btn-h-sm`, app and dashboard), 42px (`--btn-h`, website default), 52px (`--btn-h-lg`, hero calls to action).
- Icon buttons are 34px circles. Labels are verbs in sentence case ("Connect", "Download", "Start a 30-day pilot").

**Chips and tags.** Pills. Neutral: `--surface`. Status: `--ok-soft` with `--ok`, `--warn-soft` with `--warn`, `--accent-soft` with `--coral-700`, `--data-soft` with `--data`. 11 to 12.5px text.

**Cards.**
- App and dashboard: white, 1px `--line` border, `--card-radius`, no shadow; on hover the border darkens to `--line-strong`.
- Website: tinted backgrounds (`--tint-*` or night), no border, `--card-radius`, scale 1.01 on hover.
- Mono uppercase label at the top, then the title, then supporting text in `--text-3`.

**Inputs.** `--input-radius`, `--line-strong` border, white background; focus shows the coral ring (`--focus-ring`, or a 2px `--accent` outline).

**Menus and popovers.** `--menu-radius`, `--shadow-3`, 6px padding, rows `--radius-sm`. Plain text rows; a check in `--info` marks the current choice; `›` opens a submenu. A menu opens toward the side with room and scrolls when neither side fits.

**Sidebar.** `--surface-soft` background, `--line-soft` border. Items `--radius-sm`; hover `--surface`; active `--surface-2` with `--text`.

**Composer.** White, `--radius-xl`, `--shadow-2`. The model picker sits inside on the right; the `--surface` shortcut tray tucks underneath.

**Tables and data.** Thin `--line` rules, no zebra stripes. Header cells 12px `--text-mute`. Numbers right-aligned and tabular. Bars and meters in indigo on `--surface-2` tracks.

**Status dots.** Sage means live and healthy. Coral means recording, new, or needs you. 7 to 8px with a soft halo.

**File-type tiles.** 40×46 tiles with a folded corner, in the file type's product colour (see Allowed exceptions).

## Surface notes

- **App:** 15px base. White canvas, `--surface-soft` sidebar. Pills, 14px cards, 22px composer.
- **Dashboard:** the same palette and shapes, tuned for density: 13.5px base, 32px buttons, flat cards with 16 to 20px padding, indigo for every chart.
- **Website:** 16px base, large type, tinted cards, generous space, entrances triggered on scroll.

## Writing

Plain words, sentence case, no exclamation marks. Lead with what the person gets. Buttons are verbs. Numbers carry units ("6 h a week back").

## Do and don't

- **Do** use role tokens (`--surface`, `--text-mute`, `--line-soft`) instead of raw values.
- **Do** keep coral to small accents; one coral thing per view is plenty.
- **Do** use pills for actions, 14px for cards, 18px for anything that floats.
- **Don't** add cool greys (zinc, slate) or pure black.
- **Don't** use coral for chart series or large backgrounds.
- **Don't** add new fonts, weights above 600, or new easing curves.
- **Don't** edit a copy of `tokens.css`; edit `design/tokens.css` and run `design/sync.sh`.

## Changing the system

1. Edit `design/tokens.css` (and this file if a rule changes).
2. Run `design/sync.sh`.
3. Check the app start screen, a dashboard page with charts (Blueprint) and Home v2 side by side.
4. Rebuild the app with `apps/barry-desktop/build.sh`.
