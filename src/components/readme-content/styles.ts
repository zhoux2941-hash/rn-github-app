import styled, { css } from 'styled-components/native'

export const ReadmeContainer = styled.View`
  ${({ theme: { gaps } }) => css`
    padding: ${gaps.large} 0;
  `}
`

export const ReadmeText = styled.Text`
  ${({ theme: { fonts, colors, gaps } }) => css`
    font-family: ${fonts.family.regular};
    font-size: ${fonts.sizes.text};
    color: ${colors.defaultTextColor};
    line-height: ${gaps.extraLarge};
  `}
`
