import React, { createContext, useContext, useState } from 'react'

interface BranchContextValue {
  branch: string
  setBranch: (branch: string) => void
}

const BranchContext = createContext<BranchContextValue>({
  branch: '',
  setBranch: () => {},
})

interface BranchProviderProps {
  defaultBranch: string
  children: React.ReactNode
}

export const BranchProvider: React.FC<BranchProviderProps> = ({
  defaultBranch,
  children,
}) => {
  const [branch, setBranch] = useState(defaultBranch)

  return (
    <BranchContext.Provider value={{ branch, setBranch }}>
      {children}
    </BranchContext.Provider>
  )
}

export const useBranch = () => useContext(BranchContext)
