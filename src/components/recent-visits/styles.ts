import styled, { css } from 'styled-components/native'

export const SectionWrapper = styled.View`
  ${({ theme: { gaps } }) => css`
    margin-bottom: ${gaps.large};
  `}
`

export const SectionHeader = styled.View`
  ${({ theme: { gaps } }) => css`
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    margin-bottom: ${gaps.normal};
  `}
`

export const SectionTitle = styled.Text`
  ${({ theme: { fonts, colors } }) => css`
    font-family: ${fonts.family.bold};
    font-size: ${fonts.sizes.head};
    color: ${colors.defaultTextColor};
  `}
`

export const ClearButton = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
`

export const ClearText = styled.Text`
  ${({ theme: { fonts, colors, gaps } }) => css`
    font-family: ${fonts.family.medium};
    font-size: ${fonts.sizes.text};
    color: ${colors.secondary};
    margin-right: ${gaps.small};
  `}
`

export const ChipList = styled.ScrollView``

export const Chip = styled.TouchableOpacity`
  ${({ theme: { colors, gaps } }) => css`
    flex-direction: row;
    align-items: center;
    background-color: ${colors.grayLight};
    border-radius: 100px;
    padding: ${gaps.small} ${gaps.normal};
    margin-right: ${gaps.small};
  `}
`

export const ChipAvatar = styled.Image`
  ${({ theme: { utils } }) => css`
    width: ${utils.size(24)};
    height: ${utils.size(24)};
    border-radius: ${utils.size(100)};
    margin-right: ${utils.size(6)};
  `}
`

export const ChipIconWrapper = styled.View`
  ${({ theme: { utils } }) => css`
    margin-right: ${utils.size(6)};
  `}
`

export const ChipText = styled.Text`
  ${({ theme: { fonts, colors } }) => css`
    font-family: ${fonts.family.medium};
    font-size: ${fonts.sizes.text};
    color: ${colors.defaultTextColor};
    max-width: 100px;
  `}
`
