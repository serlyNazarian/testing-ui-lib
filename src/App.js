import { useState } from 'react';
import { createInstance } from 'i18next';
import { ConfigProvider, theme } from 'antd';
import { I18nextProvider } from 'react-i18next';
import { MemoryRouter } from 'react-router-dom';
import ComponentCatalog from './ComponentCatalog';
import { NotificationProvider, uiTheme } from 'my-ui-lib-ubicross';
import {
  Bell,
  CircleCheck,
  Plus,
  Search,
  Settings,
} from 'my-ui-lib-ubicross/icons';
import './App.css';

const palettes = {
  default: undefined,
  violet: '#7c3aed',
  teal: '#087f75',
};

const translations = createInstance();
translations.init({
  lng: 'en',
  initImmediate: false,
  resources: {
    en: {
      translation: {
        WORD_APPLY: 'Apply',
        WORD_ARE_YOU_SURE: 'Are you sure?',
        WORD_ARE_YOU_SURE_YOU_WANT_TO_DELETE: 'Delete this sample?',
        WORD_AUTHENTICATION_CODE: 'Verification code',
        WORD_CANCEL: 'Cancel',
        WORD_DELETE: 'Delete',
        WORD_ERROR_PLEASE_SELECT: 'Please select',
        WORD_IS_REQUIRED: 'is required',
        WORD_MORE_FILTERS: 'More filters',
        WORD_NO: 'No',
        WORD_NOT_VALID_EMAIL: 'must be a valid email address',
        WORD_OK: 'OK',
        WORD_OR_WITH_EMAIL: 'or use email',
        WORD_PASSWORD_REQUIREMENTS:
          'Use at least eight characters, including a number and a symbol.',
        WORD_PLEASE_CONFIRM_YOUR_PASSWORD: 'Please confirm your password',
        WORD_PLEASE_ENTER: 'Please enter',
        WORD_PLEASE_INPUT_YOUR: 'Please enter your',
        WORD_PLEASE_INPUT_YOUR_PASSWORD: 'Please enter your password',
        WORD_PLEASE_INPUT_YOUR_USERNAME: 'Please enter your username',
        WORD_THEME_DARK: 'Dark',
        WORD_THEME_LIGHT: 'Light',
        WORD_THEME_SYSTEM: 'System',
        WORD_THE_TWOPASSWORDS_THAT_YOU_ENTERED_DO_NOT_MATCH:
          'Passwords do not match',
        WORD_VALUE_FOR: 'Value for',
        WORD_YES: 'Yes',
      },
    },
  },
});

function ComponentPreview({
  palette,
  onPaletteChange,
  dark,
  onDarkChange,
  useLibraryTheme,
  onLibraryThemeChange,
}) {
  const { token } = theme.useToken();

  return (
    <main
      className="preview"
      style={{
        backgroundColor: token.colorBgLayout,
        color: token.colorText,
        colorScheme: dark ? 'dark' : 'light',
        '--preview-surface': token.colorBgContainer,
        '--preview-border': token.colorBorderSecondary,
        '--preview-muted': token.colorTextSecondary,
        '--preview-radius': `${token.borderRadiusLG}px`,
        '--preview-accent': token.colorPrimary,
        '--preview-error': token.colorErrorText,
      }}
    >
      <div className="preview_content">
        <div className="preview_icons" role="group" aria-label="Lucide icons">
          <Plus size={24} role="img" aria-label="Add" />
          <Search size={24} role="img" aria-label="Search" />
          <CircleCheck size={24} role="img" aria-label="Success" />
          <Bell size={24} role="img" aria-label="Notifications" />
          <Settings size={24} role="img" aria-label="Settings" />
        </div>
        <header className="preview_header">
          <div>
            <h1>Component preview</h1>
            <p>
              Test the components exported by my-ui-lib-ubicross in different
              themes.
            </p>
          </div>
          <div className="preview_controls">
            <label className="preview_palette">
              Primary color
              <select
                value={palette}
                onChange={(event) => onPaletteChange(event.target.value)}
              >
                <option value="default">Ant Design default</option>
                <option value="violet">Violet</option>
                <option value="teal">Teal</option>
              </select>
            </label>
            <label className="preview_mode">
              <input
                type="checkbox"
                checked={dark}
                onChange={(event) => onDarkChange(event.target.checked)}
              />
              Dark mode
            </label>
            <label className="preview_mode">
              <input
                type="checkbox"
                checked={useLibraryTheme}
                onChange={(event) => onLibraryThemeChange(event.target.checked)}
              />
              Library theme
            </label>
          </div>
        </header>

        <p className="preview_feedback">
          Corner radius {token.borderRadius}px · Control height{' '}
          {token.controlHeight}px
        </p>
        <ComponentCatalog />
      </div>
    </main>
  );
}

function App() {
  const [palette, setPalette] = useState('default');
  const [dark, setDark] = useState(false);
  const [useLibraryTheme, setUseLibraryTheme] = useState(true);
  const preset = useLibraryTheme ? uiTheme : {};

  return (
    <ConfigProvider
      theme={{
        ...preset,
        algorithm: dark ? theme.darkAlgorithm : theme.defaultAlgorithm,
        token: {
          ...preset.token,
          ...(palette === 'default' ? {} : { colorPrimary: palettes[palette] }),
        },
      }}
    >
      <I18nextProvider i18n={translations}>
        <MemoryRouter
          future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
        >
          <NotificationProvider>
            <ComponentPreview
              palette={palette}
              onPaletteChange={setPalette}
              dark={dark}
              onDarkChange={setDark}
              useLibraryTheme={useLibraryTheme}
              onLibraryThemeChange={setUseLibraryTheme}
            />
          </NotificationProvider>
        </MemoryRouter>
      </I18nextProvider>
    </ConfigProvider>
  );
}

export default App;
