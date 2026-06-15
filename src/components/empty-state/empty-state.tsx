import React, { memo } from 'react'
import { Text } from 'src/components/typographies/typographies'
import { EmptyContainer } from './styles'

interface EmptyStateProps {
  message: string
}

export const EmptyState = memo<EmptyStateProps>(({ message }) => (
  <EmptyContainer>
    <Text>{message}</Text>
  </EmptyContainer>
))
