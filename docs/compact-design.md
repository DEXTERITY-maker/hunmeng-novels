# Compact design candidate
Use `HUNMENG_V2_PUBLIC=1 HUNMENG_COMPACT_DESIGN=1 npm run build` for the unified compact design candidate. The same layout, reader settings, profile/account controls, library state, source labels and catalog logic are used. The production workflow has not been changed: this flag is opt-in until the owner approves publication.
The compact stylesheet defines shared light, dark and sepia design tokens. No database or account changes are required.
Run the dedicated gate on synthetic data: `HUNMENG_V2_PUBLIC=1 HUNMENG_COMPACT_DESIGN=1 npm run build:demo && npx playwright test --config playwright.compact.config.ts --project=desktop`.
