# mobile-shell

Example consumer repo for **Ship library change to consumers**. Consumer of
`@acme/design-system`.

Uses `<Modal closeOnOverlayClick>`, a prop `<Dialog>` does not have. A straight
swap BREAKS, so this one needs a human decision and should be routed to the
owning team rather than auto-migrated.
