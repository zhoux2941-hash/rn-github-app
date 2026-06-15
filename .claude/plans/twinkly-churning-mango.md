# Followers & Following Lists — Implementation Plan

## Context

The app currently shows `following` and `repos` counts on the profile header as static numbers, with no `followers` count at all. Tapping them does nothing. The user wants fully functional followers/following list screens with navigation, data fetching, empty states, and UserCard-based navigation — while preserving the existing top-level no-internet switch in `navigation.tsx`.

---

## Files to Create

### 1. `src/screens/user-list/user-list.tsx` — New list screen
- Reads `username` and `listType` ('followers' | 'following') from route params
- Uses `useHeader` with translated title ("Followers" / "Following")
- Calls `useFollowers(username)` or `useFollowing(username)` based on `listType`
- Renders a `FlatList` (from `react-native-gesture-handler`) of `<UserCard />` items, reusing the existing component
- Shows `<Spinner />` while loading
- Shows **empty state** (translated text) when list is empty and query succeeded
- Follows the same pattern as `UsersContainer` and `DiscoverScreen`

### 2. `src/screens/user-list/styles.ts` — Styled FlatList + empty state styles
- Reuse the styled `FlatList` pattern from `src/containers/users-container/styles.ts`
- Add an `EmptyContainer` + `EmptyText` for the empty state

### 3. `src/screens/user-list/index.ts` — Barrel export

### 4. `src/api/hooks/queries/use-followers.ts` — Query hook
- `useQuery(['followers', username], () => getFollowers(username), { select: selectors.users })`
- Returns `{ data, isSuccess }`

### 5. `src/api/hooks/queries/use-following.ts` — Query hook
- `useQuery(['following', username], () => getFollowing(username), { select: selectors.users })`
- Returns `{ data, isSuccess }`

---

## Files to Modify

### 6. `src/@types/api/index.d.ts`
- Add `followers: number` to `UserDTO`
- Add `UserListType = 'followers' | 'following'` type

### 7. `src/api/core/api-mappers.ts`
- Add `followers: user?.followers` to `userMapper`
- The existing `usersMapper` already produces `IUserFromList[]` — GitHub's `/followers` and `/following` endpoints return the same user shape, so `usersMapper` is reused directly

### 8. `src/api/core/api-service.ts`
- Add `getFollowers(username, per_page)` → `GET /users/{username}/followers`
- Add `getFollowing(username, per_page)` → `GET /users/{username}/following`
- Both call `usersMapper` on the response

### 9. `src/providers/navigation/constants.ts`
- Add `userList = 'app.userList'` to `SCREENS` enum

### 10. `src/providers/navigation/stacks/app-stack.tsx`
- Import `UserListScreen`
- Add `<Screen name={SCREENS.userList} component={UserListScreen} />`

### 11. `src/components/profile-header/profile-header.tsx`
- Add `followers` to destructured user props
- Add a third `<Counter>` for **Followers** (before the existing Following counter)
- Wrap each Followers/Following `<Counter>` in `TouchableOpacity` with `onPress` → `navigate(SCREENS.userList, { username, listType })`
- The `repos` counter stays non-tappable (it's not part of this feature)
- Counter receives `username` from the user prop already available

### 12. `src/components/profile-header/styles.ts`
- Change `Counter` from `styled.View` to `styled.TouchableOpacity` (only for the tappable ones)
- Actually, simpler: keep `Counter` as `styled.View` and use inline `TouchableOpacity` wrapping in the component

### 13. `src/providers/languages/translations/messages/english.json`
- Add: `"followers": "Followers"`, `"followersEmpty": "No followers yet"`, `"followingEmpty": "Not following anyone yet"`

### 14. `src/providers/languages/translations/messages/spanish.json`
- Add: `"followers": "Seguidores"`, `"followersEmpty": "Aún no tiene seguidores"`, `"followingEmpty": "Aún no sigue a nadie"`

---

## No-Internet Behavior — Preserved

The `navigation.tsx` top-level switch (`isConnected ? <RootNavigator /> : <NoInternetScreen />`) is **not touched**. The new `userList` screen lives inside `AppNavigator` → `RootNavigator`, so when the network drops, the entire tree (including the new screen) is replaced by `NoInternetScreen`. No changes needed.

---

## Navigation Flow

```
UserScreen → tap "Followers" counter → UserListScreen (listType='followers')
UserScreen → tap "Following" counter → UserListScreen (listType='following')
UserListScreen → tap any UserCard → UserScreen (for that user)
```

---

## Verification

1. Run the app with `expo start`
2. Navigate to any user profile → verify 3 counters show (Followers, Following, Repos)
3. Tap Followers → see list screen with UserCards; tap a card → navigates to that user's profile
4. Tap Following → same behavior
5. Test with a user that has 0 followers → see empty state text
6. Toggle airplane mode → entire nav tree switches to NoInternetScreen (existing behavior, unchanged)
7. Restore connectivity → nav tree reappears, back navigation works normally
