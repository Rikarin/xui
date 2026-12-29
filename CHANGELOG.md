## 3.2.1 (2026-12-29)

### 🩹 Fixes

- **collapse:** skip animation when the Web Animations API is unavailable ([#174](https://github.com/Rikarin/xui/issues/174))

### ❤️ Thank You

- fronstone26 @fronstone26

## 3.2.0 (2026-11-08)

### 🚀 Features

- **core:** dress the remaining catalogue in the bezelled skin ([538f578e](https://github.com/Rikarin/xui/commit/538f578e))

### ❤️ Thank You

- Rikarin @Rikarin

## 3.1.0 (2026-11-04)

### 🚀 Features

- **app:** add a style picker to the docs header ([d39b746d](https://github.com/Rikarin/xui/commit/d39b746d))
- **app:** render the hotkeys demo, and let a preview be written by hand ([af6333b0](https://github.com/Rikarin/xui/commit/af6333b0))
- **app:** write the four remaining docs previews ([72fbf1e9](https://github.com/Rikarin/xui/commit/72fbf1e9))
- **code-block:** give the bezelled skin a code surface ([5bb9b367](https://github.com/Rikarin/xui/commit/5bb9b367))
- **core:** add a control radius and the chrome tokens ([f0d830c7](https://github.com/Rikarin/xui/commit/f0d830c7))
- **core:** add the bezelled skin ([78b700f9](https://github.com/Rikarin/xui/commit/78b700f9))
- **core:** dress prose in the bezelled skin ([bf9dd7ed](https://github.com/Rikarin/xui/commit/bf9dd7ed))
- **core:** make kbd a keycap in the bezelled skin ([bf30ed56](https://github.com/Rikarin/xui/commit/bf30ed56))
- **core:** dress the pop-up buttons and the checkable controls ([fb13776d](https://github.com/Rikarin/xui/commit/fb13776d))
- **core:** give the floating surfaces the skin's material ([afa9c90f](https://github.com/Rikarin/xui/commit/afa9c90f))
- **core:** finish the skin's menus, rows and all ([bcd86748](https://github.com/Rikarin/xui/commit/bcd86748))
- **core:** brighten the filled menu row in dark ([8f029fcc](https://github.com/Rikarin/xui/commit/8f029fcc))
- **core:** dress the colour picker's own controls ([aea743c7](https://github.com/Rikarin/xui/commit/aea743c7))
- **core:** give the control card a face and depth ([1eb932ed](https://github.com/Rikarin/xui/commit/1eb932ed))
- **core:** give the switch its metal knob ([bf06156d](https://github.com/Rikarin/xui/commit/bf06156d))
- **core:** dress the rest of the catalogue in the bezelled skin ([b2978c67](https://github.com/Rikarin/xui/commit/b2978c67))
- **ui:** reflect the resolved variant on the host ([b3f1845a](https://github.com/Rikarin/xui/commit/b3f1845a))

### 🩹 Fixes

- **button:** repair the bezelled skin's variants ([58005f56](https://github.com/Rikarin/xui/commit/58005f56))
- **core:** stop the bezelled skin doubling a button group's seams ([5ae1f233](https://github.com/Rikarin/xui/commit/5ae1f233))
- **core:** land the skin on the controls it was missing ([1a01ba3d](https://github.com/Rikarin/xui/commit/1a01ba3d))
- **core:** make a floating panel read against the page behind it ([d7978e3e](https://github.com/Rikarin/xui/commit/d7978e3e))
- **core:** tune the menu glass by looking at it ([1ec484e0](https://github.com/Rikarin/xui/commit/1ec484e0))
- **core:** fill the cascader's in-path row, which never matched ([422cc57a](https://github.com/Rikarin/xui/commit/422cc57a))
- **core:** keep the switch a slot and the radio a well when on ([c7b2271a](https://github.com/Rikarin/xui/commit/c7b2271a))
- **core:** give the control card the same switch and radio ([b54f95a7](https://github.com/Rikarin/xui/commit/b54f95a7))
- **ui:** let the host own the control's box ([d59afd57](https://github.com/Rikarin/xui/commit/d59afd57))

### ❤️ Thank You

- Rikarin @Rikarin

## 3.0.1 (2026-09-17)

### 🩹 Fixes

- **checkbox:** size the box on the control scale instead of from the tick ([0662eda5](https://github.com/Rikarin/xui/commit/0662eda5))

### ❤️ Thank You

- Claude Opus 5
- Rikarin @Rikarin

# 3.0.0 (2026-09-10)

### 🩹 Fixes

- **icon:** bundle NgIcon into XuiIconImports; fix the section docstring ([#154](https://github.com/Rikarin/xui/issues/154))
- **numeric-input:** emit valueChange so [(value)] binds two-way ([#152](https://github.com/Rikarin/xui/issues/152))
- ⚠️  **tooltip:** prefix the bubble's color and compact inputs ([#153](https://github.com/Rikarin/xui/issues/153))

### ⚠️  Breaking Changes

- **tooltip:** prefix the bubble's color and compact inputs  ([#153](https://github.com/Rikarin/xui/issues/153))
  `color` and `compact` on `[xuiTooltip]` are now
  `xuiTooltipColor` and `xuiTooltipCompact`. A bare `color`/`compact` on the
  element no longer reaches the tooltip.
  Closes #153

### ❤️ Thank You

- Claude Opus 5
- Rikarin @Rikarin

## 2.3.0 (2026-08-29)

This was a version bump only, there were no code changes.

## 2.2.6 (2026-08-29)

This was a version bump only, there were no code changes.

## 2.2.6-alpha.0 (2026-08-29)

### 🩹 Fixes

- **button:** drop the spaces from the transition property list ([1e0a739e](https://github.com/Rikarin/xui/commit/1e0a739e))

### ❤️ Thank You

- Rikarin @Rikarin

## 2.2.5 (2026-08-12)

This was a version bump only, there were no code changes.

## 2.2.5-alpha.0 (2026-08-12)

### 🩹 Fixes

- **carousel:** stop autoplay advancing the slide during a server render ([fc653a21](https://github.com/Rikarin/xui/commit/fc653a21))
- **drawer:** stop the slide-in reaching pane.animate on the server ([a23a3b58](https://github.com/Rikarin/xui/commit/a23a3b58))
- **panel-stack:** stop the slide reaching element.animate on the server ([b8d8702d](https://github.com/Rikarin/xui/commit/b8d8702d))

### ❤️ Thank You

- Claude Opus 5
- Rikarin @Rikarin

## 2.2.4 (2026-08-12)

This was a version bump only, there were no code changes.

## 2.2.4-alpha.0 (2026-08-12)

### 🩹 Fixes

- **dock-manager:** render pane bodies where hydration can find them ([bcb95706](https://github.com/Rikarin/xui/commit/bcb95706))

### ❤️ Thank You

- Claude Opus 5
- Rikarin @Rikarin

## 2.2.3 (2026-08-12)

This was a version bump only, there were no code changes.

## 2.2.3-alpha.0 (2026-08-12)

### 🩹 Fixes

- **core:** allocate generated ids per application, not per process ([#2](https://github.com/Rikarin/xui/issues/2))
- **core:** strip only a trailing -checkbox from the checkbox button id ([908e5140](https://github.com/Rikarin/xui/commit/908e5140))
- **konva:** render a stage on the server instead of throwing in its constructor ([eedf0642](https://github.com/Rikarin/xui/commit/eedf0642))

### ❤️ Thank You

- Claude Opus 5
- Rikarin @Rikarin

## 2.2.2 (2026-08-12)

This was a version bump only, there were no code changes.

## 2.2.2-alpha.0 (2026-08-12)

### 🩹 Fixes

- **dock-manager:** allocate pane keys per application, not per process ([58110355](https://github.com/Rikarin/xui/commit/58110355))

### ❤️ Thank You

- Claude Opus 5
- Rikarin @Rikarin

## 2.2.1 (2026-08-12)

This was a version bump only, there were no code changes.

## 2.2.1-alpha.1 (2026-08-12)

### 🩹 Fixes

- **ui:** stop reading a layout that does not exist on the server ([61b469ba](https://github.com/Rikarin/xui/commit/61b469ba))

### ❤️ Thank You

- Claude Opus 5
- Rikarin @Rikarin

## 2.2.1-alpha.0 (2026-08-11)

### 🩹 Fixes

- **overflow-list:** stop measuring the DOM on the server ([6218d79d](https://github.com/Rikarin/xui/commit/6218d79d))

### ❤️ Thank You

- Claude Opus 5
- Rikarin @Rikarin

## 2.2.0 (2026-08-07)

This was a version bump only, there were no code changes.

## 2.2.0-alpha.0 (2026-08-05)

### 🚀 Features

- **tabs:** let a tab go without an id ([6c077bc2](https://github.com/Rikarin/xui/commit/6c077bc2))

### ❤️ Thank You

- Claude Opus 5
- Rikarin @Rikarin

## 2.1.0 (2026-07-31)

This was a version bump only, there were no code changes.

## 2.1.0-alpha.2 (2026-07-31)

### 🩹 Fixes

- **ci:** fix project release ([e0d0589a](https://github.com/Rikarin/xui/commit/e0d0589a))
- **tools:** stop the library generator overriding the release manifest roots ([3e8f5e36](https://github.com/Rikarin/xui/commit/3e8f5e36))

### ❤️ Thank You

- Claude Opus 5
- Rikarin @Rikarin

## 2.1.0-alpha.1 (2026-07-31)

### 🩹 Fixes

- **ci:** add README, LICENSE and update package.json in new components ([1c396b90](https://github.com/Rikarin/xui/commit/1c396b90))
- **code-block:** make the copy control small, muted and out of the way ([a3fcb79f](https://github.com/Rikarin/xui/commit/a3fcb79f))
- **repo:** bring the three new packages up to the released version ([bb5c142b](https://github.com/Rikarin/xui/commit/bb5c142b))

### ❤️ Thank You

- Claude Opus 5
- Rikarin @Rikarin

## 2.1.0-alpha.0 (2026-07-31)

### 🚀 Features

- **breadcrumb:** collapse the middle by count ([687f4586](https://github.com/Rikarin/xui/commit/687f4586))
- **code-block:** add the package ([b8834bfe](https://github.com/Rikarin/xui/commit/b8834bfe))
- **core:** add the primitives the documentation packages are built on ([e6e3cfc5](https://github.com/Rikarin/xui/commit/e6e3cfc5))
- **omnibar:** scale the palette from a command list to a search index ([367ebf1e](https://github.com/Rikarin/xui/commit/367ebf1e))
- **prose:** add the package ([454b7640](https://github.com/Rikarin/xui/commit/454b7640))
- **toc:** add the package ([a95f2596](https://github.com/Rikarin/xui/commit/a95f2596))
- **tree:** follow the router, and make expansion controllable ([0b078e7c](https://github.com/Rikarin/xui/commit/0b078e7c))

### 🩹 Fixes

- **app:** read a story's description from the comment above meta, not the file's first ([ccaccfe4](https://github.com/Rikarin/xui/commit/ccaccfe4))
- **app:** render the previews of stories whose fixtures are not attributes ([304ed224](https://github.com/Rikarin/xui/commit/304ed224))
- **ci:** update package-lock.yaml ([d9807f12](https://github.com/Rikarin/xui/commit/d9807f12))
- **storybook:** hand the code-block and toc examples their fixtures as props ([ad2272e9](https://github.com/Rikarin/xui/commit/ad2272e9))
- **tabs:** let a tab list come from a control-flow block ([8bb889bd](https://github.com/Rikarin/xui/commit/8bb889bd))

### ❤️ Thank You

- Claude Opus 5
- Rikarin @Rikarin

# 2.0.0 (2026-07-26)

This was a version bump only, there were no code changes.

## 2.0.0-alpha.22 (2026-07-26)

### 🩹 Fixes

- **mcp:** key the index build on the sources it actually reads ([24ad831a](https://github.com/Rikarin/xui/commit/24ad831a))
- **mcp:** report the published version, not the one baked into the index ([1591598e](https://github.com/Rikarin/xui/commit/1591598e))

### ❤️ Thank You

- Rikarin @Rikarin

## 2.0.0-alpha.21 (2026-07-26)

### 🚀 Features

- **repo:** require doc comments on every exported component API ([a118a8c7](https://github.com/Rikarin/xui/commit/a118a8c7))

### 🩹 Fixes

- **app:** span the API table dividers over the full row height ([b67a644d](https://github.com/Rikarin/xui/commit/b67a644d))

### ❤️ Thank You

- Rikarin @Rikarin

## 2.0.0-alpha.20 (2026-07-26)

### 🩹 Fixes

- **docs:** load a preview per navigation, not once per component ([5f98d3f2](https://github.com/Rikarin/xui/commit/5f98d3f2))

### 🔥 Performance

- **app:** ship the docs as static files, with no worker at all ([691b9f52](https://github.com/Rikarin/xui/commit/691b9f52))

### ❤️ Thank You

- Claude Opus 5
- Rikarin @Rikarin

## 2.0.0-alpha.19 (2026-07-26)

### 🔥 Performance

- **app:** keep the demos and the chart library out of the worker ([bdc345ef](https://github.com/Rikarin/xui/commit/bdc345ef))

### ❤️ Thank You

- Claude Opus 5
- Rikarin @Rikarin

## 2.0.0-alpha.18 (2026-07-26)

### 🚀 Features

- **drawer:** slide the drawer back out when it closes ([52aade04](https://github.com/Rikarin/xui/commit/52aade04))

### 🩹 Fixes

- **docs:** stop rendering a preview of a story's host component ([5a05e05c](https://github.com/Rikarin/xui/commit/5a05e05c))
- **docs:** give a preview the arguments its story was written with ([72285e97](https://github.com/Rikarin/xui/commit/72285e97))
- **docs:** give a preview room to be as wide as its frame ([93777352](https://github.com/Rikarin/xui/commit/93777352))
- **docs:** keep the arguments a story overrode for one element ([c50c62c6](https://github.com/Rikarin/xui/commit/c50c62c6))
- **tabs:** show a not-allowed cursor on a disabled tab ([28ddeaeb](https://github.com/Rikarin/xui/commit/28ddeaeb))
- **ui:** show a not-allowed cursor on the rest of the disabled controls ([f1a7c71f](https://github.com/Rikarin/xui/commit/f1a7c71f))

### ❤️ Thank You

- Claude Opus 5
- Rikarin @Rikarin

## 2.0.0-alpha.17 (2026-07-26)

### 🚀 Features

- **app:** give every docs heading a link to itself ([84ea3ad5](https://github.com/Rikarin/xui/commit/84ea3ad5))
- **app:** scroll the sidebar to the page you are on ([1cd95c82](https://github.com/Rikarin/xui/commit/1cd95c82))
- ⚠️  **ui:** remove the badge package in favour of tag ([8f76d868](https://github.com/Rikarin/xui/commit/8f76d868))

### 🩹 Fixes

- **app:** keep the on-this-page links on the page they are on ([ecee0578](https://github.com/Rikarin/xui/commit/ecee0578))
- **carousel:** give the fade effect a height, and the docs some slides ([ad8021b5](https://github.com/Rikarin/xui/commit/ad8021b5))
- **data-table:** run the header band and the row rules to the scrollbar ([335dfc7e](https://github.com/Rikarin/xui/commit/335dfc7e))
- **date-range-picker:** let the months wrap and round the band's ends ([e75c7c7f](https://github.com/Rikarin/xui/commit/e75c7c7f))
- **descriptions:** make the title the bordered box's header ([1a7e1441](https://github.com/Rikarin/xui/commit/1a7e1441))
- **docs:** document a story that is only its own host component ([5602e91b](https://github.com/Rikarin/xui/commit/5602e91b))
- **menubar:** light a trigger on hover and while its menu is open ([f454cb56](https://github.com/Rikarin/xui/commit/f454cb56))
- **popover:** let a panel carry content that is already a surface ([fd39ec9f](https://github.com/Rikarin/xui/commit/fd39ec9f))
- **repo:** repair the date range picker's month maths and its range strip ([32d23733](https://github.com/Rikarin/xui/commit/32d23733))
- **storybook:** make the interactive card example actually selectable ([5e2832f5](https://github.com/Rikarin/xui/commit/5e2832f5))
- **storybook:** write the card list's rows out so the docs can show them ([46a0e690](https://github.com/Rikarin/xui/commit/46a0e690))
- **table:** size the columns in the modifiers example ([8640965f](https://github.com/Rikarin/xui/commit/8640965f))
- **tag-input:** make the tokens real tags ([91bdb4a5](https://github.com/Rikarin/xui/commit/91bdb4a5))
- **tree-select:** make the selected values read as tags ([9c5b4b15](https://github.com/Rikarin/xui/commit/9c5b4b15))

### ⚠️  Breaking Changes

- **ui:** remove the badge package in favour of tag  ([8f76d868](https://github.com/Rikarin/xui/commit/8f76d868))
  `@xui/badge` is removed. Replace `<span xuiBadge>` with
  `<xui-tag>`; `color` and `large` carry over, `static` is the default, and
  `secondary` has no equivalent — use the default or `minimal`.

### ❤️ Thank You

- Claude Opus 5
- Rikarin @Rikarin

## 2.0.0-alpha.16 (2026-07-26)

### 🩹 Fixes

- **numeric-input:** size the stepper glyphs to the row they sit in ([f03c3c5b](https://github.com/Rikarin/xui/commit/f03c3c5b))
- **numeric-input:** put the stepper rule on the edge facing the field ([c7528701](https://github.com/Rikarin/xui/commit/c7528701))
- **radio:** keep the dot on whole pixels ([66391dc6](https://github.com/Rikarin/xui/commit/66391dc6))
- **repo:** ship the licence with every published package ([5ef440b1](https://github.com/Rikarin/xui/commit/5ef440b1))
- **segmented-control:** show a not-allowed cursor on a disabled segment ([c8d51a8b](https://github.com/Rikarin/xui/commit/c8d51a8b))
- **segmented-control:** give the selected segment a visible surface ([2c2afdc1](https://github.com/Rikarin/xui/commit/2c2afdc1))
- **slider:** draw ticks on the axis, not on every step ([e0c6786e](https://github.com/Rikarin/xui/commit/e0c6786e))
- **storybook:** fit the input adornments to the control they sit in ([5417d8eb](https://github.com/Rikarin/xui/commit/5417d8eb))
- **storybook:** let the rich text editor's examples reach the docs ([00842577](https://github.com/Rikarin/xui/commit/00842577))
- **switch:** rest the thumb the same distance from either edge ([965a7947](https://github.com/Rikarin/xui/commit/965a7947))

### ❤️ Thank You

- Claude Opus 5
- Rikarin @Rikarin

## 2.0.0-alpha.15 (2026-07-26)

### 🩹 Fixes

- **app:** carry every declarable a docs preview needs ([d14e126f](https://github.com/Rikarin/xui/commit/d14e126f))
- **core:** make XNativeDateAdapter.create depend only on its arguments ([c78cf8d5](https://github.com/Rikarin/xui/commit/c78cf8d5))

### ❤️ Thank You

- Claude Opus 5
- Rikarin @Rikarin

## 2.0.0-alpha.14 (2026-07-26)

### 🩹 Fixes

- **checkbox:** stop the end-aligned example stretching its box ([8221d05f](https://github.com/Rikarin/xui/commit/8221d05f))
- ⚠️  **icon:** colour the icon through the variable ng-icon reads ([f76ae65e](https://github.com/Rikarin/xui/commit/f76ae65e))
- **storybook:** open the vertical group's menus beside their triggers ([ead922aa](https://github.com/Rikarin/xui/commit/ead922aa))

### ⚠️  Breaking Changes

- **icon:** colour the icon through the variable ng-icon reads  ([f76ae65e](https://github.com/Rikarin/xui/commit/f76ae65e))
  `iconVariants` and `XuiIconVariants` are replaced by
  `iconColors` and `XuiIconColor`. The template API is unchanged.

### ❤️ Thank You

- Claude Opus 5
- Rikarin @Rikarin

## 2.0.0-alpha.13 (2026-07-26)

### 🩹 Fixes

- **app:** build the SSR bundle for the edge, not for Node ([7c13cc7a](https://github.com/Rikarin/xui/commit/7c13cc7a))

### ❤️ Thank You

- Claude Opus 5
- Rikarin @Rikarin

## 2.0.0-alpha.12 (2026-07-26)

### 🚀 Features

- **admin:** add a worked admin application example ([d440c2b1](https://github.com/Rikarin/xui/commit/d440c2b1))
- **app:** replace ng-doc with a documentation site built from xUI ([69ea65c1](https://github.com/Rikarin/xui/commit/69ea65c1))
- **app:** add a theme builder ([950e5683](https://github.com/Rikarin/xui/commit/950e5683))
- **core:** a shared theme store, and the apps practice what xUI preaches ([2dd97ac0](https://github.com/Rikarin/xui/commit/2dd97ac0))
- **form-field:** accept every field control, not just the input ([5ff96fa9](https://github.com/Rikarin/xui/commit/5ff96fa9))
- **ui:** a config token for every variant-bearing package ([fc4d81ea](https://github.com/Rikarin/xui/commit/fc4d81ea))
- **ui:** every value control is a real form control ([0f758c01](https://github.com/Rikarin/xui/commit/0f758c01))
- ⚠️  **ui:** export every cva variant map ([611f52d3](https://github.com/Rikarin/xui/commit/611f52d3))

### 🩹 Fixes

- **admin:** restore the build by adding the assets directory ([abac017e](https://github.com/Rikarin/xui/commit/abac017e))
- **app:** correct what the first pass got wrong in the browser ([a77c5137](https://github.com/Rikarin/xui/commit/a77c5137))
- **app:** stop the API tables overflowing, and give previews their story data ([19fd2476](https://github.com/Rikarin/xui/commit/19fd2476))
- **app:** render previews again, and stop the frame clipping their popups ([332596fb](https://github.com/Rikarin/xui/commit/332596fb))
- **app-e2e:** assert the hero copy the home page renders ([a23ae364](https://github.com/Rikarin/xui/commit/a23ae364))
- **core:** stop the adapters and signal state drifting apart ([0abf31af](https://github.com/Rikarin/xui/commit/0abf31af))
- **repo:** use the zoneless jest test env in app and admin ([0aa7f9b8](https://github.com/Rikarin/xui/commit/0aa7f9b8))
- **tools:** survive strict null checks in the generators ([0d40cc93](https://github.com/Rikarin/xui/commit/0d40cc93))
- **ui:** plug leaks, duplicate ids and class-contract gaps ([7b252170](https://github.com/Rikarin/xui/commit/7b252170))

### ⚠️  Breaking Changes

- **ui:** export every cva variant map  ([611f52d3](https://github.com/Rikarin/xui/commit/611f52d3))
  tabVariants and actionVariants were renamed while being
  exported.

### ❤️ Thank You

- Claude Fable 5
- Claude Opus 5
- Rikarin @Rikarin

## 2.0.0-alpha.11 (2026-07-25)

### 🚀 Features

- **core:** put every control on one density scale ([0d4045a](https://github.com/Rikarin/xui/commit/0d4045a))

### 🩹 Fixes

- **input:** scale adornments, icons and inner buttons with the field ([9a0ceef](https://github.com/Rikarin/xui/commit/9a0ceef))
- **repo:** authenticate the npm preflight the way npm actually reads credentials ([d31ed7c](https://github.com/Rikarin/xui/commit/d31ed7c))

### ❤️ Thank You

- Claude Opus 5
- Rikarin @Rikarin

## 2.0.0-alpha.10 (2026-07-25)

### 🚀 Features

- **core:** add an ng-add schematic ([122868a](https://github.com/Rikarin/xui/commit/122868a))

### 🩹 Fixes

- **repo:** version every package, not just the first sixteen ([a918b5e](https://github.com/Rikarin/xui/commit/a918b5e))

### ❤️ Thank You

- Claude Opus 5
- Rikarin @Rikarin

## 2.0.0-alpha.9 (2026-07-25)

### 🚀 Features

- update packages ([e3c1a13](https://github.com/Rikarin/xui/commit/e3c1a13))
- update packages ([bfcab74](https://github.com/Rikarin/xui/commit/bfcab74))
- checkbox improvements ([eec35a5](https://github.com/Rikarin/xui/commit/eec35a5))

### 🩹 Fixes

- versions ([4776746](https://github.com/Rikarin/xui/commit/4776746))
- update readme ([5ec2b60](https://github.com/Rikarin/xui/commit/5ec2b60))

### ❤️ Thank You

- Rikarin @Rikarin

## 2.0.0-alpha.8 (2025-06-15)

### 🚀 Features

- update nx ([bc26bff](https://github.com/Rikarin/xui/commit/bc26bff))
- update packages ([ff434e6](https://github.com/Rikarin/xui/commit/ff434e6))
- update package dependencies ([6bc773a](https://github.com/Rikarin/xui/commit/6bc773a))
- spinner ([0088905](https://github.com/Rikarin/xui/commit/0088905))
- spinner ([abb3fb1](https://github.com/Rikarin/xui/commit/abb3fb1))
- update to resolve docs issues ([61e79d9](https://github.com/Rikarin/xui/commit/61e79d9))

### 🩹 Fixes

- stuff ([c223f84](https://github.com/Rikarin/xui/commit/c223f84))
- OnPush only ([baefb8a](https://github.com/Rikarin/xui/commit/baefb8a))
- storybook ([7cc04a1](https://github.com/Rikarin/xui/commit/7cc04a1))

### ❤️ Thank You

- Rikarin @Rikarin

# [2.0.0-alpha.7](https://github.com/Rikarin/xui/compare/v2.0.0-alpha.6...v2.0.0-alpha.7) (2025-06-11)

### Bug Fixes

- table package access ([5a71586](https://github.com/Rikarin/xui/commit/5a715860eacdd78a09edbbb4249663f7fd73a3ea))

# [2.0.0-alpha.6](https://github.com/Rikarin/xui/compare/v2.0.0-alpha.5...v2.0.0-alpha.6) (2025-04-01)

### Bug Fixes

- table package access ([b2795d2](https://github.com/Rikarin/xui/commit/b2795d27126db096bdb7cfc5be7a0b1e21ade96e))

# [2.0.0-alpha.5](https://github.com/Rikarin/xui/compare/v2.0.0-alpha.4...v2.0.0-alpha.5) (2025-04-01)

### Bug Fixes

- update package and readme ([88b3c62](https://github.com/Rikarin/xui/commit/88b3c62adb04c4905ee691571e6e37c3db7e06dd))

### Features

- table and data table components ([49aab59](https://github.com/Rikarin/xui/commit/49aab59950fe8c2271abad5183d24ca8697a1ce6))

# [2.0.0-alpha.4](https://github.com/Rikarin/xui/compare/v2.0.0-alpha.3...v2.0.0-alpha.4) (2025-03-31)

### Bug Fixes

- button publish ([d795133](https://github.com/Rikarin/xui/commit/d79513301aae166d66bffd03896b29fb3569b1b8))

# [2.0.0-alpha.3](https://github.com/Rikarin/xui/compare/v2.0.0-alpha.2...v2.0.0-alpha.3) (2025-03-31)

### Bug Fixes

- test ([79f31d3](https://github.com/Rikarin/xui/commit/79f31d38df9cb00edcfbeb2ca5108a887c8c6e35))

# [2.0.0-alpha.2](https://github.com/Rikarin/xui/compare/v2.0.0-alpha.1...v2.0.0-alpha.2) (2025-03-31)

### Bug Fixes

- description ([2111f91](https://github.com/Rikarin/xui/commit/2111f91add81956a30a851802a265bd1dae2e4d1))
- scripts ([954c700](https://github.com/Rikarin/xui/commit/954c70034092ea5ffbfa5c8fc58d7816b4a9f7fd))
- test ([67b234a](https://github.com/Rikarin/xui/commit/67b234a6af713428c959fc777d15d313e6d33b2f))

### Features

- publish ci ([81b889d](https://github.com/Rikarin/xui/commit/81b889d351c52c5e00f275acba9d75a99dfcef86))

# [2.0.0-alpha.1](https://github.com/Rikarin/xui/compare/v2.0.0-alpha.0...v2.0.0-alpha.1) (2025-03-31)

### Bug Fixes

- publish public ([0ca6682](https://github.com/Rikarin/xui/commit/0ca668234e36ec04963952befa53a384029742b5))

### Features

- update projects generator ([c59e85f](https://github.com/Rikarin/xui/commit/c59e85f057c96b7ef66b4744bb4603d720e404d7))

# [2.0.0-alpha.0](https://github.com/Rikarin/xui/compare/8b75fc82b79300adcd6940fdfec3808ebbb860e0...v2.0.0-alpha.0) (2025-03-31)

### Bug Fixes

- 🐛 remove husky stuff ([6a45b82](https://github.com/Rikarin/xui/commit/6a45b821e90fceb70cc4b629a75e902e427bfe52))
- 🐛 remove singing from release ([a885f9c](https://github.com/Rikarin/xui/commit/a885f9cb30c0ca5c16cde852628787b1541f8e06))
- angular import ([c940faa](https://github.com/Rikarin/xui/commit/c940faa442b46ba2b629834724eb4f71d188539f))
- background theme variable ([d0ca385](https://github.com/Rikarin/xui/commit/d0ca385c5f876bccaf230a138b9c5da5cac54008))
- budgets ([81358b8](https://github.com/Rikarin/xui/commit/81358b8d191a55c8ea309677f9bb751ef15e66a7))
- build ([6a451d6](https://github.com/Rikarin/xui/commit/6a451d6544ae2f673f271c030a8868c24a20b6b4))
- build ([d22a7be](https://github.com/Rikarin/xui/commit/d22a7bea87fb5a1948fc2674c0456d4703096729))
- build ([4c5dfb8](https://github.com/Rikarin/xui/commit/4c5dfb84c7234a3243ae84f635fd5c7013120679))
- build ([aa06b54](https://github.com/Rikarin/xui/commit/aa06b548d1af307f99b4882c7226bb516849753b))
- build ([58d841d](https://github.com/Rikarin/xui/commit/58d841db69b832eb36bdf8ba73f2c4cfb17c518a))
- button size, border radius and input sizing ([7879330](https://github.com/Rikarin/xui/commit/7879330c84e58e89f025b966d1e8c9516ea57c9b))
- button xShine attribute and style of minimal button ([2918f73](https://github.com/Rikarin/xui/commit/2918f73f51971af28e0a27eef899c57fdf77cc42))
- **button:** fix style and api ([b6ad1e6](https://github.com/Rikarin/xui/commit/b6ad1e68e543e30a57cdddd5c1d81d8412d36fa4))
- **button:** improve button style ([c6af699](https://github.com/Rikarin/xui/commit/c6af699398b52bd1749f8d789a7c3cdb7e9e5d05))
- checkbox border ([6bee154](https://github.com/Rikarin/xui/commit/6bee154cb6411ba3a9acad1c42b1c9286916b51a))
- ci build ([4db7f09](https://github.com/Rikarin/xui/commit/4db7f09e0e73f37357761f0b11cc714574b687dd))
- circular dependencies ([1c35c83](https://github.com/Rikarin/xui/commit/1c35c83cbf1a581eb1dc92994755f2525bd05893))
- circular dependency ([4892356](https://github.com/Rikarin/xui/commit/48923565651e57c6215518bba90ce826268bbaba))
- ControlValueAccessors ([8952509](https://github.com/Rikarin/xui/commit/895250931069c410249e5e6cf7d68ec84080d7b8))
- cyclic dependency between components ([c1b059b](https://github.com/Rikarin/xui/commit/c1b059b8a98d15f73ffc0c3e0f41d4c9e751bfc7))
- default value propagation inside ControlValueAccessors ([337a220](https://github.com/Rikarin/xui/commit/337a220c9a38e0f54f38ad7a7f1328af2d53f559))
- dependencies ([5711315](https://github.com/Rikarin/xui/commit/571131599b888fe97737d8ddac62bc32f755cf53))
- disable linting ([7756c94](https://github.com/Rikarin/xui/commit/7756c9468bf0bc12079ec06529304552c55e53a3))
- do not expose redundant types ([4a0042f](https://github.com/Rikarin/xui/commit/4a0042fe659278792013333b849baa8de2ede683))
- docker-manager css ([599e7c8](https://github.com/Rikarin/xui/commit/599e7c815c620603bed2072c5936127939e7ccbb))
- don't emit click event when button is disabled ([de2966f](https://github.com/Rikarin/xui/commit/de2966ff593771e12ed26de07d7c6b3bce1e7aea))
- duration of snackbar in xui-settings ([41315f8](https://github.com/Rikarin/xui/commit/41315f89bf43450f4b04dea06b5eedc26965bfc5))
- enhance performance, update, add cypress CT ([d82a70b](https://github.com/Rikarin/xui/commit/d82a70b42399b09a69244da0299fb4a268f38e13))
- examples ([35f2f7d](https://github.com/Rikarin/xui/commit/35f2f7d39b19bd9bdeeeb06d516fecbbab8509ff))
- exports ([526d029](https://github.com/Rikarin/xui/commit/526d029e5156307dae5876795497e47cfc8c3f79))
- file naming ([552db9d](https://github.com/Rikarin/xui/commit/552db9d52e3701e6f6d242d78cee72274ca158df))
- fix ts lint ([d770e02](https://github.com/Rikarin/xui/commit/d770e022cee4df5bdff59b94bd37367257a2ab33))
- fix xui-card title and actions ([a500ef0](https://github.com/Rikarin/xui/commit/a500ef011b551efdbd5602c34bf98a09d8867c85))
- focus ([d10cc2b](https://github.com/Rikarin/xui/commit/d10cc2bbeb09e58fd9b7b43d3c7ea9f48c36fcc2))
- focus ([63a2cb8](https://github.com/Rikarin/xui/commit/63a2cb88f6575e54e23a0f4d0cbdef63db248e94))
- function exposion ([72843c3](https://github.com/Rikarin/xui/commit/72843c3ac132ca9eb13305bcda9b1374a2d20b8d))
- husky ([a2319a4](https://github.com/Rikarin/xui/commit/a2319a4f19867baaaccf742f312590b085f47aec))
- icon sizing ([28d2ba1](https://github.com/Rikarin/xui/commit/28d2ba1d993935a0b2653e8ea630dde485fa6258))
- icons ([993ec7f](https://github.com/Rikarin/xui/commit/993ec7fb7f8d99906176da79ae0becadb6fb30f8))
- image-upload ([d42cdf6](https://github.com/Rikarin/xui/commit/d42cdf6c5c10b8c2773a5fdc07dc91718e1d5742))
- imports ([337f63f](https://github.com/Rikarin/xui/commit/337f63f4236b019562127f096d1de821f7f2b431))
- improve context-menu and popover ([5648fe8](https://github.com/Rikarin/xui/commit/5648fe8003cc7a8c7e8485c45a5229a0faaac554))
- improve icon type of button ([6628304](https://github.com/Rikarin/xui/commit/662830458b8e270ccafc604d0f6c09d62464b12e))
- improve stuff ([57263cb](https://github.com/Rikarin/xui/commit/57263cb7bbb509276bd840025b7e2125e0611544))
- improve stuff, temporary disable ShadowDom and use Emulated ([e81ba64](https://github.com/Rikarin/xui/commit/e81ba64a2d5442ce57a2d539941c945c290e1418))
- increase gap between elements in xui-radio-list ([b0aa4aa](https://github.com/Rikarin/xui/commit/b0aa4aa300f1d5d4bf1bf54e8473e4cdc138130c))
- lib build ([1fd4837](https://github.com/Rikarin/xui/commit/1fd48372e3819e484076b098026929433f3857ec))
- move font initializations to correct places ([ad5f922](https://github.com/Rikarin/xui/commit/ad5f92244e54a4b2fafbed51878e7ebe7abbd397))
- **netlify:** fix deployment to netlify ([b7436d8](https://github.com/Rikarin/xui/commit/b7436d89caaff9023ff2420cfed2a64379838e27))
- nx build ([8db4c8a](https://github.com/Rikarin/xui/commit/8db4c8aa4523fe98a7ef63fcab4fcea659b0c90a))
- package dependencies ([d6b33ec](https://github.com/Rikarin/xui/commit/d6b33ec394eae5701638fcf83f6f9e11c8f4720f))
- **page:** fix page ([37b0f45](https://github.com/Rikarin/xui/commit/37b0f45a7bfe00d82581b90d8b44abecafe247ac))
- popover trap focus ([a0a0923](https://github.com/Rikarin/xui/commit/a0a0923b1ec319482d56894b3c40700aa4f3b9dc))
- programmatically triggered slider didn't move the thumb ([a04021f](https://github.com/Rikarin/xui/commit/a04021ff8da945bbfcc3c98b677ba343c0585ea2))
- provenance ([c08de75](https://github.com/Rikarin/xui/commit/c08de75923cafcf63e3263eb8f6421b1606587ae))
- provenance ([4a50459](https://github.com/Rikarin/xui/commit/4a50459bc6d9adbdcb1e9858b2949c687cd8f5cb))
- provide $event in button's click emitter which fixes routerLink ([82ce453](https://github.com/Rikarin/xui/commit/82ce45319976676aba7dd3a530f4c55d13d33d7b))
- radio-list disabled state ([9e622e3](https://github.com/Rikarin/xui/commit/9e622e3720e0bff303081762fbbc278c6e621059))
- refactor color variables ([c9e8c74](https://github.com/Rikarin/xui/commit/c9e8c74038ba80ecac34a1ba9cdb6ddcea93a1e8))
- remove failing test ([276e3cf](https://github.com/Rikarin/xui/commit/276e3cf959a8a30b6730fb573c5bbcc798e3a1a7))
- remove import ([6da4810](https://github.com/Rikarin/xui/commit/6da4810fcdbd7614efe73aa4a4443870c5c4609f))
- remove lch dependency ([11898e6](https://github.com/Rikarin/xui/commit/11898e604190a28fef61a414cb5677d9695b8e11))
- remove redundant uses ([ec4811f](https://github.com/Rikarin/xui/commit/ec4811fd0bf92f982e009640896f37dc8db29f90))
- renaming packages ([c5ea2fc](https://github.com/Rikarin/xui/commit/c5ea2fc891dd5cfbcaee5fb02bed8845293065da))
- repository url ([30072a1](https://github.com/Rikarin/xui/commit/30072a1f68c910dd8931d348b94a3845e24cd735))
- repository url ([aa3b5b4](https://github.com/Rikarin/xui/commit/aa3b5b46bfba158f576a6fcf89e227ada60a264e))
- scrollbar design ([8e91747](https://github.com/Rikarin/xui/commit/8e9174766d1f3ad83ed93c8cfb83d99dab4a084f))
- scss mixins ([b10871d](https://github.com/Rikarin/xui/commit/b10871d377725d79c00f8786de69b27f649cbb6f))
- select formControl bindings ([afc6b52](https://github.com/Rikarin/xui/commit/afc6b52917c56445e55e666ac516ba47696d5eb0))
- slider ([2ea3ecb](https://github.com/Rikarin/xui/commit/2ea3ecb269f519bf2030604483bcab2efec5d10d))
- small fixes and improvements to docs ([c93efd1](https://github.com/Rikarin/xui/commit/c93efd1701f679e1b5399fb8554633892065a6fc))
- snackbar class and input font type ([69865b7](https://github.com/Rikarin/xui/commit/69865b7ac188dfa8318aadf33f1cbfe48895e3cc))
- snackbar in settings had wrong shadow ([eb5418e](https://github.com/Rikarin/xui/commit/eb5418e4473a75ea98b83b6e54fc65425ddbfba9))
- some stuff ([42a0f39](https://github.com/Rikarin/xui/commit/42a0f398c7219e6efaacc0f4b03a0f265bfc356a))
- strict template inputs handling ([e35f09d](https://github.com/Rikarin/xui/commit/e35f09dec6e5686c0a5054e795700d7197709ed9))
- stuff ([98a7e7d](https://github.com/Rikarin/xui/commit/98a7e7d99a1442c0435ac0feebb80f14c13daeb6))
- switch true/false values in toggle ([55e4e0e](https://github.com/Rikarin/xui/commit/55e4e0e1684226c239f9800bbb7a9f5365d5c511))
- table ([32cdda1](https://github.com/Rikarin/xui/commit/32cdda11772baf601b8e1930ef8cdd22a5971967))
- tabs disabled state ([975862a](https://github.com/Rikarin/xui/commit/975862a8a66e209b94a2d1572e14cb2bfd2fe54d))
- test ([ab9a797](https://github.com/Rikarin/xui/commit/ab9a797f654460b1334479b8ef67d07468ae83d3))
- **tests:** fix tests ([1e25165](https://github.com/Rikarin/xui/commit/1e25165451a89dc596e3ebf676a2de51bb8bcfaf))
- **title:** fix exports and optional service injection ([23c1682](https://github.com/Rikarin/xui/commit/23c1682bd42e9d9d33448220b29b67c265b30f5b))
- **title:** fixed access permissions ([5633ec1](https://github.com/Rikarin/xui/commit/5633ec1fe1de628685a7cd2dc279292606aa432f))
- tooltips ([cd148a9](https://github.com/Rikarin/xui/commit/cd148a9ec61416d46f4949041ce57925c5ce0354))
- translation strings and default translation in app ([ba41f38](https://github.com/Rikarin/xui/commit/ba41f38765e7c8fc187c6395314ef9641469ce24))
- update Angular ([62c9cc1](https://github.com/Rikarin/xui/commit/62c9cc17c03487b2096afebf17e0a2e64efb6e51))
- upgrading ([c208635](https://github.com/Rikarin/xui/commit/c2086357cc994ab836fc1c7edd61cf5e247dc2e3))
- use generic filter to indicate input's disabled state ([69a342d](https://github.com/Rikarin/xui/commit/69a342d9cfc7511c3dd1960887080adc661a236c))
- use own implementation of icons. Remove dependency onto mat components ([8e130a7](https://github.com/Rikarin/xui/commit/8e130a7a0e39f80dae06768d0165b00d16e4aaaa))
- window reference in focus service ([8d41fc2](https://github.com/Rikarin/xui/commit/8d41fc22a07261205eecd596bae5767d79d45920))
- xui-icon and xui-switch icon handling ([373a050](https://github.com/Rikarin/xui/commit/373a050102235849fe8773cd3fe0a2951a741656))
- xui-icon in button and context-menu ([4bc14c6](https://github.com/Rikarin/xui/commit/4bc14c656bbed4d3af2063194365a8ea41ac7574))
- xui-icon sizing ([08c04b9](https://github.com/Rikarin/xui/commit/08c04b9ec578bbf73753b3623b36f42d461e64c5))
- xui-image-upload disabled state ([125ab1c](https://github.com/Rikarin/xui/commit/125ab1c21b95ce956150c34a458c8d29186d112c))
- xui-image-upload value accessor ([8054568](https://github.com/Rikarin/xui/commit/8054568b02c2b004983aa9222d2fcbbc3e4ea76b))
- xui-radio-list fix initial selection ([ab38e61](https://github.com/Rikarin/xui/commit/ab38e613809eecde6c2b066c534f33b81ef41b31))
- xui-settings navigate on open ([f2b5509](https://github.com/Rikarin/xui/commit/f2b55096b1d9f612464ca6bbfed67d107a88d6bc))
- yarn.lock ([a6752e2](https://github.com/Rikarin/xui/commit/a6752e2c4d54d889bd6a63f003d6e49a4750d9cb))

### Features

- [#78](https://github.com/Rikarin/xui/issues/78) refactor snackbar component to use own independent implementation of MDC ([82a8363](https://github.com/Rikarin/xui/commit/82a8363c7164593d4a0baacf2d58ea2798f15b2e))
- 🎸 use css variables ([73f046c](https://github.com/Rikarin/xui/commit/73f046ca5c346fbe39297a9f93058b9aa4a96d4f))
- add --text-link-color ([16421ba](https://github.com/Rikarin/xui/commit/16421ba77996d9e1e4615386582354fc9075b5f4))
- add (afterClosed) event to xui-popover ([030c19f](https://github.com/Rikarin/xui/commit/030c19f94eaa7e3f6f19d4b0e1c5b3c5916bd1a0))
- add badge ([7e20409](https://github.com/Rikarin/xui/commit/7e20409cf5246855f38842ce79c7318d17e791ed))
- add basic typography ([b1282cf](https://github.com/Rikarin/xui/commit/b1282cf77bcee43c85ba068670877201240bbc2c))
- add bounce animation to the xui-settings ([d78af83](https://github.com/Rikarin/xui/commit/d78af838eda12666077fd74301944a8bee577c56))
- add color-variables generator and fix input-addon ([068c1a5](https://github.com/Rikarin/xui/commit/068c1a59ecf49e6e3a66dd4dfd27546fb598c4b0))
- add divider ([66258fa](https://github.com/Rikarin/xui/commit/66258faa00f104f3bc38d0a024a74aa66c1d06af))
- add functions to generate background-level colors ([dfbbd94](https://github.com/Rikarin/xui/commit/dfbbd94a8d49c9a5c36f022890b0c4340d48c37a))
- add image-upload ([7780123](https://github.com/Rikarin/xui/commit/77801234127a59554e086477ad6777a4cb7a21e8))
- add light theme ([480b33e](https://github.com/Rikarin/xui/commit/480b33e963cb0aec686f15232c8340548a81f1d5))
- add modifier-accent ([22871c8](https://github.com/Rikarin/xui/commit/22871c87bcf04375a25b70d446d46697894b0df9))
- add radio-list color and size ([e4f99cd](https://github.com/Rikarin/xui/commit/e4f99cd2812555bfb2450fe031be192edc58d399))
- add select ([b5e4095](https://github.com/Rikarin/xui/commit/b5e409503d0ff3555433830f5c8991bee4e2afc7))
- add shine to button ([0023fcf](https://github.com/Rikarin/xui/commit/0023fcf3ea5302d930aa98c75621611a18ef7ba1))
- add switch and checkbox ([6cde80b](https://github.com/Rikarin/xui/commit/6cde80b4f3f945ecc8dc59d4e5e47cb7ba4c7052))
- add table and app-usage ([dc867a6](https://github.com/Rikarin/xui/commit/dc867a6bec306d3759eee32d948e07ad1f7374e9))
- add tabs ([45e4de3](https://github.com/Rikarin/xui/commit/45e4de3194b199455cf82e5ad21f5219d10aaccc))
- add text-muted function ([48cedd5](https://github.com/Rikarin/xui/commit/48cedd5741b43938b454052dd27012b87fbb8836))
- add xui-icon ([04ee5a4](https://github.com/Rikarin/xui/commit/04ee5a4922d36120e0e67fa37cd605894c84b179))
- add xui-popover ([ab8c0d5](https://github.com/Rikarin/xui/commit/ab8c0d596258b64d76cccae142a617cccf0864d9))
- add xui-radio-list ([2bd9c4d](https://github.com/Rikarin/xui/commit/2bd9c4d138084cce57423070fc1316965a55ff97))
- add xui-settings ([fe1fe25](https://github.com/Rikarin/xui/commit/fe1fe2578106119a45bf4e6acd7cf25558863d4c))
- add xui-status ([3f28569](https://github.com/Rikarin/xui/commit/3f28569d0ca2df40dac31f7af96729db4ccde4cd))
- add xui-toggle ([6e56cd9](https://github.com/Rikarin/xui/commit/6e56cd95391a8411c84090a44fa739eea2295482))
- add xuiConfigure directive to allow group configuration of components ([bc16715](https://github.com/Rikarin/xui/commit/bc1671589d552fb2be67a13aba6135c71367df21))
- **angular:** update to angular 12 ([deb20d2](https://github.com/Rikarin/xui/commit/deb20d232b044159465a2432912399fe0553c187))
- **angular:** update to version 11 ([3320e4c](https://github.com/Rikarin/xui/commit/3320e4c34814ddc0859cf528b18aea1f8a37cab9))
- **banner:** add banner component ([9c0102c](https://github.com/Rikarin/xui/commit/9c0102c331c0fc88bb5d4bb9d30edc2592f3be9e))
- better css normalization ([af9faec](https://github.com/Rikarin/xui/commit/af9faeca179e07ea145b7e229643903704b73386))
- **button:** add async ([875e277](https://github.com/Rikarin/xui/commit/875e277a8e7f3009fd5c979482e6fc74d4bb1fbe))
- **button:** add async support ([56cf9fe](https://github.com/Rikarin/xui/commit/56cf9fe26dd1aa0eb65481ec59d37293347eafa5))
- **button:** add button ([377aa8a](https://github.com/Rikarin/xui/commit/377aa8a7eaafb48a8ec3da830d8cbdccdbb94e7d))
- **button:** add stroked button and button group ([cfa1b8b](https://github.com/Rikarin/xui/commit/cfa1b8b12740a35b51c7b21b9ed937a18edb39b7))
- **button:** show async click result correctly ([0fa7eb6](https://github.com/Rikarin/xui/commit/0fa7eb60905167721114526364c9bb95bdc77c13))
- **button:** styles ([c2eaf75](https://github.com/Rikarin/xui/commit/c2eaf757414baba6d1e2d676cc6dbddcf886744a))
- **card:** add card implementation ([b7653bd](https://github.com/Rikarin/xui/commit/b7653bd9330f9ec01ea96b7891747effc00cef5f))
- change package name from xui to @xui/core ([ba30afe](https://github.com/Rikarin/xui/commit/ba30afeb263d0c4d8b68681e4b2fca6ab318decc))
- circular progress bar ([eb81d9a](https://github.com/Rikarin/xui/commit/eb81d9a94b72e43efbc94f53a723d67c1729b58b))
- component now allows [(value)] binding ([a9df72c](https://github.com/Rikarin/xui/commit/a9df72cbda57cad082baa82e7a98a42a69c3701f))
- component refactoring ([b6d7f53](https://github.com/Rikarin/xui/commit/b6d7f538db79594c542c90ab1271b9b68ecfa0e1))
- **config:** let button be globaly configurable ([1962938](https://github.com/Rikarin/xui/commit/1962938d842ba3d63b7e025c421e2ffee2d486d1))
- context-menu ([5433767](https://github.com/Rikarin/xui/commit/54337673289769b08f90973b5d55c68ea901b67c))
- create elevation variables and elevate-var() ([9c23891](https://github.com/Rikarin/xui/commit/9c23891d799d01312903f28304214c6c154a28cb))
- create SCSS color variables for popover background ([363ef97](https://github.com/Rikarin/xui/commit/363ef978afba34996a95e3aac161d00f7bd3c03a))
- decagram ([1c68ef7](https://github.com/Rikarin/xui/commit/1c68ef76de810f824deae88c9f7a0592659337e1))
- drawer ([663c992](https://github.com/Rikarin/xui/commit/663c9924afced953e1f82538e3903e8aac3027e9))
- focus on elements and improve xui-settings ([bb9b9bc](https://github.com/Rikarin/xui/commit/bb9b9bc7621999bdef244548e96fd016e9b4bea4))
- graph-view ([e64321d](https://github.com/Rikarin/xui/commit/e64321d4ed248ecde27acc45663580be13f913f3))
- **husky:** update husky ([776bfd7](https://github.com/Rikarin/xui/commit/776bfd77932768daa5803cdb48feeff9c148ccb3))
- implement xuiConfigure for more components ([753add7](https://github.com/Rikarin/xui/commit/753add7f33deac22746e6e311c44a0f04365d7c2))
- include scss with project ([4b9ff55](https://github.com/Rikarin/xui/commit/4b9ff55a461db650a288392e31459fc3738d7441))
- input ([c5c0115](https://github.com/Rikarin/xui/commit/c5c0115d3f8951131a7d32d2a50ed6635ed30385))
- **layout:** add first implementation of layout ([4301526](https://github.com/Rikarin/xui/commit/4301526615b76c3c35b6a634cbf31064f815957a))
- **menu:** add menu ([fd61d23](https://github.com/Rikarin/xui/commit/fd61d23a83e03cea34297a09b51c681f2a3b26f3))
- **menu:** add menu stuff ([2118411](https://github.com/Rikarin/xui/commit/2118411cffa595554fd8cdd7495211b5c8f98588))
- **menu:** add open/close submenu functionality ([5bf347f](https://github.com/Rikarin/xui/commit/5bf347f142077deca60e7049697eac42a28081a8))
- migrate snackbar config ([ea300de](https://github.com/Rikarin/xui/commit/ea300de924a2b16e66d1a1d0756585141d2f9c38))
- migrate to OKLCH colors ([e603df7](https://github.com/Rikarin/xui/commit/e603df71916d3bbb17e2a3e9169af20d7c1a8124))
- move theme core to it's own package ([4be8cfb](https://github.com/Rikarin/xui/commit/4be8cfb0515964fef0bf2633d7d218f0311a8366))
- move theme core to it's own package ([1fb960d](https://github.com/Rikarin/xui/commit/1fb960d70a0a785cd43af09e5181e835ac387ff8))
- move towards standalone components ([9174a05](https://github.com/Rikarin/xui/commit/9174a051cbbffc08f11886fcecb23f4336256c9d))
- new coloring system ([dcc8d0d](https://github.com/Rikarin/xui/commit/dcc8d0d81ff606b3b9262978f954c2ba439d5986))
- optimize button styles ([9b1a3ea](https://github.com/Rikarin/xui/commit/9b1a3eacc1a172d0ce5ac5cb82e2ee9dfcdabcd5))
- optimize components styles ([9f4ab0f](https://github.com/Rikarin/xui/commit/9f4ab0fd5708aa5efa7e226de513ea3195e7d61d))
- refactor analytics to use signals ([8379693](https://github.com/Rikarin/xui/commit/83796934a4ba0a69bee645e9dc4058e1098eac0a))
- rename css color variables ([51b8dc6](https://github.com/Rikarin/xui/commit/51b8dc6cee27e02777aaa7be2c3055f33ebd63d9))
- replace \*ngFor with [@for](https://github.com/for) ([04d9e81](https://github.com/Rikarin/xui/commit/04d9e81cb3b57d621da07032e82fb7b2b19b1abe))
- rework xUI to shadCN style component library ([19cab0c](https://github.com/Rikarin/xui/commit/19cab0c339e46ecf5fff76879bb3afe56407a329))
- run nx migrate and comment out non-working code ([5be0dbc](https://github.com/Rikarin/xui/commit/5be0dbcf94d222a7d4fa171953629e523e411569))
- **scrollbar:** add custon scrollbar ([f138533](https://github.com/Rikarin/xui/commit/f138533b328706bc1e2d42c13fa648083aecfaf8))
- select and textarea ([550e479](https://github.com/Rikarin/xui/commit/550e479857fc3ccc8167110cee49398743f74274))
- set default page in setting through the open() method instead of @Input. Improve documentation ([63c3ae8](https://github.com/Rikarin/xui/commit/63c3ae820ae0e673f733bd082a7f3a8be54278ff))
- signal improvements ([c02011f](https://github.com/Rikarin/xui/commit/c02011f1bf0a1d17ef6464bdc04110995dc997d6))
- simplify html ([2bac66f](https://github.com/Rikarin/xui/commit/2bac66fc0d6f1a97813edab5ce78719e4336dc8e))
- slider ([130fd08](https://github.com/Rikarin/xui/commit/130fd08cfd73ff8d5f2ff794a585b16f24e8bf79))
- snackbar ([3b8c7bc](https://github.com/Rikarin/xui/commit/3b8c7bc881f7c3c9c6401f44b71aeb07042a0f7f))
- styles ([a96c285](https://github.com/Rikarin/xui/commit/a96c285b54e22c369953d236101e5265b7a1295b))
- **title:** title implementation ([8b75fc8](https://github.com/Rikarin/xui/commit/8b75fc82b79300adcd6940fdfec3808ebbb860e0))
- typography ([19bdbc1](https://github.com/Rikarin/xui/commit/19bdbc17fda1fd74eb904ee788c18b0c53e0ab34))
- typography ([418a92e](https://github.com/Rikarin/xui/commit/418a92e1b3f770e6d7a007037234168790233291))
- update ([2b63a6c](https://github.com/Rikarin/xui/commit/2b63a6cfbed899ea96bf12829626fd7fbbb72f9e))
- update to Angular 15 ([029892c](https://github.com/Rikarin/xui/commit/029892ce48a6c0dde480b014ca7417db6d99a499))
- update to Angular 16 ([7e9edb4](https://github.com/Rikarin/xui/commit/7e9edb40cc8fc54caf3125645cbaf3a80b5f2ddf))
- update to Angular 18 ([f0f4399](https://github.com/Rikarin/xui/commit/f0f4399e5c0444b41705129236106e3a00bebab5))
- update version requirements ([bdb699d](https://github.com/Rikarin/xui/commit/bdb699d0c477df103fdf7c173f1ce68b0f48a044))
- **update:** update ([d680af3](https://github.com/Rikarin/xui/commit/d680af31146a7494aeee3d54a5c9856c873959df))
- use new icons ([bd9ebfb](https://github.com/Rikarin/xui/commit/bd9ebfb243d998518d92cf4f41ef377b68e047cc))
- use ng-doc to generate documentation page ([e8993df](https://github.com/Rikarin/xui/commit/e8993df21b4bda24de47b6e7d413fa8e829800bf))
- xui-panelbar ([9fbbf1f](https://github.com/Rikarin/xui/commit/9fbbf1fff151fad89c412bb5830f7539d26fad2f))
- xui-progress ([56bba30](https://github.com/Rikarin/xui/commit/56bba305bbda0f67eaba428a50ef69b2572b5334))
- xui-radio and xui-radio-group ([1d33a9a](https://github.com/Rikarin/xui/commit/1d33a9ab72a0e298796f71afe002e7cc0a24dae5))
- xuiTooltip ([9bffd6f](https://github.com/Rikarin/xui/commit/9bffd6f3755520b60735fc864a2b427077f2ba4b))
