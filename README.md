# ⚖️ LexQuest — Know Your Constitution

> India's Constitutional & Legal Awareness Game App
> Dark Navy · Gold · Formal Judicial Aesthetic

---

## 🏗️ Project Structure

```
lexquest/
├── public/
│   └── index.html              # App shell with Google Fonts, CSS animations
├── src/
│   ├── App.jsx                 # Main app router & state manager
│   ├── index.js                # React entry point
│   ├── styles/
│   │   └── theme.css           # CSS variables, animations, utility classes
│   ├── data/
│   │   └── questions.js        # Full question bank (citizen + lawStudent + lawyer)
│   ├── utils/
│   │   ├── similarity.js       # Text similarity scoring engine
│   │   └── storage.js          # localStorage persistence layer
│   ├── hooks/
│   │   ├── useAuth.js          # Authentication hook
│   │   └── useSpeech.js        # Speech-to-text hook (Web Speech API)
│   ├── components/
│   │   ├── GoldDivider.jsx     # Decorative gold divider
│   │   ├── StarRating.jsx      # Animated star display (1–3 stars)
│   │   ├── ProgressBar.jsx     # Animated progress bar
│   │   └── TopBar.jsx          # Reusable top navigation bar
│   └── pages/
│       ├── AuthPage.jsx        # Login & Registration screen
│       ├── LevelMapPage.jsx    # Level selection map with progress
│       ├── MCQGamePage.jsx     # MCQ game for Citizens
│       ├── TheoryGamePage.jsx  # Theory game for Law Students & Lawyers
│       └── ResultPage.jsx      # Game result screen with star award
└── package.json
```

---

## 🎮 Features

### Three User Tracks
| Track | Game Type | Questions |
|-------|-----------|-----------|
| 👤 Citizen | Multiple Choice (MCQ) | 5 levels × 5 questions |
| 📚 Law Student | Theory (write/speak) | 5 levels × 5 questions |
| ⚖️ Lawyer | Advanced Theory | 5 levels × 5 questions |

### Game Mechanics
- **5 questions per level**, each level has a distinct legal topic
- **MCQ**: 4 options, instant feedback, explanations shown after each answer
- **Theory**: Write or speak your answer; AI similarity scoring against model answers
- **Scoring**: 0–100 per level
  - ⭐ 60–74 = 1 star (qualify)
  - ⭐⭐ 75–89 = 2 stars
  - ⭐⭐⭐ 90–100 = 3 stars
- Levels unlock sequentially (require ≥1 star on previous level)
- Re-practice any completed level anytime

### Speech-to-Text
- Powered by Web Speech API (Chrome/Edge)
- Language: `en-IN`
- Real-time interim results shown in textarea
- Stop/start toggle

### User Authentication
- Register with username, password, user type
- Login persists via localStorage
- Per-user progress tracked (stars, scores, best scores)

---

## 📚 Content (India-Focused)

### Citizen Levels
1. Fundamental Rights (Articles 12–35)
2. Directive Principles & Fundamental Duties
3. Police, FIR & Your Rights (CrPC basics)
4. Consumer & Labour Rights
5. Constitutional Structure & Amendments

### Law Student Levels
1. Constitutional Law Fundamentals (Basic Structure, Article 13, Article 19)
2. Criminal Law — IPC & CrPC
3. Law of Evidence (IEA)
4. Constitutional Remedies & Writs
5. Family, Property & Contract Law

### Lawyer Levels
1. Advanced Constitutional Law (Article 21 evolution, Emergency, Collegium)
2. Corporate & Commercial Law (IBC, SEBI, Arbitration, Force Majeure)
3. Criminal Procedure & Evidence — Advanced (PMLA, UAPA, Dying Declaration, 498A)
4. International Law & Human Rights (ICJ, ICC, WTO, Refugee Law)
5. Judicial Ethics & Professional Conduct (Advocates Act, Contempt, ADR, BNS 2023)

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🛠️ Technology Stack

- **React 18** — UI framework
- **React Router v6** — Navigation
- **Web Speech API** — Speech-to-text (browser native)
- **localStorage** — User data persistence
- **CSS Variables** — Theming system
- **Google Fonts**: Cinzel (display) + Crimson Pro (body) + JetBrains Mono

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| `--navy-800` | `#0a0f1e` (background) |
| `--gold-500` | `#c9a227` (primary accent) |
| `--cream-200` | `#e8d5a3` (body text) |
| Font Display | Cinzel (formal, judicial) |
| Font Body | Crimson Pro (readable, legal) |

---

## 📝 Adding More Questions

Edit `src/data/questions.js`. Each level follows this structure:

**MCQ (citizen):**
```js
{
  id: "c1q1",
  question: "Your question here?",
  options: ["Option A", "Option B", "Option C", "Option D"],
  answer: 1,          // 0-indexed correct option
  explanation: "Why this is correct..."
}
```

**Theory (lawStudent / lawyer):**
```js
{
  id: "ls1q1",
  question: "Explain the doctrine of...",
  answer: "Comprehensive model answer here...",
  keywords: ["keyword1", "Article 21", "case name", ...]
}
```

---

## 🔐 Security Note

This app uses browser localStorage for persistence — suitable for a demo/educational app. For production deployment, replace with a proper backend (Node.js/Firebase/Supabase) with password hashing (bcrypt) and JWT sessions.

---

*Built with ❤️ for legal awareness in India · Constitution of India 🇮🇳*
