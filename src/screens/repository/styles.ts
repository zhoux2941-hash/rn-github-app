import styled, { css } from 'styled-components/native'

export const Container = styled.ScrollView`
  ${({ theme: { gaps } }) => css`
    padding: ${gaps.normal} ${gaps.normal};
    flex: 1;
  `}
`

export const Section = styled.View`
  ${({ theme: { gaps } }) => css`
    padding: ${gaps.normal} 0;
  `}
`

export const Divider = styled.View`
  ${({ theme: { colors } }) => css`
    height: 1px;
    background-color: ${colors.grayLight};
    margin-vertical: ${({ theme: { gaps } }) => gaps.normal};
  `}
`

