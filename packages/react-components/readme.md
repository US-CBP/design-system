# CBP Design System - React Components

## Introduction

The React Components act as wrappers for each Stencil component. These React functional component wrappers contain JSX bindings for custom events and properties, fixing compatibility issues with native web components in React 18. React 19 and above can use the native web components without this package.

## Installation

Both the React and web component CBP Design System packages should be included in your React application's `package.json`, containing the same version number, along with the Stencil react output target package, which contains the Lit runtime for the React wrappers. E.g.,

```JSON
"dependencies": {
  "react": "^19.2.0",
  "react-dom": "^19.2.0",
  "@stencil/react-output-target": "^1.8.2",
  "@cbpds/web-components": "0.9.0-beta-7",
  "@cbpds/react-components": "0.9.0-beta-7"
}
```

Note: The "@stencil/react-output-target" package is required as of v0.9.0-beta-7 with the major version upgrade of this package. In v0.9.0-beta-5 and prior, this package was not required in your consuming React application.

## Usage

To use the React components in your application, usually you'll import and call `defineCustomElements()` in `main.tsx`, and then import individual components used in each React template. The example below combines the two for simplicity:

```javascript
import { CbpApp, CbpButton, defineCustomElements } from '@cbpds/react-components';
defineCustomElements();

function App() {
  return (
    <>
      <CbpApp>
        <CbpButton>Hello</CbpButton>
      </CbpApp>
    </>
  )
}

export default App
```
