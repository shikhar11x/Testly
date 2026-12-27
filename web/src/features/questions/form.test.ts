import { expect, it } from 'vitest'

import { toDraft, toPayload } from './form'

it('drops empty options', () => {
  const draft = toDraft()
  draft.options = [{ text: 'yes', is_correct: true }, { text: ' ', is_correct: false }]
  expect(toPayload(draft).options).toHaveLength(1)
})

it('splits accepted answers by line', () => {
  const draft = { ...toDraft(), type: 'FILL_BLANK' as const, accepted: '404\n\n not found ' }
  expect(toPayload(draft).answer_key.accepted).toEqual(['404', 'not found'])
})