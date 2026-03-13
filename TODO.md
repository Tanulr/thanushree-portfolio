# Portfolio TODO

A living list of content, features, and copy to complete.
Check items off as you go. Add new ones freely.

---

## Content — Case Studies

These two case studies are stubbed in the site with bullet-point summaries.
Each needs a full write-up as a dedicated page or expanded section.

- [ ] **Case Study 1: F1 Visa Slot Tracker**
  - The problem: 100k+ students competing for slots during a 40% reduction in availability
  - Your process: how you identified the user pain, what features you prioritized and why
  - The data: what analytics told you about usage after launch
  - Outcome: 100+ users, the real human impact
  - Frame it as: discovery → prioritization → build → measure

- [ ] **Case Study 2: Carpooling Startup Pivot**
  - The problem: Bengaluru's ban on commercial carpooling hit days before your VC pitch
  - Your process: how you diagnosed the regulatory risk, the decision to pivot vs. fold
  - The pivot: restructuring to fuel-cost-split, how you validated it still worked for users
  - The pitch: how you reframed the story for the panel in the final week
  - Outcome: Won Best Startup out of 15
  - Frame it as: constraint → options analysis → pivot → stakeholder alignment → win

---

## Content — Blog Posts

Blog post ideas drawn from your real experiences (from SOP + resume).
These will be the most memorable content for PM recruiters.

- [ ] **"Why Blockchain Products Keep Failing Users (Even When the Tech Works)"**
  - Hook: the NFT warranty system and the ScrapeAI dark patterns work
  - Angle: the gap between technically correct and actually usable
  - Your insight: what 3 years of Web3 building taught you about PM fundamentals

- [ ] **"From Engineer to PM: The Mental Model Shift Nobody Tells You About"**
  - Hook: your own pivot story — HPE → Columbia MS&E → PM
  - Angle: moving from "how" to "why" and "should we even"
  - Your insight: how engineering instincts help AND hurt you as a PM

- [ ] **"What Mortgage Origination Taught Me About Data-Driven Roadmapping"**
  - Hook: Long Run Partners consulting project
  - Angle: the gap between what ops teams *feel* is broken vs. what the data says
  - Your insight: how to build dashboards that change decisions, not just report them

- [ ] **"Pretotyping Before I Knew What It Was: Lessons from Hackathons"**
  - Hook: your SOP story about the Stanford podcast on pretotyping (Prof. Tina Seelig)
  - Angle: how hackathons are the best PM training ground nobody talks about
  - Your insight: failing fast across Blockchain, CV, Robotics, AI/ML stacks

- [ ] **"The $15M Insight: How I Learned to Translate Technical Findings into Roadmap Inputs"**
  - Hook: Kering consulting — identifying $15M in cost/risk/efficiency tradeoffs
  - Angle: bridging the gap between operational analysis and product investment decisions

---

## Content — Story Hook (SOP narratives to weave into About/Hero)

These are your most compelling origin stories. Use them in the About section
and any personal narrative copy on the site.

- [ ] **The chip shortage origin story**
  - Your first laptop came via Singapore to avoid a 20% markup + counterfeit risk during COVID
  - This sparked the question that led to your IEEE supply chain research
  - Anchor for: why you care about fintech, supply chain, and data integrity

- [ ] **The carpooling pivot story** (also a case study — see above)
  - Best single example of PM instincts: validating with data, pivoting under pressure, winning anyway
  - Use a condensed version in the About section as the "defining moment"

- [ ] **The dementia robot origin**
  - Visited an old age home in high school, noticed physically able residents fully dependent
  - Turned that observation into a product with smart specs + companion robot
  - Anchor for: user empathy and problem discovery rooted in real human observation

---

## Features — Technical

- [ ] **AI Chatbot** ("Ask me anything about my experience")
  - Powered by Claude API (Anthropic)
  - Server-side API route in Next.js to protect the API key
  - Scope: answers questions about your resume, projects, and background
  - Will need a system prompt written that captures your full context
  - *(Discuss with Claude when ready)*

- [ ] **Blog post pages** with MDX support
  - Install `@next/mdx` and `gray-matter`
  - Create `app/blog/[slug]/page.tsx` dynamic route
  - Store posts as `.mdx` files in `/content/blog/`
  - Add reading time estimate to each post card

- [ ] **Case study pages** with dedicated routes
  - `app/case-studies/[slug]/page.tsx`
  - Include: problem framing, research, solution, metrics, learnings
  - Consider embedding Figma prototypes via iframe

- [ ] **Resume PDF** — place your actual resume at `public/Thanushree_Resume_PM.pdf`
  - Currently linked in the navbar and contact section
  - Make sure it's the PM-focused version, not the engineering CV

---

## Deployment

- [ ] Push project to a GitHub repo (`thanushree-portfolio`)
- [ ] Connect repo to Vercel (vercel.com → Import Project)
- [ ] Set custom domain (e.g. `thanushree.dev` or `thanushreeR.com`) via Vercel dashboard
- [ ] Add `ANTHROPIC_API_KEY` to Vercel environment variables (when chatbot is ready)

---

## Polish (nice-to-have, do last)

- [ ] Add Open Graph image for link previews (1200×630px)
- [ ] Mobile nav — collapse links into a hamburger menu on small screens
- [ ] Add `sitemap.xml` and `robots.txt` for SEO
- [ ] Favicon — use initials "TR" or a simple monogram
- [ ] Subtle scroll progress indicator in the navbar
