---
name: Next.js
when: A Next.js App Router page breaks: a hydration error, a server or client component error, a server action or route handler 500, stale data after a write, or a redirect loop
kind: debug
---

# Next.js

Next.js renders on the server and in the browser, so a bug can live in either place. Use the trip to find which one, then fix that side.

1. Pick the trip that shows the problem. With `get_action`, list the steps in order: the click or page load, the RSC request, the route handler or server action call, the database query, the response.
2. Read the error first. A hydration error points at the render, a 500 points at the server function, and a redirect loop points at middleware or a redirect in the page.
3. Hydration mismatch: find the text that differs between the server and the browser. Open the page load with `get_event` and compare what the server sent with what the browser shows. The usual causes are a date, a random value, or locale formatting computed during render. Fix it by computing the value after mount (`useState` plus `useEffect`), or mark an intentional difference with `suppressHydrationWarning`. Never hide a real mismatch with `suppressHydrationWarning`.
4. Server or client boundary: if the error names a hook or a browser API (`useState`, `useEffect`, `window`, `localStorage`), the file that uses it is a server component. Read it with `read_file` and add `"use client"` to that leaf component only, not to the whole page. Keep data fetching in the server component above it.
5. Server action or route handler 500: open the failing call with `get_event`. Read the arguments the page sent, then the server function's code, then the database query it ran. The first place where a value is missing, renamed, or the wrong type is the cause. A server action must return plain data: no functions and no class instances.
6. Stale page after a write: find the write in the trip, then the read that followed it. If the read hit the cache (a fast CACHE lane hit, or the same RSC payload again), the write never cleared it. Fix it with `revalidatePath` or `revalidateTag` after the write, or make the read dynamic. Re-run twice and check the second run shows the new data.
7. Redirect loop: with `get_action`, list the redirects in order. Open the middleware with `search_code` and read its matcher and its condition. A loop is usually a rule that redirects a page to itself, or a login check that also redirects the login page. Narrow the matcher, or skip the check for the page it redirects to.
8. Build passes, runtime fails: check where the failing value comes from. An env value read in a client component must start with `NEXT_PUBLIC_`, and a value that only exists on the server must never be read in the browser. Compare what the trip shows the server sending with what the page received.
9. Fix it with `propose_patch`, the smallest change. One fix per trip. After the user applies it, re-run the same click or flow and check the trip passes: no hydration error, the right status, the new data showing.
10. If the project has a rule worth keeping (for example "dates are formatted after mount, never during render"), save it with `remember`, tied to the file and line.

Done when: the same click or flow that failed now passes in a fresh trip, with no hydration error, the right status, and the data the user expected; and the rule, if one was found, is saved with `remember`.
