Whispa Page Architecture & Design Documentation
🏠 Page 1: Landing Page (/)
💡 Purpose

The first touchpoint for visitors — clearly communicates what Whispa does and invites them to create or explore anonymous feedback.

🎨 Design Overview

Color Palette (from Whispa Logo):

Primary: #6556FF (Whispa Purple)

Accent: #8A7CFF

Background: #F9F9FB (soft off-white)

Text: #1E1E2F

Muted Text: #6B6B7A

Buttons: linear-gradient(90deg, #6556FF 0%, #8A7CFF 100%)

Hover Effects: Subtle glow rgba(101, 86, 255, 0.3)

Typography

Font Families:

Poppins → headings

Inter → body text

Font Sizes:

H1: clamp(1.8rem, 4vw, 3rem)

H2: clamp(1.4rem, 3vw, 2rem)

Body: 1rem (desktop), 0.95rem (mobile)

Weights: 400–700

Layout

Max width: 1200px

Padding: px-6 md:px-12

Rounded corners: rounded-2xl

Shadowed sections for depth

Fully responsive with Tailwind breakpoints (sm, md, lg, xl)

🧱 Structure Breakdown
1️⃣ Header (Sticky)

Position: fixed top-0, background white/80, backdrop-blur-md, height 70px

Left: Whispa logo (click → home)

Center (desktop only):

How It Works

Features

FAQ

Right:

“Login” → opens Auth Modal

“Create a Whispa” → Primary CTA button

Behavior:

Scroll → subtle shadow appears

Mobile → collapses to hamburger menu

2️⃣ Hero Section

Layout: Two-column split (stacks vertically on mobile)

Left:

Heading: “Ask, Listen, and Grow — Anonymously.”

Subtext: “Whispa lets you collect honest feedback from anyone — while keeping it completely anonymous.”

Buttons:

“Create a Whispa” → Auth Modal

“See How It Works” → smooth scroll

Right: Animated illustration (floating bubbles + “W” logo)

Animation: Framer Motion fade-in, soft gradient glow background

3️⃣ How It Works Section

Title: “How Whispa Works”

Layout: 3 cards

🕵️ Create your Whispa

🔗 Share your link

💬 Get honest feedback

Effect: Hover lift + soft shadow

4️⃣ Live Demo Section

Preview card:

Sample question: “What’s something I should improve on?”

Buttons:

“Reply Anonymously”

“Sign in to Reply Publicly”

On click: Opens respective modal

Below: Hint text — “Try it — this is how others will see your Whispa.”

5️⃣ Footer

Content: Logo, links (About, Privacy, Contact, Terms)

Socials: Twitter, Instagram, TikTok

Style: Background #F1EFFF, text #3A3A4D, rounded top corners, centered layout

⚙️ Functionality Summary
Action Behavior
“Create a Whispa” Opens Auth Modal, redirects to dashboard after login
Auth Modal Glassy design, tabbed login/signup, animated transitions
Fake share demo Users can copy a mock link whispa.me/demo
OG Meta tags Dynamic preview with question + logo
📱 Responsive Behavior

Mobile: stacked hero, full-width buttons, compact menu

Tablet: 2-column cards

Desktop: Full animations and hover states

🪄 Animations

Hero fade-in, card scale-up, floating logo bubble, button glow

🔐 Global Authentication Modal
💡 Purpose

Accessible from anywhere — smooth, modal-based authentication (no page reloads).

🧭 Flow Summary

User clicks: “Login” or “Create a Whispa”

Modal opens: animated glassy card (Framer Motion)

Step-based signup flow:

Email → Password → Username → Name

After signup: Auto-login → redirect to /dashboard/question/new

🎨 Visual Design
Element Style
Background rgba(0,0,0,0.5) overlay + blur
Card white bg, rounded-2xl, p-8, shadow-lg
Buttons Gradient purple, hover glow
Inputs Rounded-xl, focus ring
Progress Indicator 4-dot tracker
🚀 Technical Stack

Frontend: React, Redux, Framer Motion, React Hook Form

Backend: bcrypt, JWT (HttpOnly cookie), class-validator

Notifications: React Hot Toast

Responsive: full-screen modal (mobile), centered (desktop)

👤 Page 2: User Profile Page (/u/:username)
💡 Purpose

Public Whispa board — shows a user’s questions and lets visitors send anonymous messages.

🎨 Design Overview

Theme: calm and personal

Colors:

Primary: #6556FF

Accent: #EAE6FF

Text: #1E1E2F

Fonts: Poppins (headers), Inter (body)

Background: #F8F9FB

🧩 Sections
1️⃣ Header

Avatar, username, name, optional bio

“Send Whispa” CTA → scrolls to message form

Sticky with blur effect

2️⃣ Question Board

Clean list of user’s questions

Card layout: rounded, shadowed, hover-lift

Shows question text, time ago, reply button

Empty state: “No questions yet — be the first to send a Whispa 💭”

3️⃣ Reply / Message Form

Textarea, “Send anonymously” checkbox

Optional “Show who I am” toggle

Anonymous email follow-up modal (for responses)

Animated success/error toasts

4️⃣ Replies Section (Visible only to owner)

Shows all received replies (grouped per question)

Includes mini-thread view for direct responses

📱 Responsive Design
Device Behavior
Mobile Centered header, stacked layout, modal for replies
Desktop 2-column layout (profile + question feed)
🔗 SEO / Share Metadata

og:title: “Whispa to Vincent 💬”

og:description: “Share your honest thoughts — anonymously or as yourself.”

og:image: Auto-generated preview (logo + question)

og:url: canonical user link

⚙️ Tech Summary
Feature Library
Routing Next.js Dynamic Route /u/[username]
Animations Framer Motion
API Calls RTK Query
State Redux
Validation class-validator
Email Relay SendGrid or Resend API
🏡 Page 3: Dashboard (/dashboard)
💡 Purpose

Authenticated user workspace — manage questions, messages, and account settings.

🎨 Design Overview

Theme: light and calm

Background: #F8F9FB

Primary: #6C63FF

Accent: #F0EDFF

Text: #1E1E1E

Rounded corners: 2xl

Motion: 0.2s transitions

🧱 Structure
1️⃣ Top Navigation Bar

Left: Whispa logo

Right: notifications, settings, avatar dropdown

Sticky, white background, soft shadow

2️⃣ Sidebar (Desktop)

Profile summary (avatar, username)

User link with copy button (whispa.me/vincent)

Navigation buttons:

📝 Post a Question

💬 View Messages

⚙️ Settings

Collapses to bottom nav on mobile

3️⃣ Main Content

Tabs:

“Your Questions” (default)

“Messages”

Question Cards: show text, time, replies

Messages Tab: show anonymous messages (with delete/reply options)

4️⃣ Settings Modal

Tabs: Profile, Privacy, Notifications

Controls: avatar upload, profile visibility, allow anonymous toggle, email notifications

📱 Responsive Design
Device Layout
Desktop Sidebar + main grid
Tablet Collapsible sidebar
Mobile Bottom nav, single column cards
⚙️ Behavior Summary
Action Behavior
Copy link Shows “Copied!” toast
Ask Question Opens modal → adds instantly
Delete Message Confirmation modal
Toggle Settings Auto-saves
Logout Clears auth + redirects

✅ Final Note:
All pages maintain consistent color themes, responsive layouts, and animated, intuitive interactions powered by Framer Motion and Tailwind. Every user flow feels seamless — from first landing to anonymous engagement and profile management.
