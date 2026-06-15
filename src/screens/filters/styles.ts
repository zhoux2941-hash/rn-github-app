import styled, { css } from 'styled-components/native'
import { TouchableOpacity } from 'react-native-gesture-handler'

export const Container = styled.View`
  ${({ theme: { gaps } }) => css`
    padding: ${gaps.normal};
  `}
`

export const Section = styled.View`
  ${({ theme: { gaps } }) => css`
    margin-bottom: ${gaps.large};
  `}
`

export const ChipsRow = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  margin-top: ${({ theme: { gaps } }) => gaps.small};
`

export const Chip = styled(TouchableOpacity as any)<{ isActive: boolean }>`
  ${({ theme: { colors, gaps, utils }, isActive }) => css`
    padding: ${utils.size(6)} ${gaps.normal};
    border-radius: 100px;
    margin-right: ${gaps.small};
    margin-bottom: ${gaps.small};
    background-color: ${isActive ? colors.secondary : colors.grayLight};
    border-width: 1px;
    border-color: ${isActive ? colors.secondary : colors.gray};
  `}
`

export const ChipText = styled.Text<{ isActive: boolean }>`
  ${({ theme: { fonts, colors }, isActive }) => css`
    font-family: ${fonts.family.medium};
    font-size: ${fonts.sizes.text};
    color: ${isActive ? colors.white : colors.defaultTextColor};
  `}
`

export const ApplyButton = styled(TouchableOpacity as any)`
  ${({ theme: { colors, gaps } }) => css`
    padding: ${gaps.normal};
    border-radius: ${gaps.normal};
    align-items: center;
    margin-top: ${gaps.large};
    background-color: ${colors.secondary};
  `}
`

export const ApplyButtonText = styled.Text`
  ${({ theme: { fonts, colors } }) => css`
    font-family: ${fonts.family.bold};
    font-size: ${fonts.sizes.subtitle};
    color: ${colors.white};
  `}
`
