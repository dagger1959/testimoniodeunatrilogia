<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project rules
- Grouped archive entries keep their original content mounted in native details; hash navigation opens ancestor entries so existing deep links remain usable.
- Never add static `index.html` or `404.html` at the project root: the app is rendered by TanStack Start, and a root static page overrides the published site with stale content.
- Use one native disclosure per writing; nested reading wrappers inherit the archive disclosure context to keep all content mounted without double opening.
- Centralize hash revelation and fixed-distance return controls in the navigation helpers so every original deep link opens its ancestors.
- Build the local title search from mounted headings, PDF links and video labels after hydration; supplementary hashes never replace existing section IDs or imply full-text PDF indexing.
- Store reading preferences only after hydration and theme portaled navigation explicitly so the cover stays documentary and menus match the reading mode.
