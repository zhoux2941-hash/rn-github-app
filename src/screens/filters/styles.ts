import { TouchableOpacity } from 'react-native-gesture-handler'
import styled, { css } from 'styled-components/native'

export const Container = styled.View`
  ${({ theme: { gaps } }) => css`
    padding: ${gaps.extraLarge} ${gaps.normal};
  `}
`

export const Section = styled.View`
  ${({ theme: { gaps } }) => css`
    margin-bottom: ${gaps.extraLarge};
  `}
`

export const OptionRow = styled.View`
  ${({ theme: { gaps } }) => css`
    flex-direction: row;
    flex-wrap: wrap;
    margin-top: ${gaps.normal};
  `}
`

export const OptionButton = styled(TouchableOpacity)<{ active: boolean }>`
  ${({ theme: { gaps, colors }, active }) => css`
    padding: ${gaps.small} ${gaps.large};
    border-radius: 20px;
    border-width: 1px;
    border-color: ${active ? colors.secondary : colors.gray};
    background-color: ${active ? colors.secondary : 'transparent'};
    margin-right: ${gaps.small};
    margin-bottom: ${gaps.small};
  `}
`

export const OptionButtonText = styled.Text<{ active: boolean }>`
  ${({ theme: { colors, fonts }, active }) => css`
    font-family: ${fonts.family.medium};
    font-size: ${fonts.sizes.subtitle};
    color: ${active ? colors.white : colors.primary};
  `}
`

export const ToggleRow = styled.View`
  ${({ theme: { gaps } }) => css`
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    margin-top: ${gaps.normal};
  `}
`

export const Toggle = styled(TouchableOpacity)<{ active: boolean }>`
  ${({ theme: { colors }, active }) => css`
    width: 48px;
    height: 28px;
    border-radius: 14px;
    background-color: ${active ? colors.secondary : colors.grayLight};
    justify-content: center;
    padding: 2px;
  `}
`

export const ToggleKnob = styled.View<{ active: boolean }>`
  ${({ active }) => css`
    width: 24px;
    height: 24px;
    border-radius: 12px;
    background-color: white;
    align-self: ${active ? 'flex-end' : 'flex-start'};
  `}
`

export const ApplyButton = styled(TouchableOpacity)`
  ${({ theme: { colors, gaps } }) => css`
    background-color: ${colors.secondary};
    padding: ${gaps.large};
    border-radius: 12px;
    align-items: center;
    margin-top: ${gaps.extraBig};
  `}
`

export const ApplyButtonText = styled.Text`
  ${({ theme: { colors, fonts } }) => css`
    color: ${colors.white};
    font-family: ${fonts.family.bold};
    font-size: ${fonts.sizes.head};
  `}
`
