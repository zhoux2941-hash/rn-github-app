import React, { memo } from 'react'
import { RepoFilter } from 'src/data/repo-filter'
import { useNavigation } from 'src/hooks/use-navigation'
import { SCREENS } from 'src/providers/navigation/constants'
import { FilterSVG } from '../svg'
import { StyledFilter } from './styles'

export const FilterButton = memo(
  ({ currentFilter }: { currentFilter?: RepoFilter }) => {
    const { navigate } = useNavigation()

    return (
      <StyledFilter
        onPress={() => navigate(SCREENS.filters, { filter: currentFilter })}
      >
        <FilterSVG />
      </StyledFilter>
    )
  }
)
