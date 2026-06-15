import styled, { css } from 'styled-components/native'
import { TouchableOpacity } from 'react-native-gesture-handler'

export const Container = styled.View`
  ${({ theme: { gaps } }) => css`
    padding: ${gaps.extraLarge} ${gaps.normal};
  `}
`

export const Section = styled.View`
  ${({ theme: { gaps } }) => css`
    margin-top: ${gaps.large};
  `}
`

export const SectionTitle = styled.Text`
  ${({ theme: { fonts, colors, gaps } }) => css`
    font-family: ${fonts.family.medium};
    font-size: ${fonts.sizes.subtitle};
    color: ${colors.defaultTextColor};
    margin-bottom: ${gaps.normal};
  `}
`

export const Options = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
`

export const Option = styled(TouchableOpacity)<any>`
  ${({ theme: { gaps, colors, utils }, selected }) => css`
    background-color: ${selected ? colors.secondary : colors.grayLight};
    padding: ${utils.size(8)} ${gaps.normal};
    border-radius: 100px;
    margin-right: ${gaps.small};
    margin-bottom: ${gaps.small};
  `}
`

export const OptionText = styled.Text<{ selected?: boolean }>`
  ${({ theme: { fonts, colors }, selected }) => css`
    font-family: ${fonts.family.medium};
    font-size: ${fonts.sizes.text};
    color: ${selected ? colors.white : colors.defaultTextColor};
  `}
`

export const SwitchRow = styled.View`
  ${({ theme: { gaps } }) => css`
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    margin-top: ${gaps.large};
  `}
`

export const SwitchLabel = styled.Text`
  ${({ theme: { fonts, colors } }) => css`
    font-family: ${fonts.family.medium};
    font-size: ${fonts.sizes.subtitle};
    color: ${colors.defaultTextColor};
  `}
`

export const ApplyButton = styled(TouchableOpacity)<any>`
  ${({ theme: { gaps, colors } }) => css`
    background-color: ${colors.secondary};
    padding: ${gaps.normal};
    border-radius: ${gaps.normal};
    align-items: center;
    margin-top: ${gaps.extraLarge};
  `}
`

export const ApplyText = styled.Text`
  ${({ theme: { fonts, colors } }) => css`
    font-family: ${fonts.family.bold};
    font-size: ${fonts.sizes.subtitle};
    color: ${colors.white};
  `}
`
