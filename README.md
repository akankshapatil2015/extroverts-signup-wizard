# Extroverts — Signup Wizard

A responsive, frontend-only signup experience inspired by the **Extroverts — Party • Hangout • Vibe** application.

This project was developed as part of a **Frontend Engineering Assessment**, focusing on a production-style multi-step signup flow with form validation, OTP verification, loading and error states, mock API behaviour, responsive design, accessibility, and usability improvements.

> **Note:** The reference link provided in the assessment points to the Extroverts — Party • Hangout • Vibe application. This project is an independent web implementation based on the provided reference and assessment requirements.

---

## ✨ Features

### 🏠 Landing Page

* Product-style landing page
* Extroverts-inspired social/community visual language
* Responsive hero section
* Pink/purple gradient visual treatment
* Poppins typography
* Clear signup call-to-action
* Responsive across mobile, tablet, and desktop

### 📜 Terms & Community Guidelines

* Terms and community guidelines screen
* Terms acceptance required before continuing
* Validation when terms are not accepted
* Consistent styling with the landing page and signup flow

### 🧭 Multi-Step Signup Wizard

The signup flow uses progressive disclosure and is divided into multiple steps:

1. Email
2. OTP Verification
3. Personal Details
4. Location Details
5. Success

Previously entered information is preserved when navigating backwards through the wizard.

---

## 📧 Email Verification

The email step includes:

* Required email validation
* Email format validation
* Real-time validation
* Loading state while requesting OTP
* Mock OTP request
* Request failure handling
* Toast feedback

---

## 🔐 OTP Verification

The OTP experience includes:

* Six-digit OTP
* Numeric-only input
* Automatic focus movement
* OTP paste support
* Automatic verification after entering all six digits
* Invalid OTP error state
* Verification loading state
* Resend OTP functionality
* Resend countdown
* Back navigation

### Demo OTP

```text
123456
```

### Test OTP Request Failure

Use:

```text
error@test.com
```

### Test Final Submission Failure

Use:

```text
fail@test.com
```

These values are development-only test cases used to demonstrate error handling and are not displayed as part of the normal UI.

---

## 👤 Personal Details

The personal details step includes:

* Full name
* Age
* Phone number
* Pronouns
* Optional bio

### Validation

* Name is required
* Whitespace-only names are rejected
* Name character limit
* Age must be numeric
* User must be 18 or older
* Phone number must contain 10 digits
* Pronouns are required
* Bio is optional
* Bio has a 200-character limit

The 18+ validation was added as a usability and edge-case improvement to prevent users below the required age from continuing through the signup flow.

---

## 📍 State & City Selection

The location step uses dependent selection:

```text
State
  ↓
City
```

Cities are filtered according to the selected state.

If the user changes the state after selecting a city, the city value is automatically reset. This prevents invalid state/city combinations from being submitted.

---

## ✅ Validation & Error Handling

Form validation is implemented using **React Hook Form** and **Zod**.

The application supports:

* Real-time validation
* On-change and on-blur validation
* Required field validation
* Format validation
* Character limits
* Numeric input validation
* Minimum age validation
* Cross-field/dependent validation
* Contextual field-level errors
* Global toast notifications

Field-level errors are displayed close to the relevant input, while global events such as failed requests and successful submissions use toast notifications.

---

## ⏳ Loading States

Loading states are implemented for asynchronous operations including:

* Sending OTP
* Verifying OTP
* Resending OTP
* Submitting the profile

Buttons are disabled while requests are in progress to prevent duplicate submissions.

For example:

```text
Continue
```

changes to:

```text
Saving...
```

during submission.

---

## 🧪 Mock API

This is a **frontend-only assessment**, so a real backend is not required.

A mock API layer simulates asynchronous operations:

```text
Request OTP
    ↓
Verify OTP
    ↓
Submit Profile
```

Artificial delays are included to demonstrate realistic loading states.

The mock API also supports simulated failures so that error handling and retry behaviour can be tested.

---

## 🎉 Success State

After successfully submitting the profile, the user is shown a dedicated success screen.

The success state provides clear confirmation:

```text
Profile created successfully
```

The user can also restart the signup flow from the success screen.

---

## ↩️ Back Navigation

Users can navigate backwards through the signup flow without losing previously entered information.

For example:

```text
Personal Details
      ↓
     Back
      ↓
OTP
      ↓
    Next
      ↓
Personal Details
```

Previously entered data remains available when returning to the step.

---

## 📱 Responsive Design

The application is designed for:

* Mobile
* Tablet
* Desktop

Primary testing sizes:

```text
375px
768px
1440px
```

The layout adapts to smaller screens without horizontal overflow.

Special attention was given to:

