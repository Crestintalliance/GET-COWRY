# Google Play Data safety answers (current app)

Play Console → Policy → App content → **Data safety**. These answers match what the app does **today**.
**Update them** when sign-in (Clerk), crash reports (Sentry), analytics (PostHog), push alerts or Trip posts ship, because each adds data types.

## Overview questions
| Question | Answer |
| --- | --- |
| Does your app collect or share any of the required user data types? | Yes |
| Is all user data collected by your app encrypted in transit? | Yes (HTTPS only) |
| Do you provide a way for users to request that their data is deleted? | Yes: by email to hello@joincowry.com (add an in-app/web deletion page once accounts exist) |

"Shared" means given to a third party for its own use. Payment (Stripe), eSIM suppliers (eSIM Access, Airalo) and hosting (Render) process data **for us**, which Google does not count as sharing. So every "Shared" answer below is **No**.

## Data types collected
| Data type | Collected | Required or optional | Why |
| --- | --- | --- | --- |
| Personal info → **Email address** | Yes | Required (to buy) | App functionality (sends the eSIM and receipt), customer support |
| Personal info → **Name** | Yes | Optional (only if a traveler signs a guide tip) | App functionality (shown with the tip) |
| Financial info → **Purchase history** | Yes | Required (to buy) | App functionality (shows your eSIMs), fraud prevention |
| App activity → **Other user-generated content** | Yes | Optional (guide tips) | App functionality |

## Not collected by the app
- **Card details:** entered on Stripe's own payment page in the browser, never in the app or on JoinCowry servers
- **Location:** the app does not ask for location; guides use the country and city the traveler picks
- **Contacts, photos, files, device IDs, health:** not used

## When new features ship, add
| Feature | Add to Data safety |
| --- | --- |
| Sign-in | Personal info → Email, Name; Account management purpose; deletion link |
| Sentry | App info and performance → Crash logs, Diagnostics |
| PostHog | App activity → App interactions; Analytics purpose |
| Push alerts | Device or other IDs (push token) |
| Trip posts | Photos and videos, User-generated content, approximate location (city tag) |
| Budget tracker | Financial info → Other financial info (spending entries), if stored on our servers |
