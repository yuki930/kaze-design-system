import * as a11yAddonAnnotations from "@storybook/addon-a11y/preview";
import { setProjectAnnotations } from "@storybook/nextjs";
import type { Preview } from "@storybook/nextjs";
import * as projectAnnotations from "./preview";

/**
 * axe violations that already existed when the Storybook tests were added to CI,
 * as story id -> axe rule ids. Only these rules are skipped, and only on these
 * stories: any other violation, or the same rule on another story, fails CI.
 *
 * This list may only shrink. When you fix one, delete its entry. Do not add new
 * entries to get CI green; fix the story or the component instead.
 * The Storybook UI's a11y panel is unaffected and still shows every violation.
 */
export const knownA11yViolations: Record<string, readonly string[]> = {
  "components-alert--negative": ["color-contrast"],
  "components-alert--info": ["color-contrast"],
  "components-avatar--with-fallback": ["color-contrast"],
  "components-avatar--all-sizes": ["color-contrast"],
  "components-chartlegend--toggleable": ["color-contrast"],
  "components-checkbox--default": ["label"],
  "components-checkbox--checked": ["label"],
  "components-filterpill--with-color": ["color-contrast"],
  "components-filterpill--all-states": ["color-contrast"],
  "components-heatmap--matrix": ["scrollable-region-focusable"],
  "components-numberfield--default": ["label"],
  "components-phonefield--default": ["label"],
  "components-phonefield--mobile": ["label"],
  "components-phonefield--invalid": ["label"],
  "components-segmentedcontrol--default": ["color-contrast"],
  "components-segmentedcontrol--small": ["color-contrast"],
  "components-segmentedcontrol--with-disabled": ["color-contrast"],
  "components-segmentedcontrol--controlled": ["color-contrast"],
  "components-select--default": ["select-name"],
  "components-slider--default": ["label"],
  "components-switch--default": ["label"],
  "components-tabs--pills": ["aria-valid-attr-value", "color-contrast"],
};

type A11yParameter = { config?: { rules?: { id: string; enabled: boolean }[] } };

const skipKnownA11yViolations: Preview = {
  beforeEach: ({ id, parameters }) => {
    const known = knownA11yViolations[id];
    if (!known) return;
    const a11y: A11yParameter = parameters.a11y ?? {};
    parameters.a11y = {
      ...a11y,
      config: {
        ...a11y.config,
        rules: [
          ...(a11y.config?.rules ?? []),
          ...known.map((rule) => ({ id: rule, enabled: false })),
        ],
      },
    };
  },
};

// This is an important step to apply the right configuration when testing your stories.
// More info at: https://storybook.js.org/docs/api/portable-stories/portable-stories-vitest#setprojectannotations
setProjectAnnotations([a11yAddonAnnotations, projectAnnotations, skipKnownA11yViolations]);
