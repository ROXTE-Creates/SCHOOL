# Shaheen Public School — Website + School Portal Platform

A responsive React/Vite multi-page school website and Firebase backend starter, branded for Shaheen Public School. It uses the school's published identity, disclosures, campus/facility information, logo URL, and school event images. The frontend contains public pages and separate student, teacher, parent and administrator portals. It has dark/light themes, animated section reveals, mobile navigation, glass capsule shortcuts, and responsive portal sidebars.

> **Important:** This is a deployable application codebase, not a live school system yet. No demo accounts, fake student records, sample fee invoices, or invented dashboard metrics are included. Firebase credentials, real school user records, staff approval, payment provider credentials, and school-side verification are required before the backend can operate. The source school site currently shows admissions closed for session 2026–27; the website enquiry form is only a callback enquiry, not an admission confirmation.

## 1. Run in GitHub Codespaces / GitHub web workspace

1. Upload the extracted project folder to a private GitHub repository (recommended while configuring the backend).
2. Open the repository in a Node.js-enabled Codespace.
3. In the terminal, run:

```bash
npm install
npm run dev -- --host 0.0.0.0
```

4. Open the forwarded port **5173**. The public site opens at `/` or `/index.html`.
5. Use these separate entry pages:

| Page | URL path |
|---|---|
| Public home | `/index.html` |
| About | `/about.html` |
| Academics | `/academics.html` |
| Facilities | `/facilities.html` |
| Gallery | `/gallery.html` |
| Events | `/events.html` |
| Calendar | `/calendar.html` |
| Holidays | `/holidays.html` |
| Notices | `/notices.html` |
| Admissions | `/admissions.html` |
| FAQs | `/faq.html` |
| Contact | `/contact.html` |
| Mandatory disclosure | `/disclosures.html` |
| Student portal | `/student.html` |
| Teacher portal | `/teacher.html` |
| Parent portal | `/parent.html` |
| Admin portal | `/admin.html` |

For a production build:

```bash
npm run build
npm run preview -- --host 0.0.0.0
```

## 2. Create the Firebase backend

Use a Firebase project owned/controlled by the school or its authorised IT administrator.

1. Open <https://console.firebase.google.com/> and create a project.
2. Register a Web App in Project settings.
3. Copy the web app configuration into a local `.env` file using `.env.example` as the template. Do not commit `.env` to GitHub.
4. In Firebase Authentication, enable **Email/Password** and **Google** providers. Add your deployed domain and the Codespaces preview domain to authorised domains while testing.
5. Create a Cloud Firestore database.
6. Enable Firebase Storage.
7. Install the Firebase CLI in the Codespaces terminal:

```bash
npm install -g firebase-tools
firebase login
firebase use --add
```

8. Install the Cloud Functions dependencies:

```bash
cd functions
npm install
cd ..
```

9. Deploy security rules, indexes, functions and hosting:

```bash
firebase deploy --only firestore:rules,firestore:indexes,storage,functions
```

10. Build and deploy the website:

```bash
npm run build
firebase deploy --only hosting
```

Cloud Functions deployment and Firebase Storage may require the Firebase **Blaze** billing plan. Check current Firebase pricing and set budget alerts before enabling paid services.

## 3. Configure the first school administrator

Do not create an administrator by setting a role in browser code or by editing local storage. Roles are Firebase custom claims assigned by the Admin SDK.

1. Create the initial administrator account in Firebase Authentication (email/password) using a school-controlled email address.
2. Copy that account's Firebase Auth UID.
3. Create a service account in Firebase Console → Project settings → Service accounts. Download the JSON key to a private local location. Never upload it to GitHub or this ZIP.
4. In the Codespaces terminal, set the environment variable to the service-account file path (the file must remain private):

```bash
export GOOGLE_APPLICATION_CREDENTIALS="/path/to/private-service-account.json"
node scripts/bootstrap-admin.mjs
```

5. Enter the administrator email and UID. Optionally enter username and school ID aliases.
6. Sign in at `/admin.html`. Sign out and sign in again after changing custom claims.
7. Use Admin → User & roles to create accounts. The callable function returns a password setup/reset link. Share it privately with the intended account holder.

For username or school-ID login, the backend resolves the alias stored in the private `loginAliases` collection. The password is still checked by Firebase Authentication. Users cannot self-assign roles.

## 4. Connect real school records

The Firestore collections and security rules are starter structures, not a substitute for the school's approved data migration. Before importing anything:

- Confirm student, parent and staff records with school administration.
- Agree the student-parent relationship model and who may view each child's information.
- Decide class, section, subject, timetable, attendance, assignment, report-card and fee-ledger schemas.
- Import the minimum data required. Do not commit student names, phone numbers, report cards, addresses, IDs, medical notes or fee details to GitHub.
- Give each account a server-assigned custom claim (`student`, `parent`, `teacher`, `admin`) using a trusted Admin SDK workflow.
- Link each parent to only their authorised child records.
- Test rules using the Firebase Emulator Suite with separate role accounts before production.

