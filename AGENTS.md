# Hours App — development rules

- Preserve existing working behaviour unless explicitly requested otherwise.
- Every new user setting and durable feature state must be part of the canonical saved data object, persisted via the existing save function and included in JSON export/import. Do not introduce separate storage for settings.
- Add backward-compatible defaults in normalise and validation in validData for every new field. Keep existing backups and local storage readable. Test round trips and preservation of unrelated settings, records and timer state.
- Increment the app version and service worker cache version when releasing updates. Keep implementation dependency-free and maintain accessible mobile-first UI.
