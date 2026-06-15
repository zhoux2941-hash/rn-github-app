import styled, { css } from 'styled-components/native'

export const Container = styled.View`
  ${({ theme: { gaps } }) => css`
    padding: ${gaps.normal} ${gaps.normal};
  `}
`

export const CommitsContent = styled.View`
  ${({ theme: { gaps } }) => css`
    padding: ${gaps.large} 0;
  `}
`

export const Section = styled.View`
  margin-top: ${({ theme: { gaps } }) => gaps.large};
`

export const ReadmeContent = styled.View`
  ${({ theme: { gaps } }) => css`
    padding: ${gaps.normal} 0;
  `}
`

export const Empty = styled.Text`
  ${({ theme: { fonts, colors, gaps } }) => css`
    font-family: ${fonts.family.regular};
    font-size: ${fonts.sizes.text};
    color: ${colors.gray};
    padding: ${gaps.normal} 0;
  `}
`
