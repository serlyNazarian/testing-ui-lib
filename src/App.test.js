import { fireEvent, render, screen, within } from '@testing-library/react';
import * as library from 'my-ui-lib-ubicross';
import App from './App';

const utilityExports = new Set([
  'UtilArray',
  'UtilGeneral',
  'UtilNotify',
  'UtilObject',
  'createServerErrorParser',
  'parseServerError',
]);

beforeEach(() => {
  window.matchMedia = jest.fn((media) => ({
    media,
    matches: false,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  }));

  window.MessageChannel = class {
    port1 = {};

    port2 = {
      postMessage: (data) => setTimeout(() => this.port1.onmessage?.({ data }), 0),
    };
  };

  window.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

test('includes every published component and isolates published render errors', () => {
  const { container } = render(<App />, { onCaughtError: jest.fn() });
  const example = (name) => within(document.getElementById(`component-${name}`));

  expect(screen.getByText('Component preview')).toBeInTheDocument();
  const demos = [...container.querySelectorAll('.catalog_example h3')].map(
    (heading) => heading.textContent,
  );
  expect(demos.sort()).toEqual(
    Object.keys(library).filter((name) => !utilityExports.has(name)).sort(),
  );

  const failures = Object.fromEntries(
    [...container.querySelectorAll('.catalog_error')].map((error) => [
      error.closest('.catalog_example').id,
      error.querySelector('code').textContent,
    ]),
  );
  expect(failures).toEqual({
    'component-InputPasswordFormItem': 'prefix is not defined',
    'component-MyTextSecondary': 'color is not defined',
    'component-NumberWithBg': 'color is not defined',
    'component-NumberWithBgAndTitle': 'numbColor is not defined',
  });

  const buttonDemo = example('MyButton');
  expect(buttonDemo.getByRole('button', { name: 'Disabled' })).toBeDisabled();
  fireEvent.click(buttonDemo.getByRole('button', { name: 'Primary' }));
  expect(buttonDemo.getByText('Primary clicks: 1')).toBeInTheDocument();
  expect(example('MyAlert').getByText('Changes saved')).toBeInTheDocument();

  const inputDemo = example('InputText');
  fireEvent.change(inputDemo.getByRole('textbox', { name: 'Example text' }), {
    target: { value: 'Sample' },
  });
  expect(inputDemo.getByText('Value: Sample')).toBeInTheDocument();

  fireEvent.click(example('MyModal').getByRole('button', { name: 'Open modal' }));
  const dialog = screen.getByText('Modal content').closest('[role="dialog"]');
  expect(dialog).toBeInTheDocument();
  fireEvent.click(within(dialog).getByRole('button', { name: 'Close' }));

  const palette = screen.getByLabelText('Primary color');
  const darkMode = screen.getByLabelText('Dark mode');
  fireEvent.change(palette, { target: { value: 'teal' } });
  fireEvent.click(darkMode);
  expect(palette).toHaveValue('teal');
  expect(darkMode).toBeChecked();
  expect(container.querySelectorAll('.catalog_error')).toHaveLength(4);
});
