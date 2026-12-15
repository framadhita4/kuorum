import userEvent from '@testing-library/user-event'
import { screen } from '@testing-library/react'

import { renderWithTheme } from '#/test/testUtils'
import { Pill } from '../index'

describe('Pill', () => {
  it('renders label and icon when provided', () => {
    renderWithTheme(
      <Pill
        variant="purple"
        label="Deep Research"
        icon={<span data-testid="pill-icon">*</span>}
      />,
    )

    expect(screen.getByText('Deep Research')).toBeInTheDocument()
    expect(screen.getByTestId('pill-icon')).toBeInTheDocument()
  })

  it('renders children when label is omitted', () => {
    renderWithTheme(<Pill variant="teal">Peer Reviewed</Pill>)

    expect(screen.getByText('Peer Reviewed')).toBeInTheDocument()
  })

  it('calls onClick when clickable and enabled', async () => {
    const user = userEvent.setup()
    const onClick = jest.fn()

    renderWithTheme(
      <Pill label="Select Angle" isClickable onClick={onClick} />,
    )

    await user.click(screen.getByRole('button', { name: 'Select Angle' }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('does not call onClick when disabled', async () => {
    const user = userEvent.setup()
    const onClick = jest.fn()

    renderWithTheme(
      <Pill label="Locked" disabled onClick={onClick} />,
    )

    const pillButton = screen.getByRole('button', { name: 'Locked' })
    expect(pillButton).toBeDisabled()

    await user.click(pillButton)
    expect(onClick).not.toHaveBeenCalled()
  })
})
