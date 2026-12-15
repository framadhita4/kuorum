import userEvent from '@testing-library/user-event'
import { screen } from '@testing-library/react'

import { renderWithTheme } from '#/test/testUtils'
import { Button, IconButton } from '../index'

describe('Button', () => {
  it('renders children and handles click events', async () => {
    const user = userEvent.setup()
    const onClick = jest.fn()

    renderWithTheme(<Button onClick={onClick}>Run Pipeline</Button>)

    const button = screen.getByRole('button', { name: 'Run Pipeline' })
    expect(button).toBeEnabled()

    await user.click(button)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('disables interaction when disabled is true', async () => {
    const user = userEvent.setup()
    const onClick = jest.fn()

    renderWithTheme(
      <Button disabled onClick={onClick}>
        Disabled
      </Button>,
    )

    const button = screen.getByRole('button', { name: 'Disabled' })
    expect(button).toBeDisabled()

    await user.click(button)
    expect(onClick).not.toHaveBeenCalled()
  })

  it('disables button and hides icons when isLoading is true', () => {
    renderWithTheme(
      <Button
        isLoading
        startIcon={<span data-testid="start-icon">S</span>}
        endIcon={<span data-testid="end-icon">E</span>}
      >
        Loading
      </Button>,
    )

    expect(screen.getByRole('button', { name: 'Loading' })).toBeDisabled()
    expect(screen.queryByTestId('start-icon')).not.toBeInTheDocument()
    expect(screen.queryByTestId('end-icon')).not.toBeInTheDocument()
  })

  it('renders startIcon and endIcon when not loading', () => {
    renderWithTheme(
      <Button
        startIcon={<span data-testid="start-icon">S</span>}
        endIcon={<span data-testid="end-icon">E</span>}
      >
        Explore
      </Button>,
    )

    expect(screen.getByTestId('start-icon')).toBeInTheDocument()
    expect(screen.getByTestId('end-icon')).toBeInTheDocument()
  })
})

describe('IconButton', () => {
  it('renders accessible icon button and fires onClick', async () => {
    const user = userEvent.setup()
    const onClick = jest.fn()

    renderWithTheme(
      <IconButton aria-label="Close panel" onClick={onClick}>
        <span>X</span>
      </IconButton>,
    )

    const button = screen.getByRole('button', { name: 'Close panel' })
    await user.click(button)
    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
