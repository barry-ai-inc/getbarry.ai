# Barry Monitor in the Barry app

The Barry app now includes Barry Monitor. Install the app and the monitor runs too: it starts with the app, keeps running in the menu bar when the window is closed, and opens at login. Code: `Sources/Monitor.swift`. It replaces the standalone .NET Monitor (`StaffMetrics.Analyzer` in the workforce-intelligence repo) on Macs that have the app.

## What talks to the backend (unchanged)

- **Hub:** SignalR JSON protocol over WebSockets, `{HubUrl}/Hub/Staffmetrics` (default `https://getbarry.ai`).
- **Connect:** `ConnectRuntime(orgCode, username, runtimeUpn, null, null)`, falling back to `Connect(orgCode, username, null, null)`. Then `ReportDeviceInfo(json)`.
- **Events:** one `LogActivity(json)` per event. The JSON matches the Analyzer's `ActivityEvent` exactly:
  `{"TimestampUtc":"2026-12-10T09:15:32.4810000+00:00","Kind":"WindowFocused","AppName":"Safari","WindowTitle":null,"Details":{}}`
  PascalCase, UTC with 7 fractional digits, nulls kept, `Details` values are strings.
- **Server pushes handled:** `Connected` (company name), `Error` (`invalid_organisation`, `not_connected`), `PrivacySettings` (replaces the local policy; saved to `org-privacy.json`).

## Configuration (same files as the standalone Monitor)

The first file that has a value wins:

1. `~/Library/Application Support/Barry/Monitor/settings.json`. The app's settings screen writes here.
2. `~/Library/Application Support/StaffMetrics/Manager/settings.json` (legacy).
3. `/Library/Application Support/Barry/provisioning.json` (or the `StaffMetrics` or `/usr/share/Barry` versions), written by a company install.

Keys: `HubUrl`, `OrganisationCode` (GUID), `Username`. The username defaults to the macOS account name. A company that drops a `provisioning.json` with its code gets the monitor on with no setup screen.

## Mapping from the Analyzer

| Analyzer (.NET) | Barry app (Swift) |
|---|---|
| osascript every 750 ms for the front app | `NSWorkspace.didActivateApplicationNotification`, plus a 1 s check |
| osascript for the front window title | Accessibility `kAXFocusedWindowAttribute` → `kAXTitleAttribute` (needs Accessibility) |
| osascript URL for Safari, Chrome and Edge | `NSAppleScript` only when a browser is in front: Safari, Chrome, Edge, Brave, Arc, Vivaldi, Chromium (macOS asks once per browser) |
| Title fallback for every app (bug) | Title fallback for browsers only |
| IOKit `HIDIdleTime`, 60 s | `CGEventSource.secondsSinceLastEventType`, 60 s → `IdleEntered`/`IdleExited` |
| `CGSessionCopyCurrentDictionary` lock check | `com.apple.screenIsLocked`/`Unlocked` + sleep/wake → `ScreenLocked`/`ScreenUnlocked` |
| `get name of every process` diff | `NSWorkspace` launch/terminate → `AppStarted`/`AppClosed` |
| Meeting heuristic | Same rules (`MeetingStarted`/`MeetingEnded`) |
| PrivacyPolicy + CategoryClassifier | Same rules and the same category list. Before the first `PrivacySettings` push, titles are hidden (the server default) |
| In-memory queue (lost on quit) | `outbox.jsonl` on disk; each event is removed only after the hub confirms it |
| `logs/activity-YYYYMMDD.jsonl`, never pruned | Same file, pruned after 14 days. It also feeds "Today on this Mac" in My Work |
| LaunchAgent `ai.getbarry.monitor` | Login item for the Barry app (`SMAppService`) and a menu bar item |

Deliberately **not** ported: typed text (`TextInput`), the clipboard (`CopyShortcut`/`PasteShortcut`), clicked UI elements (`ElementClicked`/`ElementFocused`), form fields (`TextField*`), browser JavaScript probes (`BrowserSelect`, `BrowserState`), the browser extension listener and device-token enrollment. The server's analysis uses none of these (the Analyzer strips their content anyway), and leaving them out means Barry never needs Input Monitoring.

## Coexistence

