import { describe, expect, it } from 'vitest'
import { cn } from './utils'

describe('cn', () => {
  it('keeps unrelated styling when a later class overrides padding', () => {
    expect(cn('flex p-2', 'p-4')).toBe('flex p-4')
  })

  it('filters inactive conditional classes', () => {
    expect(cn('block', { hidden: false, 'font-bold': true })).toBe('block font-bold')
  })
})