## 5. Fee payments (Razorpay integration boundary)

The Cloud Functions include server-side Razorpay order creation and signature verification. The amount is read from the parent's own `feeLedger/{invoiceId}` record; the browser does not choose the amount.

Set secrets through Firebase Functions secrets (never `.env` or frontend code):

```bash
firebase functions:secrets:set RAZORPAY_KEY_ID
firebase functions:secrets:set RAZORPAY_KEY_SECRET
firebase deploy --only functions
```

Use the Razorpay test environment first. A school-authorised finance administrator must verify fee categories, invoice amounts, refund rules, tax treatment and reconciliation before live payments. Do not enable live payments until the school approves the integration and completes provider onboarding.

## 6. Official Shaheen Public School information included

The following school facts are sourced from the official website/disclosures, not invented prototype data:

- Address: F-129, Shaheen Bagh, Jamia Nagar, New Delhi-110025.
- School code: 1925389.
- Principal listed on General Information: Ms. Seema Jabi; qualifications listed as B.Sc (Physics), M.Sc (Physics), B.Ed (Physical Science).
- Published subjects vary by class and include English, Hindi, Urdu, Mathematics, Science, EVS, Social Studies, Computer, GK, Islamic Studies and Quran.
- Facilities described include Computer Lab, Conference Room, Library, Play Room, Playground, Projector Room and Science Lab.
- Infrastructure disclosure lists 53 classrooms, 2 computer labs, 1 conference room, 1 secondary games room, 1 examination room, 2 libraries, 2 medical rooms, 1 primary play room, 2 projector rooms, 1 science lab, 5 staff rooms and 15 other rooms.
- Official FAQ says monthly fees are due by the 10th and lists QR code, cash or cheque payment methods.
- Official admissions page currently states admission closed for session 2026–2027. Verify the next session with the school before opening applications.

The logo and photographs are referenced from the school's own website. Official PDFs are linked directly from the school's disclosure pages. If the school changes its media URLs or blocks hotlinking, download the approved assets from the official site and place them in `public/assets/` before launch. Confirm that the school has authorised reuse of its logo, photographs and documents.

## 7. Backend components in this package

- Firebase Authentication: email/password and Google sign-in; username and school-ID alias resolution.
- Role claims: student, parent, teacher and admin.
- Callable Cloud Functions: resolve login alias, submit admission enquiry, provision school user, disable/enable account, create Razorpay order, verify payment signature.
- Firestore collections/rules for users, aliases, notices, admission enquiries, attendance, assignments, submissions, fee ledger, classes, timetable, messages and audit logs.
- Storage rules for public assets, student files, assignment submissions and staff documents.
- Admin SDK bootstrap script for the first administrator.

## 8. Security and privacy checklist

- Use a private repository while handling configuration.
- Never commit `.env`, service-account JSON, API secrets, payment secrets or student records.
- Enable Firebase App Check before public production launch; add abuse controls/rate limiting to public callable functions.
- Add school-approved privacy notice, guardian consent process, retention schedule and data-access procedure.
- Restrict administrator accounts; use MFA where available and review admin access regularly.
- Validate role claims and Firestore rules with emulator tests. Review the supplied rules with a Firebase/security professional before importing real student data.
- Add production email/SMS provider integration only after school approval and secret configuration.
- Verify Razorpay webhook/signature and reconciliation flows in test mode before live payments.
- Do not use real student data in screenshots, GitHub issues, logs or public repositories.

## 9. Current implementation boundaries

The public pages, official links, school identity, responsive visual system, themes, animated navigation and login surfaces are implemented. The Firebase backend contains secure starting points for authentication, account provisioning, public enquiry intake, notices and fee payment verification. Several academic workflows (full roster-based attendance, online exams, grading/report cards, transport GPS, messaging delivery, automated SMS/email, and bulk CSV migration) still require school-specific schemas, authorised data, provider credentials and additional implementation/testing. They are not represented as live features until connected.

## 10. Official website pages referenced

- Home: <https://www.shaheenpublicschool.in/>
- About/general information: <https://shaheenpublicschool.in/general-information.php>
- Facilities: <https://www.shaheenpublicschool.in/facilities-infrastructure.php>
- Gallery: <https://www.shaheenpublicschool.in/gallery.php>
- Events: <https://www.shaheenpublicschool.in/events-activities.php>
- Calendar: <https://www.shaheenpublicschool.in/calendar.php>
- Holidays: <https://www.shaheenpublicschool.in/holidays.php>
- Notices: <https://www.shaheenpublicschool.in/all_notice_board.php>
- Admissions: <https://www.shaheenpublicschool.in/admission.php>
- Mandatory disclosure: <https://shaheenpublicschool.in/mandatory-public-disclosure.php>
- FAQs: <https://shaheenpublicschool.in/faq.php>
- Careers: <https://shaheenpublicschool.in/career.php>

See `ASSET-SOURCES.md` for the exact logo, image and PDF asset URLs used by this project.
