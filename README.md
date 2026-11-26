# Delhi Public School, Ukkunagaram – Official School Website

> **InAmigos Foundation – Task 4: School Website Development**  
> *Developed with HTML5, CSS3, and Vanilla JavaScript (Modern, Responsive & Accessible).*

---

## 🏛️ 1. Project Overview
This project is an official, modern, and fully responsive school website developed for **Delhi Public School, Ukkunagaram, Visakhapatnam, Andhra Pradesh** (CBSE Affiliation No: `130103`, School Code: `57018`).

Established in 1991 in collaboration with Rashtriya Ispat Nigam Limited (RINL / Vizag Steel) and the Delhi Public School Society, New Delhi, DPS Ukkunagaram is a premier educational institution in Andhra Pradesh.

---

## 🌟 2. Key Features

- **Responsive Navigation:** Sticky header with active scroll spy, official credentials badge, and a smooth animated mobile hamburger drawer.
- **Hero Image Carousel:** Auto-sliding banner with manual controls (Previous/Next), pagination indicators, and pause-on-hover capability.
- **7 Core Required Sections:**
  1. **Home:** School identity, announcements ticker, key metrics counter, and welcome message.
  2. **About Us:** School introduction, history since 1991, Vision, Mission, and Core Values.
  3. **Academics:** Sequential learning stages (Foundational, Primary, Middle, Secondary/Senior Secondary) and co-curricular programmes (Atal Tinkering Lab, MUN, Olympiads).
  4. **Facilities:** Detailed cards for Science Labs, IT/AI Labs, Library, Sports Complex, Smart Classrooms, and Auditorium.
  5. **Gallery:** Categorized photo gallery with dynamic filter buttons (Campus, Academics, Sports, Events) and an interactive Lightbox Modal preview.
  6. **Admissions:** Transparent admission process, document checklist, and an interactive **Admission Enquiry Form** with real-time validation.
  7. **Contact Us:** Verified campus address, official telephone lines, email addresses, working hours, interactive Google Map embed, and a validated **Contact Form**.
- **Interactive UI Enhancements:**
  - Back-to-Top floating button.
  - Form validation with field-level inline error prompts and simulated confirmation cards.
  - Image fallback mechanisms ensuring zero broken images even offline.
  - Dynamic copyright year updater.

---

## 📂 3. Project Folder Structure

```text
school-website/
│
├── index.html            # Main semantic HTML5 document
├── style.css             # Comprehensive modular CSS3 stylesheet
├── script.js             # Vanilla JavaScript handling slider, forms, lightbox & navigation
├── README.md             # Project documentation and submission details
└── images/               # High-definition vector graphics & assets
    ├── logo.svg          # Custom institutional crest with school motto
    ├── hero1.svg         # Hero banner 1 fallback
    ├── hero2.svg         # Hero banner 2 fallback
    ├── hero3.svg         # Hero banner 3 fallback
    ├── campus-about.svg  # Sprawling green campus illustration
    ├── library.svg       # Central library illustration
    ├── science-lab.svg   # Composite science lab illustration
    ├── computer-lab.svg  # High-tech computer lab illustration
    ├── sports.svg        # Athletic arena illustration
    ├── smart-class.svg   # Digital smart classroom illustration
    └── cultural.svg      # Auditorium and performing arts illustration
```

---

## 💻 4. Technologies Used
- **HTML5:** Semantic architecture (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<figure>`, `<footer>`).
- **CSS3:** Custom Properties (variables), Flexbox, CSS Grid, Media Queries, Keyframe Animations, Glassmorphism.
- **JavaScript (ES6+):** Vanilla DOM manipulation, Event Listeners, Regular Expression Validation, Intersection/Scroll triggers.
- **Icons & Typography:** Font Awesome 6, Google Fonts (*Cinzel* & *Plus Jakarta Sans*).

---

## 🚀 5. How to Run Locally

1. Open the project folder on your computer:
   ```text
   C:\Users\<YourUsername>\... \school-website
   ```
2. Double-click `index.html` to open it in **Google Chrome**, **Mozilla Firefox**, or **Microsoft Edge**.
3. Alternatively, use VS Code Live Server:
   - Right-click `index.html` and click **"Open with Live Server"**.

---

## 🌐 6. Deployment to GitHub Pages

1. **Initialize Git & Commit:**
   ```bash
   git init
   git add .
   git commit -m "InAmigos Task 4: Complete DPS Visakhapatnam School Website"
   ```
2. **Push to GitHub:**
   ```bash
   git branch -M main
   git remote add origin https://github.com/<your-username>/school-website.git
   git push -u origin main
   ```
3. **Enable GitHub Pages:**
   - Go to your repository on GitHub.
   - Navigate to **Settings** > **Pages**.
   - Under **Build and deployment** > **Source**, choose **Deploy from a branch**.
   - Select branch: `main` and folder: `/ (root)`.
   - Click **Save**.
   - Your site will be live at: `https://<your-username>.github.io/school-website/`

---

## 📝 7. Form Handling & Backend Limitations
This project implements complete **client-side validation** in accordance with the Task 4 requirements. Since static GitHub Pages hosting does not execute server-side code (PHP/Python/Node), submitting the form presents a simulated confirmation dialog with student/parent data. 

To enable live email dispatch in production, simply point the `<form action="...">` attribute to a free form endpoint such as **Formspree** (`https://formspree.io/f/{form_id}`) or configure **EmailJS**.

---

## 🎓 8. InAmigos Foundation Task 4 Submission Summary
- **Organization:** InAmigos Foundation
- **Task Number:** Task 4 – School Website Development
- **Selected Institution:** Delhi Public School, Ukkunagaram, Visakhapatnam, Andhra Pradesh
- **Affiliation:** Central Board of Secondary Education (CBSE), New Delhi (Affiliation No: 130103)
- **Status:** Complete, Verified & Deployment-Ready
