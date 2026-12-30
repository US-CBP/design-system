/** @type {import("stylelint").Config} */
export default {
  extends: ["stylelint-config-standard-scss"],
  "referenceFiles": [{
    "files": [
      "packages/web-components/src/global/styles/index.scss",
      "packages/web-components/src/components/cbp-app/core.scss",
      "packages/web-components/src/components/cbp-app/cbp-design-tokens.scss",
      "packages/web-components/src/components/**/*.scss"
    ],
    "customSyntax": "postcss-scss"
  }],
  "rules": {
    // ignore most whitespace rules
    "no-irregular-whitespace": null,
    "comment-whitespace-inside": null,
    "at-rule-empty-line-before": null, // keep?
    "comment-empty-line-before": null,
    "custom-property-empty-line-before": null,
    "declaration-empty-line-before": null,
    "rule-empty-line-before": null, // keep?
    "scss/double-slash-comment-empty-line-before": null,
    "scss/double-slash-comment-whitespace-inside": null,

    // ignore these rules that ask for Title Case - any uppercase is bad in CSS
    "selector-class-pattern": null,
    "selector-id-pattern": null,

    // more ignored rules
    "selector-attribute-quotes": null,
    "no-descending-specificity": null,
    "declaration-block-no-redundant-longhand-properties": null,
    "selector-not-notation": null,
    "scss/double-slash-comment-inline": null,
    "color-function-notation": null,
    "alpha-value-notation": null,

    // validate these things
    "no-unknown-animations": true,
    "no-unknown-custom-properties": true,
    "no-unknown-custom-media": true,
    "scss/at-rule-no-unknown": true,
  }
};
