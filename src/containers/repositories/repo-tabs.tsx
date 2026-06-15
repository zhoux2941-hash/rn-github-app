import React, { memo } from 'react'
import { useTheme } from 'src/hooks/use-theme'
import { useLanguage } from 'src/providers/languages'
import { BookSVG, StartSVG } from 'src/components/svg'
import { ISVGProps } from 'src/components/svg/props'
import { Tabs, Tab, TabLabel, TabIndicator } from './styles'

export type RepoTab = 'own' | 'starred'

type TabConfig = {
  key: RepoTab
  label: string
  Icon: React.ComponentType<ISVGProps>
}

/**
 * Repositories Tabs
 * @description Segmented control that switches between a user's own
 * repositories and the ones they starred. It only owns the selection UI;
 * the parent keeps the active tab state so each list stays decoupled.
 *
 * @author Efraa
 */
export const RepoTabs: React.FC<{
  active: RepoTab
  onChange: (tab: RepoTab) => void
}> = memo(({ active, onChange }) => {
  const { translate } = useLanguage()
  const { colors } = useTheme()

  const tabs: ReadonlyArray<TabConfig> = [
    { key: 'own', label: translate('ownRepos'), Icon: BookSVG },
    { key: 'starred', label: translate('starred'), Icon: StartSVG },
  ]

  return (
    <Tabs>
      {tabs.map(({ key, label, Icon }) => {
        const isActive = key === active
        const iconColor = isActive ? colors.secondary : colors.gray

        return (
          <Tab key={key} activeOpacity={0.7} onPress={() => onChange(key)}>
            <Icon width="16px" color={iconColor} />
            <TabLabel active={isActive}>{label}</TabLabel>
            {isActive && <TabIndicator />}
          </Tab>
        )
      })}
    </Tabs>
  )
})
