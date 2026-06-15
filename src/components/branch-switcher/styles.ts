import styled, { css } from 'styled-components/native'
import { TouchableOpacity } from 'react-native-gesture-handler'

export const Row = styled.View`
  ${({ theme: { gaps } }) => css`
    flex-direction: row;
    align-items: center;
    padding: ${gaps.small} 0;
  `}
`

export const Loading = styled.View`
  ${({ theme: { gaps } }) => css`
    padding: ${gaps.normal} 0;
    align-items: flex-start;
  `}
`

export const Chip = styled(TouchableOpacity)<any>`
  ${({ theme: { gaps, colors, utils }, $active }) => css`
    background-color: ${$active ? colors.secondary : colors.grayLight};
    padding: ${utils.size(6)} ${gaps.normal};
    border-radius: 100px;
    margin-right: ${gaps.small};
  `}
`

export const ChipText = styled.Text<{ $active?: boolean }>`
  ${({ theme: { fonts, colors }, $active }) => css`
    font-family: ${fonts.family.medium};
    font-size: ${fonts.sizes.text};
    color: ${$active ? colors.white : colors.gray};
  `}
`
