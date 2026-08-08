Primary action button — use `variant="accent"` (orange) for the single primary CTA on a screen, `primary` (navy) for structural confirm actions, `secondary`/`ghost` for everything else.

```jsx
<Button variant="accent">Approve payout</Button>
<Button variant="secondary" size="sm">Cancel</Button>
```

Variants: `primary`, `accent`, `secondary`, `ghost`, `danger`. Sizes: `sm` (32px), `md` (40px, default), `lg` (48px). Pass `icon` for a leading Phosphor `<i>` icon.
