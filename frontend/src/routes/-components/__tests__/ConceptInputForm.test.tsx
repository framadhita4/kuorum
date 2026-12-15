import userEvent from '@testing-library/user-event'
import { screen, waitFor } from '@testing-library/react'

import { renderWithTheme } from '#/test/testUtils'
import { ConceptInputForm } from '../ConceptInputForm'

jest.mock('#/-components/ui', () => {
  const actual = jest.requireActual('#/-components/ui')
  return {
    ...actual,
    ModelSelector: () => <div data-testid="mock-model-selector" />,
  }
})

describe('ConceptInputForm', () => {
  it('submits the default concept value', async () => {
    const user = userEvent.setup()
    const onSubmit = jest.fn()

    renderWithTheme(<ConceptInputForm onSubmit={onSubmit} isLoading={false} />)

    await user.click(screen.getByRole('button', { name: 'Decompose' }))

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith(
        { prompt: 'Self-Attention in Vision Transformers' },
        expect.anything(),
      )
    })
  })

  it('shows Zod validation error when prompt is shorter than 3 characters', async () => {
    const user = userEvent.setup()
    const onSubmit = jest.fn()

    renderWithTheme(<ConceptInputForm onSubmit={onSubmit} isLoading={false} />)

    const input = screen.getByPlaceholderText(
      'Enter research concept (e.g. Graph Neural Networks)...',
    )
    await user.clear(input)
    await user.type(input, 'AI')
    await user.click(screen.getByRole('button', { name: 'Decompose' }))

    expect(
      await screen.findByText(
        'Research prompt must be at least 3 characters long',
      ),
    ).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('submits immediately when clicking an example tag', async () => {
    const user = userEvent.setup()
    const onSubmit = jest.fn()

    renderWithTheme(<ConceptInputForm onSubmit={onSubmit} isLoading={false} />)

    await user.click(screen.getByRole('button', { name: 'Diffusion Models' }))

    expect(onSubmit).toHaveBeenCalledWith({ prompt: 'Diffusion Models' })
  })

  it('disables the submit button when isLoading is true', () => {
    renderWithTheme(<ConceptInputForm onSubmit={jest.fn()} isLoading />)

    expect(screen.getByRole('button', { name: 'Decompose' })).toBeDisabled()
  })
})
