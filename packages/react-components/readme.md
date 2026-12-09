# CBP Design System - React Components

## Introduction

The React Components act as wrappers for each Stencil component. These React functional component wrappers contain JSX bindings for custom events and properties, fixing compatibility issues with native web components in React 18. React 19 and above can use the native web components without this package.

## Installation

Both the React and web component CBP Design System packages should be included in your React application's `package.json`, containing the same version number. E.g.,

```JSON
"dependencies": {
  "react": "^19.2.0",
  "react-dom": "^19.2.0",
  "@cbpds/web-components": "0.9.0-beta-6",
  "@cbpds/react-components": "0.9.0-beta-6"
}
```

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
