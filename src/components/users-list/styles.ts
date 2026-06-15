import styled, { css } from 'styled-components/native'
import { FlatList } from 'react-native-gesture-handler'

export const Container = styled(FlatList)`
  ${({ theme: { colors, gaps } }) => css`
    background-color: ${colors.white};
    padding: 0 ${gaps.normal};
  `}
`

export const Empty = styled.View`
  ${({ theme: { gaps } }) => css`
    padding: ${gaps.extraLarge} ${gaps.normal};
    align-items: center;
  `}
`

export const EmptyText = styled.Text`
  ${({ theme: { colors, fonts } }) => css`
    font-family: ${fonts.family.regular};
    font-size: ${fonts.sizes.text};
    color: ${colors.gray};
    text-align: center;
  `}
`
