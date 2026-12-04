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
    enableImportInjection: true,
    experimentalSlotFixes: true,
    experimentalScopedSlotChanges: true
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
