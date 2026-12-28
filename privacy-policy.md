# Jax Max Delta — Privacy Policy

**Original effective date:** August 17, 2026

**Last updated:** December 28, 2026

Jax Max Delta ("the app") is a product owned and operated by Camilore Inc.
("Camilore", "we", "us"). Subject to completion of the applicable transfer
documentation, Camilore Inc. assumed ownership and operation on October 8, 2026.
This policy explains what the app does with your information. It is written to be read,
not to be survived.

## 1. The short version

- Jax Max Delta has **no user accounts**. You may optionally enter a name for Jax
  to call you; it is stored locally with your app preferences.
- Your telemetry, lap data, session history, race history and car setups are stored
  **on your device**. They are never published to leaderboards and never shared with
  other drivers.
- We do not sell or rent your data, and we do not use it for advertising. Limited
  third-party processing is described below.
- Information leaves your device only through **crash and stability diagnostics**,
  **purchase and subscription processing**, support messages or exports you initiate,
  and your own private iCloud container, which Camilore cannot read: a **backup of your
  session history and race history**, only if your device has iCloud available and
  iCloud Backup is on, and, with Jax Pro, the **sessions you archive** there (see 4.3).
  With iCloud Keychain on, Apple also shares the start date and length of your free Jax
  Pro days with your other devices (see 4.7). Checking for new Racing Tips and track
  data contacts GitHub, which receives only what any website does, such as your IP
  address (see 4.6).
- You can delete the data on your device at any time from inside the app, or by deleting
  the app. iCloud backups are removed separately (see 4.3), and the start date of your
  free days stays in your Apple keychain (see 4.7).

## 2. What the app receives from your game

Jax Max Delta listens on your local network for the UDP telemetry your F1 game
broadcasts (EA F1 24, F1 25 and F1 26). That traffic:

- travels only across your own network, from your console or PC to your phone;
- is received by the app, never sent onward by it;
- contains race data — lap times, speed, tyre state, positions, the names the game
  assigns to drivers in your session — and no information about you personally.

The app does not transmit telemetry to us or to anyone else.

## 3. What is stored on your device

The following stay in the app's private storage on your device:

- session history (tracks, session types, lap and sector times, positions, results,
  events, penalties, weather);
- race history for Race Replay (every driver's laps, positions, tyres, pit stops and
  race events, as broadcast by the game);
- lap traces (throttle, brake, steering, speed, gear, ERS, DRS samples);
- car setups captured from your sessions, and your ratings of them;
- your activity history: one short record per session (date and time, game, track, car
  class, session type, laps completed, best lap, result, grid and finishing positions,
  and the weather the game reported during the session), from which your statistics
  are computed;
- your app preferences: connection host and port, game selection, language, units,
  the optional name you ask Jax to use, Jax voice and audio-guidance settings,
  the data-retention setting, and the plan you choose during your free Jax Pro days, if
  you choose one.

You control how long the heavier data — lap traces and race history — is kept through
**Settings → SETUP → Storage → Keep race data for** (forever, 1 year, 9, 6, 3 or 1
months, or 1 week). Choosing a shorter period asks before anything is deleted. Session
results, laps and positions are not affected by that setting. You can delete individual
sessions or all of them at any time.

Without Jax Pro, lap detail (lap and sector times, events, lap traces and
race history) is saved for laps 1 to 10 of each session; its result, best lap,
positions, classification and setups are saved in full. With Jax Pro you choose which
session types save lap detail in **Settings → SETUP → Recording & Storage**.

Your activity history stays when a session is deleted, replaced or archived, so your
statistics keep counting it, until you erase it in **Settings → SETUP → Export & Import
→ Erase activity history**.

## 4. What leaves your device

### 4.1 Purchases

Subscriptions are sold by Apple and managed for us by RevenueCat, Inc. When you
subscribe or restore a purchase, Apple and RevenueCat process the transaction, with a
random identifier created for the app, so the app knows whether your subscription is
active. The app also contacts RevenueCat when it starts, and at times while you use it,
to check your subscription status, the plans on offer and the number of free days for
new drivers. These requests carry that identifier, an identifier Apple gives your device
for our apps (not an advertising identifier), your device model, iOS version, app
version, preferred languages and App Store country. RevenueCat also receives your IP
address and derives your country from it. In RevenueCat, we can see these purchase and
subscription records beside your country and the last time you opened the app, and
totals and trends drawn from them. None of this contains your name or email address. If
you send us your Customer ID (**Settings → SETUP → Subscription**), we can connect all
of this to you: we use it to help with a purchase or to give you free Jax Pro time. We
never receive your payment details — Apple handles payment entirely.

