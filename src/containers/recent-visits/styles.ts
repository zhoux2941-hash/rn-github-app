import styled, { css } from 'styled-components/native'

export const Container = styled.View`
  ${({ theme: { gaps } }) => css`
    margin-top: ${gaps.normal};
    margin-bottom: ${gaps.small};
  `}
`

export const Header = styled.View`
  ${({ theme: { gaps } }) => css`
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    margin-bottom: ${gaps.normal};
  `}
`

export const Title = styled.Text`
  ${({ theme: { colors, fonts } }) => css`
    color: ${colors.defaultTextColor};
    font-family: ${fonts.family.medium};
    font-size: ${fonts.sizes.head};
  `}
`

export const ClearButton = styled.TouchableOpacity`
  ${({ theme: { gaps } }) => css`
    padding: ${gaps.small};
  `}
`

export const Chip = styled.TouchableOpacity`
  ${({ theme: { colors, gaps, utils } }) => css`
    width: ${utils.size(120)};
    align-items: center;
    padding: ${gaps.normal};
    margin-right: ${gaps.small};
    background-color: ${colors.grayLight};
    border-radius: ${gaps.normal};
  `}
`

export const Avatar = styled.Image`
  ${({ theme: { colors, gaps, utils } }) => css`
    width: ${utils.size(48)};
    height: ${utils.size(48)};
    border-radius: ${utils.size(100)};
    margin-bottom: ${gaps.small};
    background-color: ${colors.white};
    border-color: ${colors.white};
    border-width: ${utils.size(2)};
  `}
`

export const IconWrap = styled.View`
  ${({ theme: { colors, gaps, utils } }) => css`
    width: ${utils.size(48)};
    height: ${utils.size(48)};
    border-radius: ${utils.size(100)};
    margin-bottom: ${gaps.small};
    align-items: center;
    justify-content: center;
    background-color: ${colors.white};
  `}
`

export const ChipName = styled.Text`
  ${({ theme: { colors, fonts, utils } }) => css`
    color: ${colors.defaultTextColor};
    font-family: ${fonts.family.medium};
    font-size: ${fonts.sizes.subtitle};
    margin-bottom: ${utils.size(4)};
    text-align: center;
  `}
`

export const ChipSub = styled.Text`
  ${({ theme: { colors, fonts } }) => css`
    color: ${colors.secondary};
    font-family: ${fonts.family.medium};
    font-size: ${fonts.sizes.text};
    text-align: center;
  `}
`
