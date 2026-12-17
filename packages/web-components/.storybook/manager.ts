import { addons, type State } from 'storybook/manager-api';
import CBPTheme from './theme';

addons.setConfig({
  theme: CBPTheme,
  layout: {
    showToolbar: true,
    showPanel: true,
    panelPosition: 'right',
    rightPanelWidth: 400,
    initialActive: 'canvas', // for mobile view (also try addons if the panel won't stay open)
  },
  selectedPanel: 'storybook/controls/panel', // default to controls panel instead of actions panel
  ui: {
    enableShortcuts: false, // disable keyboard shortcuts for storybook manager (e.g. "s" for search, "d" for docs, etc.)
  },
  sidebar: {
    showRoots: true,
    collapsedRoots: ['archetypes','test'],
  },
  toolbar: {
    zoom: { hidden: true },
    backgrounds: { hidden: true }, // doesn't seem to work for background buttons; does for zoom though
  },
  layoutCustomisations: {
    // Always hide the toolbar on docs pages, and always show on stories (ideally respect user preferences elsewhere, but it's auto-hiding for me).
    showToolbar(state: State, defaultValue: boolean) {
      if (state.viewMode === 'docs') {
        return false;
      }
      return true;
      //return defaultValue;
    },
    showPanel(state: State, defaultValue: boolean) {
      if (state.viewMode === 'docs') {
        return false;
      }
      return true;
    },
  }
});