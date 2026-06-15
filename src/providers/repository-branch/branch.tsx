import React, { createContext, useContext, useMemo, useState } from 'react'

export type TBranchContext = {
  branch: string
  setBranch: React.Dispatch<React.SetStateAction<string>>
}

export const BranchContext = createContext<TBranchContext>({
  branch: '',
  setBranch: () => {},
})

/**
 * Branch Provider
 * @description Screen-scoped provider that holds the currently selected
 * branch of a repository. The branch switcher and the commits/readme
 * sections read it through `useBranch()` so the branch never has to be
 * passed down as a chain of props.
 */
export const BranchProvider: React.FC<{ initialBranch: string }> = ({
  initialBranch,
  children,
}) => {
  const [branch, setBranch] = useState(initialBranch)

  const value = useMemo(() => ({ branch, setBranch }), [branch])

  return (
    <BranchContext.Provider value={value}>{children}</BranchContext.Provider>
  )
}

export const useBranch = () => useContext(BranchContext)
