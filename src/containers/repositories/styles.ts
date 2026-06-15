import styled, { css } from 'styled-components/native'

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

export const TabBar = styled.View`
  ${({ theme: { gaps } }) => css`
    flex-direction: row;
    margin-top: ${gaps.normal};
    border-bottom-width: 1px;
    border-bottom-color: #E1E8ED;
  `}
`

export const Tab = styled.TouchableOpacity<{ isActive: boolean }>`
  ${({ theme: { gaps }, isActive }) => css`
    flex: 1;
    padding-vertical: ${gaps.normal};
    align-items: center;
    border-bottom-width: 2px;
    border-bottom-color: ${isActive ? '#6647F4' : 'transparent'};
  `}
`

export const TabLabel = styled.Text<{ isActive: boolean }>`
  ${({ theme: { fonts, colors }, isActive }) => css`
    font-family: ${isActive ? fonts.family.bold : fonts.family.regular};
    font-size: ${fonts.sizes.subtitle};
    color: ${isActive ? colors.secondary : colors.gray};
  `}
`