- Apple's privacy policy: https://www.apple.com/legal/privacy/
- RevenueCat's privacy policy: https://www.revenuecat.com/privacy

### 4.2 Crash and stability diagnostics

The app uses Google Firebase Crashlytics to report crashes and errors so we can fix
them. A crash report contains technical information — the error, the code path, device
model, operating-system version, app version and random identifiers Firebase creates for
this installation. When you open the app, or return to it after a while, Firebase may
also record that the app was opened: the time, device model, operating-system version,
app version and the same kind of identifier. This helps show how often the app runs
without a crash. Neither contains your name, your telemetry, your session history or
your setups. We do not use this data for advertising and we do not link it to your
identity.

- Firebase privacy information: https://firebase.google.com/support/privacy

### 4.3 iCloud backup of your session history

If your device has iCloud enabled and available, the app backs up your session history,
league data and race history after each completed session into **the app's own private
iCloud container** (`iCloud.com.camilore.jaxmaxdelta`) inside **your** iCloud account.
iCloud Backup is on by default; you can turn it off in **Settings → SETUP → Session
Tracking & iCloud Backup**. This is a real, shipped feature and this policy states it
plainly.

- The backup contains your session records, leagues, activity history and the race
  history used for Race Replay (one file per race). It does **not** contain lap traces
  (your throttle, brake and steering samples), which remain only on the device that
  captured them unless you archive the session.
- The race history in iCloud mirrors your device. When a session's race history is
  deleted on the device — by you, or by the "Keep race data for" setting — its copy is
  removed from iCloud at the next backup, except for archived sessions. Session records
  remain in the dated backup copies until those copies are replaced.
- The container belongs to your Apple Account. Apple provides the storage. **We have no
  access to it** — we cannot read, list or recover your backups.
- The app keeps the most recent backup plus up to five dated copies, and prunes older
  ones.
- Before restoring, the app writes a local safety copy on your device so a restore can
  be undone.
- Restoring never overwrites a session already on the device.
- To remove these backups, delete the app's data from iCloud in iOS Settings; this also
  deletes your archived sessions' detail, which can then no longer be downloaded.
  Deleting the app removes the data stored on the device; it is not the way to remove
  the iCloud backups.

**Session archive (Jax Pro).** You can archive a session to the same container, by hand
or with **Automatic archiving** (off unless you turn it on, in **Settings → SETUP →
Recording & Storage**); this needs iCloud to be available, not iCloud Backup.

- The archive holds the session's laps, events, lap trace and race history, with
  checksums.
- The app removes that detail from your device only after iCloud reports the copy
  uploaded and the app has read it back and checked it. The session's summary, result
  and setups stay on your device, and you can download the detail again.
- An archive belongs to the iCloud account that wrote it.
- Deleting the session in the app deletes its archive; neither the backup's pruning nor
  "Keep race data for" removes it.

Apple's handling of iCloud data is governed by Apple's privacy policy.

### 4.4 Exports you initiate

In **Settings → SETUP → Export & Import** you can export your session history, leagues,
race history and activity history to a single file and share it through the iOS share
sheet (Files, AirDrop, Messages, and so on). Lap traces are not included, and neither is
the detail of a session archived in iCloud. This happens only when you
ask for it, the file goes wherever you send it, and it does not pass through us. You can
import such a file on any device; importing never overwrites a session already there.

### 4.5 Support messages and feature suggestions

If you contact `support@jaxmaxdelta.com`, Camilore receives only what you choose to
send — typically your email address, device model, app version and a description of
the issue. We use it to answer you, troubleshoot, keep support records and improve the
product. Do not send raw telemetry or sensitive files unless support requests them and
you are comfortable sharing them.

Feature suggestions sent to the same address are voluntary and are handled like any
other support message. Nothing from the app is attached automatically.

### 4.6 Racing Tips and track data updates

