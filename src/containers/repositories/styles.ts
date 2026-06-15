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

export const Tabs = styled.View`
  ${({ theme: { gaps, colors } }) => css`
    flex-direction: row;
    margin-top: ${gaps.normal};
    border-bottom-width: 1px;
    border-bottom-color: ${colors.grayLight};
  `}
`

export const Tab = styled(TouchableOpacity)`
  ${({ theme: { gaps } }) => css`
    flex-direction: row;
    align-items: center;
    padding: ${gaps.normal} ${gaps.small};
    margin-right: ${gaps.large};
  `}
`

export const TabLabel = styled.Text<{ active: boolean }>`
  ${({ theme: { fonts, colors, gaps }, active }) => css`
    font-family: ${active ? fonts.family.bold : fonts.family.medium};
    font-size: ${fonts.sizes.subtitle};
    color: ${active ? colors.secondary : colors.gray};
    margin-left: ${gaps.small};
  `}
`

export const TabIndicator = styled.View`
  ${({ theme: { colors } }) => css`
    position: absolute;
    left: 0;
    right: 0;
    bottom: -1px;
    height: 2px;
    background-color: ${colors.secondary};
  `}
`
