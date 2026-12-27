# Submitting FELEX Connect to the Microsoft Store

Store ID `9NNW54NZKFFR`. Product identity (public identifiers, not secrets): name `Felex.FELEXConnect`,
publisher `CN=1D7770E4-7EF7-41A3-936E-F85F6D7C0658`, publisher display name `Felex`.

## Reviewer test account (make this first)
1. Create a separate account at meet.felexuss.com with an email and password, not with Google.
2. Open the confirmation email and confirm the address.
3. Leave two-step sign-in and passkeys OFF, or the reviewer can't get in.
4. Sign out, then sign in again with that email and password to check it works.
5. Type the password only into Partner Center. Never put it in this repository.

## The form
| Section | What to enter |
|---|---|
| Pricing and availability | All markets, Public, as soon as possible, price **Free** |
| Properties | Category **Business**. Personal information: **Yes**. Privacy policy `https://meet.felexuss.com/privacy`. Website `https://meet.felexuss.com`. Support `info@felexuss.com` |
| Age ratings | Answer truthfully. It is a communication app: people can talk, chat and share content with each other. No ads, no gambling. Pro is free right now, so there is nothing to buy |
| Packages | Upload `release-store/FELEX-Connect-Store.appx`. Desktop only |
| Store listing (English, United States) | Text from `LISTING.md`; the images in `screenshots/` |
| Submission options | The two texts below |

## Why the app needs runFullTrust
FELEX Connect is a desktop (Win32) app built with Electron and packaged for the Store. Electron apps run as full-trust desktop
processes and cannot start without runFullTrust. The app uses it to open its window, use the camera and microphone during a meeting
when the user allows it, and show a picker so the user can choose a screen or window to share. It does not install drivers or
services, does not need administrator rights, and does not change Windows settings.

## Notes for certification
FELEX Connect is a video meeting app. It needs an internet connection, and its servers are online for the review.

Test account: [email] / [password]

1. Open the app and sign in with the email and password above. Please don't use Google or a passkey: those finish in your web browser.
2. Click New meeting now. Allow the camera and microphone if asked.
3. To add a second person, open the meeting link in any browser and join as a guest with just a name. No second account is needed.
4. Click Share screen to see the app's own screen and window picker.

What the app adds to the website: its own screen and window picker, and its own window and taskbar icon.
Users can delete their account in the app under Account. Terms of service, including conduct rules, are at
https://meet.felexuss.com/terms. Misuse can be reported to info@felexuss.com.
