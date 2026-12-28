### [100MS — Website & APK Fixes] 2026-12-28 21:41 IST — Phase 1 / Step 1 — partial

- Approved a single-contributor audit fix and release on the current website and Android app.
- Issue #33. Branch `issue-33-100ms-parity` from `291275e`.
- Preserve all existing functions, input and numeric limits, offline support, Android package and signing identity.
- Use a shared implementation and verify both surfaces. Keep release credentials outside Git.

### [100MS — Website & APK Fixes] 2026-12-28 21:45 IST — Phase 1 / Step 2 — done

- Fixed shared keypad, display, memory and replay behavior. Added regression cases across the website and Android. Prepared Android 1.0.4 (5) and updated repository links.
- Issue #33.
- Keep full precision in Workspace, all prior limits, and saved inputs through an explicit restore action.
- Next steps are PR checks, deployment, signed release and post-merge review.
- Final check passed locally. All 48 Node tests, shared keypad scenarios in a simulated document, history restore, syntax checks and static build passed. Real-browser and Android emulator coverage runs in CI.

### [100MS — Website & APK Fixes] 2026-12-28 21:48 IST — Phase 1 / Step 3 — done

- PR #34 review found a cursor offset after compiled fractions and a DEL edge case next to a register. Corrected both and updated the browser test count.
- Issue #33. Retain the original expression for LCD editing.
- Next steps are the updated PR checks and release.
- Final check passed locally with 48 tests, the static build and shared keypad and history scenarios.

### [100MS — Website & APK Fixes] 2026-12-28 21:54 IST — Phase 2 / Step 1 — partial

- PR #34 merged and issue #33 closed. The post-merge review replayed 120 scenarios and caught a regression in the previous explicit Rnd sequence.
- Issue #35. Keep immediate rounding and accept an explicit argument after a result. Share regression coverage between the browser, Pages and Android.
- Wait for the follow-up merge before signing Android 1.0.4.
- Final check passed locally with 48 Node tests, build, keypad and history checks, including immediate and explicit rounding.
