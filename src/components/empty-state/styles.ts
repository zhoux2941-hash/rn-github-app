import styled, { css } from 'styled-components/native'

export const EmptyContainer = styled.View`
  ${({ theme: { gaps } }) => css`
    flex: 1;
    align-items: center;
    justify-content: center;
    padding: ${gaps.extraBig} ${gaps.large};
  `}
`
