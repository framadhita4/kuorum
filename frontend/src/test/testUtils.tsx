import type { ReactElement } from 'react'

import { ThemeProvider } from '@emotion/react'
import type { RenderOptions } from '@testing-library/react'
import { render } from '@testing-library/react'

import { theme } from '#/-components/ui/theme'

export const renderWithTheme = (
  ui: ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>,
) => {
  return render(ui, {
    wrapper: ({ children }) => (
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    ),
    ...options,
  })
}
