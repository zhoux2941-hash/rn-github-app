import React, { memo } from 'react'
import { ActivityIndicator } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'
import { BranchDTO } from '@api'
import { useBranches } from 'src/api/hooks/queries/use-repo-branches'
import { useBranch } from 'src/providers/repository-branch'
import { Row, Chip, ChipText, Loading } from './styles'

/**
 * Branch Switcher
 * @description Horizontal, scrollable row of branch chips for a repository.
 * The active branch is highlighted; tapping a chip updates the shared branch
 * state (via `useBranch`) which re-keys the commits and readme queries.
 */
export const BranchSwitcher: React.FC<{
  username: string
  repo: string
}> = memo(({ username, repo }) => {
  const { data: branches, isLoading } = useBranches(username, repo)
  const { branch, setBranch } = useBranch()

  if (isLoading)
    return (
      <Loading>
        <ActivityIndicator size="small" />
      </Loading>
    )

  if (!branches?.length) return null

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      bounces={false}
    >
      <Row>
        {branches.map((item: BranchDTO) => {
          const active = item.name === branch
          return (
            <Chip
              key={item.name}
              $active={active}
              onPress={() => setBranch(item.name)}
            >
              <ChipText $active={active}>{item.name}</ChipText>
            </Chip>
          )
        })}
      </Row>
    </ScrollView>
  )
})
