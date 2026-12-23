# Privacy Policy for Habit Tower

Last updated: 23 December 2026

This policy explains what data the mobile app **Habit Tower** (Android, later iOS) processes, why, and what your rights are. Habit Tower is a habit tracker with a small tower-building game. Unlike our other games, it keeps your habits and progress in an online database (**Google Firebase**, database in Frankfurt, Germany), so you can use the app offline, keep your progress when you change phones, and appear on the leaderboard. Data only goes to the providers named below.

## 1. Who is responsible

Paul Bühler (Plunder Games)
c/o Block Services, Stuttgarter Str. 106, 70736 Fellbach, Germany
Email: hello@plundergames.de

We are not required to appoint a data protection officer. For any privacy question, just write to hello@plundergames.de.

## 2. Your account and sign-in

You can use Habit Tower as a **guest** ("Skip for now"), or sign in with an **email link** or **Google**. We use **Firebase Authentication** (Google).

**What:** a random account ID, your sign-in method, for email sign-in your email address, for Google sign-in your Google account ID, email address and the name and profile picture Google provides, the times your account was created and last used, and technical data needed to send sign-in emails and to protect sign-in against abuse (such as your IP address).
**Purpose and legal basis:** to give you an account and keep your data apart from everyone else's (Art. 6(1)(b) GDPR).
**How long:** until you delete your account (Settings → Account). A guest account can only be deleted together with its progress, because nothing could restore it later.

The sign-in email links point to a small web page at `habit-streak-app-ffa2d.firebaseapp.com` (Firebase Hosting), which only tells you to open the link on your phone. Google logs the request there (IP address, time, browser) for security.

## 3. Your habits and progress

**What:** your habits (name, icon, schedule, start date, the dates you checked them, freezes, pauses and archive), your diamonds, Pro status and subscription end date, the store tokens of your purchases (so nothing is credited twice or lost), your reminder times, the order of your habits, your day start, your tower (workers, items, floors), your leaderboard nickname, Pro's and the starter offer's free freezes, and a random ID of the device that currently uses the account (an account is used on one device at a time).
**Where:** in **Cloud Firestore** (Google Firebase), database location Frankfurt (`europe-west3`), and in a cache on your device so the app works offline. Only your account can read or change this data.
**Purpose and legal basis:** to provide the app you asked for (Art. 6(1)(b) GDPR); storing on the device under § 25(2) no. 2 TDDDG.
**How long:** until you delete your account. Deleting the account removes your profile, habits, tower, leaderboard entry, sent feedback and your sign-in.

