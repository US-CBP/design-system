import { Config } from '@stencil/core';
import { sass } from '@stencil/sass';
import { reactOutputTarget } from '@stencil/react-output-target';
import { version as pkgVersion } from './package.json';
import { version as StencilVersion} from '@stencil/core/compiler';


export const config: Config = {
  namespace: 'cbp-web-components',
  //globalStyle: 'src/global/styles/index.scss',
  validatePrimaryPackageOutputTarget: true,
  outputTargets: [
    reactOutputTarget({
      //componentCorePackage: '@cbpds/web-components',
      //proxiesFile: '../react-components/components/stencil-generated/index.ts',
      // Optional configurations
      // module: true,
      // includeImportCustomElements: true,
      outDir: '../react-components/components/stencil-generated/'
    }),
    {
      type: 'dist', // The dist type is to generate the component(s) as a reusable library that can be self-lazy loading
      esmLoaderPath: 'loader',
      isPrimaryPackageOutputTarget: true,
      copy: [
        { 
          src: '../assets', 
          dest: 'dist/assets',
          keepDirStructure: true
        }
       ],
    },
    {
      type: 'dist-custom-elements',
      minify: true,
      externalRuntime: false,
      copy: [
        { 
          src: '../assets', 
          dest: 'dist/assets',
          keepDirStructure: true
        }
      ],
    },
    {
      type: 'docs-readme',
      footer: '  ',
    },
    { 
      type: 'docs-vscode',
      file: 'dist/vscode/cbpds-vscode-data.json',
    },
    {
      type: 'www',
      copy: [
        { 
          src: '../assets', 
          dest: './assets',
          keepDirStructure: true
        }
      ],
      serviceWorker: null, // disable service workers
    },
  ],
  preamble: 'CPB Design System web components - built with Stencil',
  extras: {
    enableImportInjection: true, // allows Vite to include the lazy-loaded component entry files in the static Storybook build.
    //experimentalSlotFixes: true, // don't use - contains all 4 of the following
    //slotChildNodesFix: true, // IE11 and Edge without Shadow DOM support is not needed
    //scopedSlotTextContentFix: true, // we don't use scoped components
    appendChildSlotFix: true, // handles slotting elements after the component has been rendered
    //cloneNodeFix: true // fixes cloning a component that uses the slot polyfill
  },
  plugins: [
    sass({
      injectGlobalPaths: [
        "src/global/styles/index.scss",
      ]
    })
  ],
  testing: {
    browserHeadless: true,
  },
  env: {
    version: pkgVersion,
    stencil: StencilVersion
  }
};
