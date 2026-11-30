import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { accountApi, adminApi, opportunityApi } from '../services/api'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [savedIds, setSavedIds] = useState([])
  const [opportunities, setOpportunities] = useState([])
  const [opportunitiesLoading, setOpportunitiesLoading] = useState(true)
  const [toast, setToast] = useState(null)
  const [accountRole, setAccountRole] = useState(null)
  const [accountUser, setAccountUser] = useState(null)
  const [accountAuthReady, setAccountAuthReady] = useState(false)
  const [adminUser, setAdminUser] = useState(null)
  const [adminAuthReady, setAdminAuthReady] = useState(false)

  useEffect(() => {
    let active = true
    opportunityApi.list()
      .then((items) => { if (active) setOpportunities(items) })
      .catch((error) => { if (active) setToast({ type: 'neutral', message: `Could not load opportunities: ${error.message}` }) })
      .finally(() => { if (active) setOpportunitiesLoading(false) })
    return () => { active = false }
  }, [])

  useEffect(() => {
    let active = true
    accountApi.me()
      .then(({ account }) => {
        if (!active) return
        if (account) {
          setAccountUser(account)
          setAccountRole(account.role)
        }
      })
      .catch((error) => {
        if (active) setToast({ type: 'neutral', message: `Could not verify account session: ${error.message}` })
      })
      .finally(() => { if (active) setAccountAuthReady(true) })
    return () => { active = false }
  }, [])

  useEffect(() => {
    let active = true
    adminApi.me()
      .then(async ({ admin }) => {
        if (!active) return
        if (!admin) {
          return
        }
        setAdminUser(admin)
        setAccountRole('administrator')
        try {
          const items = await adminApi.listOpportunities()
          if (active) setOpportunities(items)
        } catch (error) {
          if (active) setToast({ type: 'neutral', message: `Could not load admin listings: ${error.message}` })
        }
      })
      .catch((error) => {
        if (!active) return
        setToast({ type: 'neutral', message: `Could not verify admin session: ${error.message}` })
      })
      .finally(() => { if (active) setAdminAuthReady(true) })
    return () => { active = false }
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 2600)
    return () => window.clearTimeout(timer)
  }, [toast])

  const toggleSaved = useCallback((id) => {
    if (!['student', 'user'].includes(accountRole)) return false
    const isSaved = savedIds.includes(id)
    const request = isSaved ? opportunityApi.unsave(id) : opportunityApi.save(id)
    request
      .then(() => {
        setSavedIds((current) => isSaved ? current.filter((item) => item !== id) : [...current, id])
        setToast({ type: isSaved ? 'neutral' : 'success', message: isSaved ? 'Opportunity removed' : 'Opportunity saved' })
      })
      .catch((error) => setToast({ type: 'neutral', message: error.message }))
    return true
  }, [accountRole, savedIds, setToast])

  const refreshAdminOpportunities = useCallback(async () => {
    const items = await adminApi.listOpportunities()
    setOpportunities(items)
    setOpportunitiesLoading(false)
    return items
  }, [])

  const addOpportunity = useCallback(async (opportunity) => {
    const { opportunity: created } = await adminApi.createOpportunity(opportunity)
    setOpportunities((current) => [created, ...current])
    return created
  }, [])

  const updateOpportunity = useCallback(async (id, updates) => {
    const current = opportunities.find((item) => item.id === id)
    if (!current) throw new Error('Opportunity not found.')
    const { opportunity: updated } = await adminApi.updateOpportunity(id, { ...current, ...updates })
    setOpportunities((current) => current.map((item) => item.id === id ? updated : item))
    return updated
  }, [opportunities])

  const removeOpportunity = useCallback(async (id) => {
    await adminApi.removeOpportunity(id)
    setOpportunities((current) => current.filter((item) => item.id !== id))
  }, [])

  const logoutAdmin = useCallback(async () => {
    await adminApi.logout()
    setAdminUser(null)
    setAccountRole(null)
  }, [])

  const logoutAccount = useCallback(async () => {
    await accountApi.logout()
    setAccountUser(null)
    setAccountRole(null)
  }, [])

  const value = useMemo(() => ({
    savedIds,
    toggleSaved,
    opportunities,
    opportunitiesLoading,
    addOpportunity,
    updateOpportunity,
    removeOpportunity,
    refreshAdminOpportunities,
    toast,
    setToast,
    accountRole,
    setAccountRole,
    accountUser,
    setAccountUser,
    accountAuthReady,
    adminUser,
    setAdminUser,
    adminAuthReady,
    logoutAdmin,
    logoutAccount,
  }), [savedIds, opportunities, opportunitiesLoading, toast, accountRole, accountUser, accountAuthReady, toggleSaved, addOpportunity, updateOpportunity, removeOpportunity, refreshAdminOpportunities, adminUser, adminAuthReady, logoutAdmin, logoutAccount])
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) throw new Error('useApp must be used inside AppProvider')
  return context
}