Google acts as our **processor** for Firebase (Art. 28 GDPR, [Firebase data processing terms](https://firebase.google.com/terms/data-processing-terms)).

## 4. Leaderboard

Every account appears on the leaderboard under a **generated nickname** ("Adjective Noun 42", picked from word lists; there is no free text). The entry shows only that nickname, your longest current streak, your number of built tower floors and when you reached them. Nothing else about you, your habits or your device is shown. Other players see it while signed in.

**Legal basis:** our legitimate interest in a shared, motivating ranking that reveals nothing personal (Art. 6(1)(f) GDPR). You can draw a new nickname at any time.
**How long:** an entry that has not been updated for seven days is hidden and later deleted automatically; deleting your account removes it at once.

## 5. Purchases and Pro

Purchases go through **Google Play** (later Apple's **App Store**). We never see or store payment details; the store handles them as an independent controller ([Google Privacy Policy](https://policies.google.com/privacy)).

We store the purchase tokens of your purchases with your account (see section 3), together with a one-way label of your account ID that tells the store which account a purchase belongs to. To end a **Pro subscription** exactly when it runs out, the app sends the subscription's token to a small function of ours (**Cloud Functions for Firebase**, region Frankfurt), which asks the **Google Play Developer API** for the subscription's end date and state. Nothing else is sent.

**Legal basis:** performance of the contract (Art. 6(1)(b) GDPR).

## 6. Ads

Habit Tower shows ads through **Google AdMob**: a **reward video** in the shop that you start yourself (a few diamonds, once a day), and occasionally a full-screen ad after you build a tower floor (at most every second floor, twice a day, not in your first week). With **Pro**, only the voluntary reward video remains.

**What is processed:** your device's advertising ID, IP address and the approximate location derived from it, device and app details, and how you interact with the ad (viewed, closed, clicked).

**Your choice:** before the first ad, Google's consent form asks you, where the law requires it, whether ads may be personalized. Without your consent, ads are requested **non-personalized**, and Google only processes what it needs to deliver the ad, limit how often it appears and prevent fraud. The legal basis for personalized ads is your **consent** (Art. 6(1)(a) GDPR, § 25(1) TDDDG); for non-personalized ads it is our legitimate interest in offering the app for free (Art. 6(1)(f) GDPR). Change or withdraw your choice at any time under **Settings → Advertising → Change ad consent**; you can also reset or delete your advertising ID in your phone's settings.

**Who is responsible:** Google processes this data as an **independent controller** ([how Google uses data from apps that use its services](https://policies.google.com/technologies/partner-sites), [Google Privacy Policy](https://policies.google.com/privacy)). We use AdMob mediation; should we add further ad networks, we will name them here first.

## 7. Crash reports and usage statistics (optional)

Release versions of the app offer two optional kinds of diagnostics, each chosen separately: **crash reports** (Firebase Crashlytics) and **usage statistics** (Google Analytics for Firebase).

- **Where we ask:** on first start, in the EEA, the United Kingdom, Switzerland and other countries whose law or Google's policy needs opt-in. We decide this from your SIM card's country, read only on your phone and never sent. Elsewhere both are on by default and can be turned off.
- **Crash reports** contain installation identifiers created by the SDK, device and app details and error details. They are kept 90 days.
- **Usage statistics** tell us how people use onboarding, the tower and purchases: sign-in method, habit created and checked, tutorial steps, floors built, worker merges, orders delivered, shop and Pro opened, purchases started and not completed, and diamonds spent per item, plus the SDK's automatic sessions, first open and Play purchases. Events carry only fixed values and numbers, **never habit names, nicknames, feedback or other content**, and no advertising ID. They are kept 2 months.
- **Legal basis:** your consent where we ask (Art. 6(1)(a) GDPR, § 25(1) TDDDG); elsewhere our legitimate interest in a stable app that is easy to use (Art. 6(1)(f) GDPR).
- **Withdraw:** Settings → Crash reporting / Usage statistics. Withdrawing usage statistics also deletes the app's analytics ID on your phone. Data already sent stays until its retention ends.

Google acts as our **processor**.

## 8. Reminders

Reminder times are stored with your account (section 3) so they follow you to a new phone. The reminders themselves are **local notifications** planned on your phone; there is no push server, and nothing is sent when they fire.

## 9. Feedback and ratings

**Send feedback** (Settings) stores your message together with your account ID, the app version, your platform and your app language in our Firebase database, where only we read it. We use it to answer you and improve the app (Art. 6(1)(b) or (f) GDPR). It is deleted when you delete your account, or earlier on request.

At a few streak milestones the app asks Google Play to show its **rating dialog**. Google decides whether it appears and handles your rating; we receive nothing.

## 10. Transfers outside the EU

Our database and function run in Frankfurt. Google LLC may still access data from the United States, and crash reports, usage statistics, sign-in and ads are processed on Google's global infrastructure. Google LLC is certified under the **EU-US Data Privacy Framework** and also uses the European Commission's **Standard Contractual Clauses** ([Google's statement](https://policies.google.com/privacy/frameworks)).

## 11. Your choices in the app at a glance

| What                                 | Where                                                                       |
| ------------------------------------ | --------------------------------------------------------------------------- |
| Personalized ads                     | Settings → Advertising → Change ad consent (shown where Google requires it) |
| Crash reports on/off                 | Settings → Crash reporting                                                  |
| Usage statistics on/off              | Settings → Usage statistics                                                 |
| Leaderboard nickname                 | Leaderboard → new nickname                                                  |
| Reminders                            | Settings → Reminders, or your phone's notification settings                 |
| Delete your account and all its data | Settings → Account                                                          |

Deleting your account does not reset your phone's advertising ID or notification permission (phone settings), and we cannot delete data Google collected for ads as an independent controller; for that, contact Google via [myaccount.google.com](https://myaccount.google.com) and reset your advertising ID.

## 12. Your rights

You have the right of **access** (Art. 15 GDPR), **rectification** (Art. 16), **erasure** (Art. 17), **restriction** of processing (Art. 18), **data portability** (Art. 20) and to **object** to processing based on legitimate interests (Art. 21). You can **withdraw** any consent at any time with effect for the future (Art. 7(3)). Write to hello@plundergames.de; tell us your nickname or the email address you signed in with so we can find your account.

You also have the right to lodge a complaint with a **data protection supervisory authority**, for example in the EU country where you live, or with the authority of the German state where we are based.

## 13. Notice for users in the United States

If you do not consent to personalized ads, Google's consent form also records an opt-out of the "sale" or "sharing" of your personal information under US state privacy laws (e.g. CCPA/CPRA), and ads are requested non-personalized.

## 14. Children

Habit Tower is meant for users **aged 13 and over** and is not directed at children. We do not knowingly collect data from children under 13. If you believe a child has given us data, write to us and we will delete it.

## 15. Security

All connections to the services named above are encrypted (HTTPS). Database rules allow each account to read and change only its own data; only the leaderboard entry described in section 4 is visible to others.

## 16. Changes

When the app or the law changes, we update this policy. The current version is always at https://plundergames.de/habit-tower/privacy and in the app under Settings → Privacy policy. If a change needs new consent, we will ask you again in the app.
