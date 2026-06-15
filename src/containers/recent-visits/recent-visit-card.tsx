import React, { memo } from 'react'
import { BookSVG } from 'src/components/svg'
import { useLanguage } from 'src/providers/languages'
import {
  RecentVisit,
  RecentVisitKind,
  useVisit,
} from 'src/providers/recent-visits'
import { Chip, Avatar, IconWrap, ChipName, ChipSub } from './styles'

/**
 * Recent Visit Card
 * @description Unified compact chip rendering both kinds of recent entity.
 * Pressing a chip re-records the visit (bumping it to the top) and navigates
 * through the same path as opening the entity anywhere else.
 * @author Efraa
 */
export const RecentVisitCard: React.FC<{ visit: RecentVisit }> = memo(
  ({ visit }) => {
    const { translate } = useLanguage()
    const { openUser, openRepository } = useVisit()

    if (visit.kind === RecentVisitKind.user) {
      const { username, picture, url } = visit.payload

      return (
        <Chip onPress={() => openUser({ username, picture, url })}>
          <Avatar source={{ uri: picture }} />
          <ChipName numberOfLines={1}>@{username}</ChipName>
          <ChipSub numberOfLines={1}>{translate('github')}</ChipSub>
        </Chip>
      )
    }

    const { repo, username } = visit.payload

    return (
      <Chip onPress={() => openRepository(repo, username)}>
        <IconWrap>
          <BookSVG width="16px" height="20px" />
        </IconWrap>
        <ChipName numberOfLines={1}>{repo.name}</ChipName>
        <ChipSub numberOfLines={1}>@{username}</ChipSub>
      </Chip>
    )
  }
)
