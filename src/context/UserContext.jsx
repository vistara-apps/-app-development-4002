import React, { createContext, useContext, useState, useEffect } from 'react'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    id: 'demo-user',
    subscriptionTier: 'guest', // guest, basic, pro
    queriesUsed: 0,
    queryLimit: 3, // guest limit
    isLoggedIn: false
  })

  const [queryHistory, setQueryHistory] = useState([])

  const upgradeSubscription = (tier) => {
    const limits = {
      basic: 50,
      pro: -1 // unlimited
    }
    
    setUser(prev => ({
      ...prev,
      subscriptionTier: tier,
      queryLimit: limits[tier],
      queriesUsed: 0
    }))
  }

  const addQuery = (query) => {
    setQueryHistory(prev => [query, ...prev.slice(0, 9)]) // Keep last 10
    setUser(prev => ({
      ...prev,
      queriesUsed: prev.queriesUsed + 1
    }))
  }

  const canMakeQuery = () => {
    if (user.subscriptionTier === 'pro') return true
    return user.queriesUsed < user.queryLimit
  }

  const getRemainingQueries = () => {
    if (user.subscriptionTier === 'pro') return 'Unlimited'
    return Math.max(0, user.queryLimit - user.queriesUsed)
  }

  const value = {
    user,
    queryHistory,
    upgradeSubscription,
    addQuery,
    canMakeQuery,
    getRemainingQueries
  }

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  )
}