When the app starts, and when you pull down on the Racing Tips list, it asks GitHub
(raw.githubusercontent.com, operated by GitHub, Inc.) whether a new edition of the
Racing Tips is available, and downloads it if there is one. It does the same for its
track data when it starts. These are plain requests for public files: the app sends no
identifier, account, cookie or information about you, your device or your sessions. As
with any request on the internet, GitHub receives your device's IP address in order to
answer it, and handles it under its own privacy statement.

### 4.7 Your free Jax Pro days

From app version 1.0.27, the app keeps two things in **your Apple keychain**: the date
you first opened that version or a later one, and the length of your free Jax Pro
period. They stay there when you delete the app, so reinstalling it does not start the
free days again. With iCloud Keychain on, Apple shares them with your other devices. We
never receive them.

## 5. What we do not do

- No in-app accounts, sign-up or automatic email collection.
- No leaderboards or public profiles, and no publishing or sharing of your sessions,
  setups or lap traces with other drivers.
- No advertising, no ad identifiers, no IDFA, no ad networks.
- No cross-app or cross-site tracking, and no App Tracking Transparency prompt, because
  we do not track.
- No record of the screens you open or what you tap: the only usage records are the app
  openings and the RevenueCat requests described in 4.1 and 4.2.
- No selling or renting your data.
- No access to your location. The app does not request it. RevenueCat derives only your
  country, from your IP address (see 4.1).
- No contacts, photos, microphone or camera access.

## 6. Legal bases (EEA/UK users)

Where the GDPR applies, we rely on:

- **Contract** — processing purchase and subscription status so we can give you the
  features you paid for;
- **Legitimate interests** — crash and stability diagnostics, to keep the app from
  failing on your device, and subscription totals and trends, to run Jax Pro, balanced
  against the limited, mostly technical data involved.

We do not process special categories of data and we do not carry out automated
decision-making that produces legal effects.

## 7. Retention

- Data on your device is kept until you delete it, either by deleting sessions in the
  app, letting your retention setting prune lap traces and race history, or deleting
  the app.
- Without Jax Pro, the app keeps your latest session: once a new session
  has been saved, the previous session recorded without Jax Pro is deleted from your
  device, with its laps, events, race history, lap traces and car setups. Sessions
  recorded with Jax Pro, including during your free days or a trial, and sessions saved
  before this rule, are not deleted when your free days or a subscription end; they stay until you delete them. If the app cannot
  confirm your subscription status, it deletes nothing.
- iCloud backups are kept in your own container until you delete them; the app itself
  keeps the latest plus five dated copies, and removes the race history of sessions no
  longer on your device.
- Archived sessions stay in your iCloud container until you delete them in the app or
  delete the app's data from iCloud.
- The start date and length of your free days stay in your Apple keychain, even after you
  delete the app.
- Your activity history is kept until you erase it in the app, even for sessions you
  have deleted.
- Crash reports and records of app openings are retained by Firebase according to
  Google's own policies and published retention periods.
- Purchase records are retained by Apple and RevenueCat under their own policies.
- Support emails, including feature suggestions, are kept as support records for as
  long as they are needed to answer you, follow up and improve the product.

## 8. Your rights

Depending on where you live, including in Canada or Quebec, applicable privacy law may
give you rights concerning access, correction, deletion, withdrawal of consent, data
portability or complaints to a privacy regulator. These rights are not absolute and
depend on the information and law involved. Most JMD data is under your direct control
in the app. For questions or requests involving support records, diagnostics or purchase
status, contact `support@jaxmaxdelta.com`. We may need enough information to verify and
respond to a request without creating a user account; to find your purchase records, we
need your Customer ID (see 4.1).

## 9. Children

Jax Max Delta is rated 4+ in the App Store and is designed for sim racers, but it is not
directed specifically to children. We do not knowingly solicit personal information
from children. If you believe a child sent personal information to support, contact us
so we can review and address it.

## 10. International processing

Apple, Google, RevenueCat and GitHub provide services internationally and may process
limited purchase, diagnostic or connection information outside your province, state or country under their
own terms and privacy practices. Review the linked provider notices for current details;
Camilore does not claim a processing location that those providers have not verified.

## 11. Changes to this policy

If this policy changes, we will update the last-updated date and publish the revised
version at this address. We will not backdate a revision. Material app-facing changes
may also be described in release notes.

## 12. Contact

Camilore Inc. is responsible for Jax Max Delta.

Privacy and support inquiries: support@jaxmaxdelta.com

Corporate website: https://camilore.com
