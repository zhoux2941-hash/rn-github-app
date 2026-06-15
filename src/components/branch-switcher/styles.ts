import styled, { css } from 'styled-components/native'

export const SwitcherButton = styled.TouchableOpacity`
  ${({ theme: { gaps, colors } }) => css`
    flex-direction: row;
    align-items: center;
    background-color: ${colors.grayLight};
    border-radius: ${gaps.small};
    padding: ${gaps.small} ${gaps.normal};
    align-self: flex-start;
    margin-top: ${gaps.normal};
    margin-bottom: ${gaps.normal};
  `}
`

export const BranchName = styled.Text`
  ${({ theme: { fonts, colors, gaps } }) => css`
    font-family: ${fonts.family.medium};
    font-size: ${fonts.sizes.subtitle};
    color: ${colors.secondary};
    margin-right: ${gaps.small};
  `}
`

export const Chevron = styled.Text`
  ${({ theme: { fonts, colors } }) => css`
    font-size: ${fonts.sizes.small};
    color: ${colors.gray};
  `}
`

export const ModalOverlay = styled.View`
  flex: 1;
  background-color: rgba(0, 0, 0, 0.4);
  justify-content: flex-end;
`

export const ModalContent = styled.View`
  ${({ theme: { gaps, colors } }) => css`
    background-color: ${colors.white};
    border-top-left-radius: ${gaps.large};
    border-top-right-radius: ${gaps.large};
    padding: ${gaps.large};
    max-height: 50%;
  `}
`

export const ModalHeader = styled.View`
  ${({ theme: { gaps, colors } }) => css`
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    margin-bottom: ${gaps.normal};
    padding-bottom: ${gaps.normal};
    border-bottom-width: 1px;
    border-bottom-color: ${colors.grayLight};
  `}
`

export const BranchItem = styled.TouchableOpacity`
  ${({ theme: { gaps, colors } }) => css`
    padding: ${gaps.normal};
    border-radius: ${gaps.small};
    margin-bottom: ${gaps.small};
  `}
`

export const BranchItemText = styled.Text`
  ${({ theme: { fonts, colors } }) => css`
    font-family: ${fonts.family.regular};
    font-size: ${fonts.sizes.subtitle};
    color: ${colors.defaultTextColor};
  `}
`

export const ActiveBranchItemText = styled(BranchItemText)`
  ${({ theme: { colors, fonts } }) => css`
    color: ${colors.secondary};
    font-family: ${fonts.family.bold};
  `}
`
