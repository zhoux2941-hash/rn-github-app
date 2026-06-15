import styled, { css } from 'styled-components/native'
import { TouchableOpacity } from 'react-native-gesture-handler'

export const Container = styled.View`
  ${({ theme: { gaps } }) => css`
    padding: ${gaps.normal} ${gaps.normal};
  `}
`

export const ReposContainer = styled.View`
  ${({ theme: { gaps } }) => css`
    padding: ${gaps.normal} 0;
    min-height: 50%;
  `}
`

export const Filters = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  ${({ theme: { gaps } }) => css`
    margin-bottom: ${gaps.normal};
  `}
`

export const Chip = styled(TouchableOpacity)<any>`
  ${({ $active, theme: { colors, gaps, utils } }) => css`
    background-color: ${$active ? colors.primary : colors.grayLight};
    padding: ${utils.size(4)} ${gaps.normal};
    border-radius: 100px;
    margin-right: ${gaps.small};
    margin-bottom: ${gaps.small};
  `}
`

export const ChipText = styled.Text<any>`
  ${({ $active, theme: { colors, fonts } }) => css`
    font-family: ${fonts.family.medium};
    font-size: ${fonts.sizes.small};
    color: ${$active ? colors.white : colors.defaultTextColor};
  `}
`
