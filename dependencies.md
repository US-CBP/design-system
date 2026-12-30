# Dependencies

The follow major dependencies are used in this repo and devops pipeline:

## StencilJS

StencilJS is the library used to build the web components. This library should be upgraded periodically to obtain the latest bugfixes and other improvements.

## React Output Target

The React Output Target creates React wrapper components (via npm run build-all ), which are published as a separate npm package from our mono-repo. [https://github.com/stenciljs/output-targets]

## Code Libraries

* Floating UI - [https://github.com/floating-ui/floating-ui/]
* Focus Trap - [https://github.com/focus-trap/focus-trap]
  * Tabbable - [https://github.com/focus-trap/tabbable/]

## Web Component Helpers

* WC Toolkit JSX Types generates JSX typings as part of our distributable package that allow React applications to recognize the CBP design system web components and APIs: [https://github.com/wc-toolkit/jsx-types]
* Custom Elements Manifest Analyzer: Even though Storybook now comes with this functionality baked in, the JSX Types generation is currently requires this package separately: [https://github.com/open-wc/custom-elements-manifest]

## Storybook

Storybook is a rapidly moving target, releasing roughly twice a year. Upgrading is easier since deprecating our Vanilla package, but care should be taken that the Storybook plugins being used work with the latest releases before upgrading.

### Storybook Addons

The Storybook team opened an issue to track plugin upgrades for Storybook 11 support here: [https://github.com/storybookjs/storybook/issues/36283]

* Tag Badges: Allows adding status badges to the left navigation in Storybook, such as "beta" or "new". [https://github.com/Sidnioulz/storybook-addon-tag-badges]
* HTML Add-on: Shows compiled HTML (that updates with control values) in a tab in Storybook. [https://github.com/whitespace-se/storybook-addon-html]
  * Prettier is a peer-dependency of the HTML Add-on: [https://github.com/prettier/prettier]

### Related Packages

Fluent UI Storybook llms Extractor is used to read live Storybook documentation and convert it to llms.txt files: [https://github.com/microsoft/fluentui/tree/master/tools/storybook-llms-extractor)]

## Vite

Vite is a bundler (replacing webpack and using esbuild under the hood) being used by both Stencil and Storybook.

## Lerna

Lerna manages the mono-repo, working with npm workspaces and allowing multiple packages under a single repository to share dependencies.

## GitHub Actions

* Checkout - [https://github.com/actions/checkout/]
* Setup-Node - [https://github.com/actions/setup-node]
* Storybook to Github Pages - [https://github.com/bitovi/github-actions-storybook-to-github-pages/]

## Node.js

The nodejs ecosystem continues to move forward and we need to update and re-test periodically. When upgrading node.js version, be sure to update them in the GitHub actions as well for releases and deployments.
