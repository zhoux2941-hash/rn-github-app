# Branch Switcher for Repository Page

## Context
The repository page currently only shows commits from the default branch and has no README display. The user wants a branch switcher where switching branches causes both commits and README to refresh independently, with branch in the query key, independent empty states per query, and no prop-drilling of branch state.

## Approach: BranchContext scoped to RepositoryScreen

Use a lightweight React Context inside the RepositoryScreen to hold `branch` state. Both `useCommits` and `useReadme` hooks consume this context directly — no prop chains.

## Files to Create

### 1. `src/contexts/branch-context.tsx`
- `BranchContext` + `BranchProvider` with `{ branch: string, setBranch: (b: string) => void }`
- `useBranch()` hook for consumers
- Default value = `repo.branch` (the default_branch from route params)

### 2. `src/components/branch-switcher/branch-switcher.tsx` + `styles.ts`
- Fetches branches via `useBranches(username, repo)` hook
- Renders a dropdown/picker (React Native `Modal` + `FlatList` of branch names, or a simple `Picker` from `@react-native-picker/picker` if available — fallback to a custom Modal list to avoid new deps)
- Displays current branch name + chevron icon
- On select: calls `setBranch()` from BranchContext, closes modal

### 3. `src/api/hooks/queries/use-repo-branches.ts`
- `useBranches(username, repo)` → `useQuery(['branches', username, repo], getBranches)`
- Returns `BranchDTO[]`

### 4. `src/api/hooks/queries/use-repo-readme.ts`
- `useReadme(username, repo, branch)` → `useQuery(['readme', username, repo, branch], getReadme, ...)`
- Branch in query key → auto-refetch on branch change
- `enabled: !!branch` to avoid fetching with undefined branch

### 5. `src/components/readme-content/readme-content.tsx` + `styles.ts`
- Renders markdown-ish text (keep simple: just render decoded content as `<Text>`)
- Independent loading/error/empty states

### 6. `src/components/empty-state/empty-state.tsx`
- Reusable empty state component: icon + message
- Used by both commits and readme sections

## Files to Modify

### 7. `src/@types/api/index.d.ts`
- Add `BranchDTO { name: string }` and `ReadmeDTO { content: string }`

### 8. `src/api/core/api-service.ts`
- Add `DOMAIN.branches(username, repo)` → `/repos/${username}/${repo}/branches`
- Add `DOMAIN.readme(username, repo)` → `/repos/${username}/${repo}/readme`
- Add `getBranches(username, repo)` function
- Add `getReadme(username, repo, branch)` function (passes `ref` param)
- Modify `getCommits` to accept optional `branch` param (passes as `sha` query param)

### 9. `src/api/core/api-mappers.ts`
- Add `branchesMapper` → maps `{ name }` to `BranchDTO`
- Add `readmeMapper` → decodes base64 content from `{ content }` to `ReadmeDTO`

### 10. `src/api/hooks/queries/use-repo-commits.ts`
- Add `branch` parameter; pass to `getCommits`
- Add `branch` to query key: `['commits', username, repo, branch]`
- `enabled: !!branch`

### 11. `src/api/hooks/selectors.ts`
- Add `branches` and `readme` selectors

### 12. `src/screens/repository/repository.tsx`
- Wrap content in `<BranchProvider defaultBranch={repo.branch}>`
- Add `<BranchSwitcher />` below repo header
- Split render: `<CommitsSection />` and `<ReadmeSection />` as separate components
- Each section independently handles: loading → Spinner, empty → EmptyState, error → EmptyState, success → content
- Remove the global `isSuccess` gate — each section decides its own state

### 13. `src/screens/repository/styles.ts`
- Add styles for sections (scrollable layout, separators)

## Query Key Strategy
```
['branches', username, repo]              — branch list (stable, fetched once)
['commits', username, repo, branch]       — commits refetch on branch change
['readme',  username, repo, branch]       — readme refetch on branch change
```

## Independent Empty State Logic
Each section component (CommitsSection, ReadmeSection) follows the same pattern:
```
if (isLoading) → <Spinner />
if (isError || !data?.length) → <EmptyState message="No commits" />  / "No README"
if (isSuccess && data) → <content>
```
This ensures one query's empty state doesn't affect the other's success state.

## Verification
1. Run `npx expo start` or the project's dev command
2. Navigate to a repository page → should see default branch in switcher, commits, and README
3. Switch to a branch with no commits → commits section shows empty state, README still shows
4. Switch to a branch with no README → README shows empty state, commits still show
5. Switch back to main → both sections refresh correctly
6. Verify React Query devtools or console: query keys include branch dimension
