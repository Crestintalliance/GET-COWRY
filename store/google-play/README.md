# Putting JoinCowry on Google Play

Account type: **organization** (Crest International Alliance LLC, with its D-U-N-S number). Organization accounts can publish without the 12-tester, 14-day closed test that new personal accounts must run.

Everything for the listing is in this folder:
- `listing.md`: app name, short and full description in English, French, Spanish, Portuguese, German
- `data-safety.md`: answers for the Data safety form
- `graphics/`: 512×512 icon, 1024×500 feature graphic, four 1080×1920 phone screenshots

## 1. Accounts (Ash)
1. **Expo** (builds the app in the cloud): sign up at expo.dev with the business email. Create an organization named `crestintalliance`, then a project named `joincowry`, and send Claude the **project ID**, which goes into `app.json`.
2. **Google Play Console**: play.google.com/console → sign up as an **Organization** with the business email, the LLC's legal name and address, and the D-U-N-S number. There is a one-time registration fee. Google verifies the company, which can take a few days.
3. **Privacy policy online**: Play requires a working privacy policy link. It must be live at joincowry.com/privacy before you submit.

## 2. Build the app (Claude or Ash)
In `apps/mobile`:
```bash
npx eas-cli@latest login
npx eas-cli@latest build --platform android --profile production
```
EAS signs the app and keeps the signing key safe. When the build finishes, download the `.aab` file from the link it shows.
Alternative with no computer: in expo.dev, connect the GitHub repo (Project → GitHub) and start the build from the website.

## 3. Create the app in Play Console
1. **Create app**: name `JoinCowry: Travel eSIM`, default language English (United States), **App**, **Free**, accept the declarations.
2. **First upload is by hand** (Google requires this once): Test and release → Testing → **Internal testing** → Create new release → upload the `.aab`. Add your own Gmail as a tester, then install the app from the test link on your Android phone.
3. Later updates can be sent straight from EAS: `npx eas-cli@latest submit --platform android` (needs a Google service account key; set it up after the first release).

## 4. App content (Policy → App content)
| Section | Answer |
| --- | --- |
| Privacy policy | https://joincowry.com/en/privacy |
| App access | All functionality is available without special access (no login yet) |
| Ads | No ads |
| Content rating | Fill in the questionnaire: Category "Utility/Productivity/Communication/Other"; no violence or sexual content. User-generated content: Yes, guide tips (later Trip posts) |
| Target audience | 18 and over (the app takes payments, and social features are coming) |
| Data safety | See `data-safety.md` |
| Financial features | None (eSIMs are a phone data product, not a financial service) |
| Government / health / news | No |

## 5. Store listing
Grow users → Store presence → **Main store listing**: paste from `listing.md`, upload the graphics. Add the 4 other languages under **Manage translations**.
Category: **Travel & Local**. Contact email: hello@joincowry.com. Website: https://joincowry.com.

## 6. Go live
Once the internal test install works on your phone: Production → Create new release → promote the same build → choose countries (all) → **Send for review**. Google's first review usually takes a few days.

## Before production, also done
- [ ] Live Stripe and eSIM supplier keys on Render (no sample plans)
- [ ] Privacy, Terms and Refunds pages live
- [ ] Retake screenshots with real plans
- [ ] Email delivery of the QR code
