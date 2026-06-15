import React, { memo, useCallback, useState } from 'react'
import { FlatList, Modal } from 'react-native'
import { useBranch } from 'src/contexts/branch-context'
import { useBranches } from 'src/api/hooks/queries/use-repo-branches'
import { Spinner } from 'src/components/spinner'
import { Heading } from 'src/components/typographies/typographies'
import { BranchDTO } from '@api'
import {
  SwitcherButton,
  BranchName,
  Chevron,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  BranchItem,
  BranchItemText,
  ActiveBranchItemText,
} from './styles'

interface BranchSwitcherProps {
  username: string
  repo: string
}

export const BranchSwitcher = memo<BranchSwitcherProps>(
  ({ username, repo }) => {
    const { branch, setBranch } = useBranch()
    const [isOpen, setIsOpen] = useState(false)
    const { data: branches, isLoading } = useBranches(username, repo)

    const handleSelect = useCallback(
      (branchName: string) => {
        setBranch(branchName)
        setIsOpen(false)
      },
      [setBranch]
    )

    const renderItem = useCallback(
      ({ item }: { item: BranchDTO }) => {
        const isActive = item.name === branch
        const TextComponent = isActive ? ActiveBranchItemText : BranchItemText

        return (
          <BranchItem
            onPress={() => handleSelect(item.name)}
            activeOpacity={0.7}
          >
            <TextComponent>{item.name}</TextComponent>
          </BranchItem>
        )
      },
      [branch, handleSelect]
    )

    return (
      <>
        <SwitcherButton onPress={() => setIsOpen(true)} activeOpacity={0.7}>
          <BranchName numberOfLines={1}>{branch}</BranchName>
          <Chevron>&#9662;</Chevron>
        </SwitcherButton>

        <Modal
          visible={isOpen}
          transparent
          animationType="slide"
          onRequestClose={() => setIsOpen(false)}
        >
          <ModalOverlay>
            <ModalContent>
              <ModalHeader>
                <Heading>Branches</Heading>
                <SwitcherButton
                  onPress={() => setIsOpen(false)}
                  activeOpacity={0.7}
                >
                  <Chevron>&#10005;</Chevron>
                </SwitcherButton>
              </ModalHeader>

              {isLoading ? (
                <Spinner />
              ) : (
                <FlatList
                  data={branches}
                  renderItem={renderItem}
                  keyExtractor={item => item.name}
                  bounces={false}
                  showsVerticalScrollIndicator={false}
                />
              )}
            </ModalContent>
          </ModalOverlay>
        </Modal>
      </>
    )
  }
)
