# fixtures/nextjs-hydration

A small fixture for the Next.js skill (`prompts/skills/nextjs.md`), showing the
bug it targets: a hydration mismatch.

## The bug

`buggy/page.tsx` is a server component that renders the current time during
render:

```tsx
<p>It is {new Date().toLocaleTimeString()}.</p>
```

The server renders one time and the browser renders another, so React reports
a hydration error and the page can show the wrong text. The same shape of bug
appears with any value computed during render that differs between the server
and the browser: a random value, a locale-formatted date, or a value that
depends on the user's timezone.

## How to reproduce

Drop `buggy/page.tsx` into the `app` folder of any Next.js App Router app and
load the page. Open the page in Shrike: the trip shows the page load and the
hydration error in the console. Step 3 of the Next.js skill finds the text that
differs between what the server sent and what the browser shows.

## The fix

`fixed/page.tsx` moves the clock into a client component that starts with an
empty value and fills it in after mount with `useState` plus `useEffect`, so
the server and the browser render the same first pass. The same click that
failed now passes in a fresh trip with no hydration error.

## Why a standalone fixture

`fixtures/next-app` is not built yet, so there is no Next.js fixture app to
patch. This fixture stands alone: two files and this note, no app to run.
