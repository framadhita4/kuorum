import userEvent from '@testing-library/user-event'
import { screen } from '@testing-library/react'

import { renderWithTheme } from '#/test/testUtils'
import { ChatMessageAngleCheckpoint } from '../ChatMessageAngleCheckpoint'

describe('ChatMessageAngleCheckpoint', () => {
  const mockAngles = [
    {
      id: 'angle-1',
      title: 'Attention Mechanisms',
      description: 'Focus on self-attention complexity and scaling.',
    },
    {
      id: 'angle-2',
      title: 'Vision Inductive Bias',
      description: 'Compare patch embeddings with convolutional priors.',
    },
  ]

  it('renders checkpoint heading and all angle cards', () => {
    renderWithTheme(<ChatMessageAngleCheckpoint angles={mockAngles} />)

    expect(
      screen.getByText('Checkpoint: Select Research Angle'),
    ).toBeInTheDocument()
    expect(screen.getByText('Attention Mechanisms')).toBeInTheDocument()
    expect(
      screen.getByText('Focus on self-attention complexity and scaling.'),
    ).toBeInTheDocument()
    expect(screen.getByText('Vision Inductive Bias')).toBeInTheDocument()
    expect(
      screen.getAllByRole('button', { name: 'Select This Angle' }),
    ).toHaveLength(2)
  })

  it('invokes onSelectAngle with the clicked angle id', async () => {
    const user = userEvent.setup()
    const onSelectAngle = jest.fn()

    renderWithTheme(
      <ChatMessageAngleCheckpoint
        angles={mockAngles}
        onSelectAngle={onSelectAngle}
      />,
    )

    const buttons = screen.getAllByRole('button', { name: 'Select This Angle' })
    await user.click(buttons[1])

    expect(onSelectAngle).toHaveBeenCalledTimes(1)
    expect(onSelectAngle).toHaveBeenCalledWith('angle-2')
  })
})
