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

- Keep the Node-only REST starter separate from the edge-compatible portfolio app so database drivers can be added on a Node host without entering the web bundle.
- Keep portfolio showcase features in small data-driven components under `src/components/portfolio` so each interaction remains focused and editable.
- Keep project detail pages on one slug-based route backed by the central project data, so every project shares a consistent editable layout.