* Form spacing
* Button sizes
* Input sizes
* OTP fields
* Typography
* Responsive cards
* Touch-friendly controls
* Mobile scrolling

---

## ♿ Accessibility

Accessibility considerations include:

* Semantic form elements
* Proper labels
* Keyboard-friendly controls
* Visible focus states
* Accessible error messages
* `aria-invalid` states for invalid inputs
* Accessible alerts
* Appropriate input modes for numeric fields
* Disabled states for unavailable actions

---

## 🎨 Design

The visual design uses a social/community-oriented theme while keeping the signup experience focused and easy to use.

### Visual Language

* Pink and purple brand accents
* Dark gradient backgrounds
* Soft glow effects
* Rounded cards
* Poppins typography
* Clear form hierarchy
* Consistent button and input styling
* Responsive spacing

The landing page uses stronger visual effects to establish the product identity, while the signup flow uses a cleaner layout to keep the form easy to complete.

---

## 🛠️ Tech Stack

| Technology          | Purpose                                   |
| ------------------- | ----------------------------------------- |
| **Next.js**         | React framework and application structure |
| **React**           | UI development                            |
| **TypeScript**      | Type-safe development                     |
| **Tailwind CSS**    | Responsive styling                        |
| **React Hook Form** | Form state and validation handling        |
| **Zod**             | Schema-based validation                   |
| **Sonner**          | Toast notifications                       |
| **Lucide React**    | Icons                                     |

---

## 📁 Project Structure

```text
extroverts-signup-wizard/
│
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── landing/
│   ├── terms/
│   ├── ui/
│   └── wizard/
│       ├── SignupWizard.tsx
│       ├── WizardHeader.tsx
│       ├── StepEmail.tsx
│       ├── StepOTP.tsx
│       ├── StepPersonal.tsx
│       ├── StepAdditional.tsx
│       └── SuccessScreen.tsx
│
├── lib/
│   ├── mockApi.ts
│   └── validation.ts
│
├── types/
│   └── signup.ts
│
├── public/
│
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/akankshapatil2015/extroverts-signup-wizard.git
```

### 2. Navigate to the project

```bash
cd extroverts-signup-wizard
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the application at:

```text
http://localhost:3000
```

---

## 🏗️ Production Build

Create a production build:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

---

## 🌐 GitHub

Repository:

https://github.com/akankshapatil2015/extroverts-signup-wizard

Push changes using:

```bash
git add .
git commit -m "Build Extroverts signup experience"
git push origin main
```

---

## ▲ Vercel Deployment

The project can be deployed directly to **Vercel** using the Next.js preset.

No environment variables are required because the application uses a frontend-only mock API.

Deployment flow:

```text
GitHub
   ↓
Vercel
   ↓
Next.js Build
   ↓
Live Website
```

---

## 🤖 AI Tools Used

AI tools were used as development assistants during implementation for:

* Project architecture
* UI/UX ideas
* React and TypeScript debugging
* Form validation
* Responsive styling
* Error handling
* Code review
* Edge-case identification
* Final implementation review

The generated suggestions were manually reviewed, adapted, and integrated to meet the assessment requirements and the project's visual direction.

---

## 🎥 Assessment Recording

The screen recording demonstrates the primary functionality of the application within five minutes.

### Suggested Recording Flow

#### 1. Landing Page

Show the landing page and briefly demonstrate the responsive layout.

#### 2. Terms

Show the terms/community guidelines and demonstrate acceptance validation.

#### 3. Email

Enter an invalid email and demonstrate contextual validation.

Then enter a valid email and demonstrate:

```text
Continue
   ↓
Loading
   ↓
OTP
```

#### 4. OTP

Demonstrate:

* Incorrect OTP
* Error message
* OTP paste
* `123456`
* Automatic verification
* Resend OTP/countdown

#### 5. Personal Details

Demonstrate:

* Empty required fields
* Invalid name
* Age `17`
* Invalid phone number
* Pronoun selection
* Optional bio
* Bio character limit

#### 6. Location

Demonstrate:

```text
State → City
```

Change the selected state and show that the city selection resets.

#### 7. Back Navigation

Navigate backwards through the wizard and demonstrate that previously entered information is preserved.

#### 8. Submission Failure

Use:

```text
fail@test.com
```

Demonstrate:

```text
Loading
   ↓
Submission Failure
   ↓
Toast Error
   ↓
Retry
```

#### 9. Success

Complete the signup successfully and demonstrate the success screen.

#### 10. Responsive Layout

Briefly demonstrate the mobile layout.

---

## 👩‍💻 Author

**Akanksha Patil**

Frontend Engineer

**React.js • Next.js • TypeScript**

GitHub:

https://github.com/akankshapatil2015
