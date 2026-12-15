import { exploreFormSchema } from '../exploreForm.schema'

describe('exploreFormSchema', () => {
  it('accepts a valid research prompt', () => {
    const result = exploreFormSchema.safeParse({
      prompt: 'Graph Neural Networks',
    })
    expect(result.success).toBe(true)
  })

  it('rejects a prompt shorter than 3 characters', () => {
    const result = exploreFormSchema.safeParse({ prompt: 'ab' })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].message).toBe(
        'Research prompt must be at least 3 characters long',
      )
    }
  })

  it('rejects a prompt exceeding 500 characters', () => {
    const result = exploreFormSchema.safeParse({
      prompt: 'a'.repeat(501),
    })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].message).toBe(
        'Research prompt must not exceed 500 characters',
      )
    }
  })
})