If the standalone Monitor is running (`ai.getbarry.monitor` / `Barry.Monitor`), the built-in monitor stays off so nothing is counted twice, and shows "Standalone Monitor is running".

## Files

`~/Library/Application Support/Barry/Monitor/`: `settings.json`, `org-privacy.json`, `outbox.jsonl`, `app-state.json` (on/off and pause), `logs/activity-YYYYMMDD.jsonl`.

## Testing

- `Barry --selftest-monitor`: event JSON, privacy rules, and a SignalR round trip with the hub using a random company code (expects `false` and `invalid_organisation`). Sends no activity.
- `BARRY_MONITOR_DIR=<scratch dir> Barry --selftest-capture`: runs the real monitor for 6 s against the settings in that folder, then prints the local log.

## MDM rollout: sign in with SSO, then name and department

For a company rollout, MDM installs Barry and drops `/Library/Application Support/Barry/provisioning.json` with the company code. The person's first launch then goes:

1. **"Barry Monitor is on"**: what it records and never records, with **Sign in with your work account**. The monitor already records under the Mac username in the meantime.
2. **SSO sign-in (OAuth device flow, already on the server):** `POST /api/Sso/device/start {OrganisationCode, DeviceName}` returns a code and the company identity provider's verification page (Entra, Okta, Google, Keycloak). Barry opens that page and polls `POST /api/Sso/device/poll {EnrollmentId, DeviceName}` until it gets `Status: "completed"` with `DeviceToken` (`sm_radar_…`), `EmployeeId` and `Username`. The server finds the employee by username or email, or creates them with their name from SSO. The token goes in the macOS Keychain (`monitor-device-token`). From then on Barry connects with `ConnectSecure(deviceToken, deviceInfoJson)`, so activity is tied to the signed-in person, not the Mac username.
3. **"Welcome, Jane":** first and last name (from the sign-in username until the server returns the real ones), department (from the company's list), job title, and "What does your work involve?".

Settings → Barry Monitor shows the signed-in account with **Edit profile** and **Sign out**. If the company hasn't turned on SSO, or its identity provider doesn't allow device sign-in, Barry says so and keeps recording under the Mac username.

**IdP requirements:** the org's SSO client must allow the device authorization grant. For Entra, turn on "Allow public client flows". Google only allows device flow for "TVs and Limited Input" clients.

### Backend addition this needs (workforce-intelligence)

The server has no way yet for an employee to read or update their own profile, and no role-description field. The app is already built against this contract. Until it exists, the app saves the profile in `profile-pending.json` and sends it automatically the next time it connects to a server that has it.

- **`GET /api/Sso/device/me`** with `Authorization: Bearer sm_radar_…` (same token check as `ConnectSecure`) returns:
  `{ "EmployeeId", "FirstName", "LastName", "Email", "Position", "DepartmentId", "Department", "RoleDescription", "OrganisationName", "Departments": [{ "Id", "Name" }] }`
- **`PUT /api/Sso/device/me`** with the same auth, body `{ "FirstName", "LastName", "Position", "DepartmentId": guid|null, "Department"?: "name if not in the list", "RoleDescription" }`. Returns 200 with the updated profile, or 401 for an invalid token.
- **New column** `OrganisationEmployee.RoleDescription` (nvarchar ~2000) plus a migration.

### Sign in with Microsoft or Google

The sign-in step offers **Continue with Microsoft**, **Continue with Google** and **Other company sign-in (Okta and more)**, which is the device flow above.

- **Microsoft and Google:** a normal browser sign-in (PKCE, return to `127.0.0.1`/`localhost:53682`) with Barry's own registered apps. These are the same `Config/microsoft-oauth.json` and `Config/google-oauth.json` used by the connectors, scopes `openid email profile`. Barry then posts the ID token to `POST /api/Sso/device/exchange {OrganisationCode, Provider, IdToken, DeviceName}`. The server verifies it with Microsoft or Google, matches the person to their company and employee, and returns the same `{Status: "completed", DeviceToken, EmployeeId, Username, OrganisationName}` as the device flow.
- **Until those files are bundled:** the buttons say the sign-in isn't switched on in this copy of Barry.
- **Until the server has the endpoint:** the buttons say the company's server doesn't support it yet. Either way, the company sign-in still works.
