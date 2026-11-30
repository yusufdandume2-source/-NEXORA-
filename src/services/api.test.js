import assert from 'node:assert/strict'
import test from 'node:test'
import { accountApi, adminApi, opportunityApi } from './api.js'

test('demo API serves the bundled public opportunities', async () => {
  const opportunities = await opportunityApi.list()

  assert.ok(opportunities.length > 0)
  assert.ok(opportunities.some((item) => item.status === 'Published'))
  assert.ok(opportunities.every((item) => Array.isArray(item.skills)))
})

test('demo account sessions are cleared by logout', async () => {
  const { account } = await accountApi.registerGeneral({
    name: 'Demo Visitor',
    email: 'visitor@example.test',
  })

  assert.equal(account.role, 'user')
  assert.equal((await accountApi.me()).account.email, 'visitor@example.test')

  await accountApi.logout()
  assert.equal((await accountApi.me()).account, null)
})

test('demo administrators can create and remove in-memory opportunities', async () => {
  await adminApi.login({ name: 'Demo Admin', email: 'admin@example.test' })
  const { opportunity } = await adminApi.createOpportunity({
    title: 'Temporary demo role',
    organisation: 'Demo Organisation',
    category: 'Internship',
    skills: ['React'],
  })

  assert.ok((await opportunityApi.list()).some((item) => item.id === opportunity.id))

  await adminApi.removeOpportunity(opportunity.id)
  assert.ok(!(await opportunityApi.list()).some((item) => item.id === opportunity.id))
})
