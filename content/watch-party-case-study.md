---
title: "Watch Party"
slug: watch-party
tagline: "Talk about every episode with your friends, without getting spoiled."
summary: "A group TV discussion app with spoiler protection. Team research, then my individual redesign: every usability finding addressed, a full visual direction, and an interactive prototype."
role: "UX Designer (individual redesign of a team project)"
team: "Team of 4 for research and the first prototype; redesign and visual direction solo"
timeline: "Sep to Dec 2026"
context: "UofT iSchool · INF1611 Interaction Design"
tools: ["Figma", "Figma AI", "Colour Contrast Analyser", "Claude"]
prototype_url: "https://www.figma.com/proto/mAmAL0VrC7tI2tcORTDhVa/INF1611_PRA5102_A6_JuanManuelSirtori_FinalPrototype_2026-12-15?node-id=3-8618"
cover_image: "/images/watch-party/cover.webp"
folder_thumbnail: "/images/watch-party/folder-thumb.webp"
---

<!--
NOTES FOR THE BUILD SESSION (not part of the page copy)

1. Components this page uses. Build them once, reuse anywhere:
   - <SpoilerBlur>: blurs its children and shows a pill button "Tap to see spoiler"
     (eye-slash icon). Click reveals with a short fade. Keyboard accessible
     (button, aria-expanded). Respects prefers-reduced-motion (no fade).
     Styling: pill with 2px ink border (#14121F), white fill, uppercase label.
   - <BeforeAfter before="" after="" />: draggable slider between two images
     of the same size. Fallback on mobile: images stacked with "Before" / "After" labels.
   - <Stat value="" label="" />: big number + short label, three in a row on desktop.
   - <Callout>: yellow (#FFE600) box with ink text, 3px ink border, 4px hard shadow.
   - No <WatchedToggle>: revealing all spoilers at once contradicts the page's own
     message ("Peeking is not watching"; revealing one leaves the rest hidden).
     Each <SpoilerBlur> reveals on its own.

2. Accent styling for this case study (from the project's own style tile, "Comic Multiverse"):
   - Background #FFF8E7, ink #14121F, secondary text #3B3550, accent #1F3FBF, caution #FFE600
   - Headings: Chakra Petch (700). Body: Archivo (400/600). Both on Google Fonts.
   - Cards: 3px ink border + hard shadow (6px 6px 0 #14121F, no blur).
   Only use these inside this case study if the portfolio allows per-project theming.
   Otherwise keep the site's own styles and use the yellow only for <Callout>.

3. Images: see the ASSET LIST at the bottom. Filenames match the paths used below.

4. Copyright: show posters and stills are real. Keep the credit line in the footer of the page.
-->

# Watch Party

**Talk about every episode with your friends, without getting spoiled.**

Friends rarely watch a show at the same pace. One message in the group chat can ruin an episode, so people either stop talking or stop reading. Watch Party gives each episode its own discussion and hides spoilers from anyone who hasn’t watched yet.

![Three final screens: Home, Group Page and Episode Discussion](/images/watch-party/hero-3-screens.webp "1820x1226 priority")

| Role | Team | Timeline | Tools |
|---|---|---|---|
| UX Designer | Team of 4 for research, solo redesign | Sep to Dec 2026 | Figma, Figma AI, Colour Contrast Analyser, Claude |

---

## The problem

How might we let a friend group talk about each episode without anyone getting spoiled?

We started with 8 interviews with people who watch shows with friends. What we heard:

- **TV is what friends talk about.** 6 of 8 said sharing shows, or comparing opinions about them, is the substance of how they stay in touch.
- **It happens in group chats.** 5 of 8 keep up with friends by sharing content in group chats or on social media, mostly in private, with people they know.
- **Watching together is optional.** Some watch with friends, others watch alone and talk later. One said episode references are “built into our conversations,” even though they never watch together.

Watching at different times and talking in the same group chat is exactly where spoilers happen.

<!-- Source: "1611-Research Focused Analysis.xlsx", SUMMARY column (counts) and P4 (quote).
     Interviews don't mention spoilers directly; the last line is our framing. If the team
     had direct spoiler evidence (survey, secondary research), cite it here instead. -->

From those interviews we built two personas:

- **Sam, the super fan.** Watches on release day and wants to talk about every detail right away.
- **Kai, the connector.** Watches to stay close to friends, often days behind, and wants in on the conversation without the risk.

Sam wants to talk now. Kai wants to talk later. The app has to work for both in the same thread.

---

## What I did, and what the team did

Research and the first prototype were team work. I co-wrote the interview script and screener, ran 2 of our 8 interviews, designed the Show List and Episode List screens, built much of the clickable prototype, and ran 2 of our 8 usability tests.

Then I took the prototype on my own. I decided which findings to fix, how to fix them, and the visual direction. Where the team had already recommended a fix, I say so.

Participants P1 to P8 are interviewees; P9 to P16 are usability test participants. I moderated P11 and P12.

<Stat value="8" label="usability tests" />
<Stat value="6" label="findings" />
<Stat value="6" label="addressed in the redesign" />

| Finding from testing | Participants | Fixed in |
|---|---|---|
| Couldn’t see whether the group had watched the episode | P12 | The insight |
| Didn’t see why a post needed hiding | P12 | The insight |
| Group chat took too much space and felt risky | P13, P14 | Decision 1 |
| URL field was unclear | P9, P10 | Decision 2 |
| Private toggle was unclear | P10, P12 | Decision 2 |
| Draft and Post looked equally important | P11 | Decision 2 |

<!-- Source: "Consolidated Findings" sheet of the team's study spreadsheet (findings 1-6).
     The sheet credits "group's watch progress" to P11, but the session notes show P12 said it
     (column "Participant ID 12", worst-thing #1). Confirm against the P12 recording. -->
<!-- Raw spreadsheet stays out of the repo (.gitignore): it has participant details and recording/consent links. -->

Decision 3 came from a class critique, not from testing.

---

## The insight that changed the design

In one of the sessions I moderated, P12 asked to see whether the group had watched the episode, not just their own progress, “so that way I know if I post something that I can put a spoiler or not.” The same participant didn’t see why a post inside the episode 4 discussion would need hiding at all. In the prototype, every member had the same tag, and the only difference was a lighter grey.

Both comments had the same root: the app hid spoilers, but it never said **from whom**.

So I made the group’s progress the first thing you see. Members split into Watched and Not Watched, with avatars and names. And when you post, a “Contains spoilers” checkbox (on by default) tells you exactly who won’t see it: “Hidden from Jon, S1D.”

<BeforeAfter
  before="/images/watch-party/progress-before.webp"
  after="/images/watch-party/progress-after.webp"
  size="804x1748"
  alt="Episode discussion before and after: identical member tags replaced by Watched and Not Watched groups"
/>

---

## Three more decisions

### 1. The shows come first, the chat moves down

**What testing showed.** P13 and P14 wanted less emphasis on the group chat. It sat at the top of the Group Page and took half the screen. P13 also worried she’d see spoilers there.

**What I changed.** What We’re Watching moved to the top. The chat became a compact preview of the last three messages, with an “Open chat” link.

**Why.** People open a group to catch up on a show. Less chat on screen also means fewer chances to run into a spoiler. The team had recommended this after testing; I kept the recommendation and designed the compact preview.

<BeforeAfter
  before="/images/watch-party/chat-before.webp"
  after="/images/watch-party/chat-after.webp"
  size="804x1748"
  alt="Group Page before and after: the chat moved below What We’re Watching"
/>

### 2. A post form with fewer choices

**What testing showed.** P9 and P10 didn’t know what the URL field was for. P10 and P12 couldn’t tell what the Private toggle did. P11 clicked both Draft and Post.

**What I changed.** I removed the URL field and the Private toggle. Links can still go in the text. Post became the main button, with Save draft as an outlined button below it.

**Why.** Every field on a post form is a decision. Each one I removed was a decision nobody could explain.

<BeforeAfter
  before="/images/watch-party/form-before.webp"
  after="/images/watch-party/form-after.webp"
  size="804x1748"
  alt="Post form before and after: URL and Private removed, Contains spoilers added"
/>

### 3. Peeking is not watching

**What feedback showed.** In a class critique, someone pointed out that tapping a blurred post revealed it right away. Curiosity could spoil you by accident.

**What I changed.** Tapping a spoiler now opens a short sheet: “See spoiler?” Revealing one post keeps you in Not Watched, and every other spoiler stays hidden. Marking the episode as watched is a separate action, and it has an Undo.

**Why.** Peeking at one post and finishing the episode are different things, so the interface treats them differently.

<Video
  src="/images/watch-party/peek-flow.mp4"
  poster="/images/watch-party/peek-flow-poster.webp"
  size="354x770"
  alt="The core interaction: Not watched, then the See spoiler sheet, then Watched"
/>

<SpoilerBlur>
Try it: this is the same mechanic, on this page. You just chose to see a spoiler, and nothing else on the page changed.
</SpoilerBlur>

---

## Finding a visual direction

I explored five style tiles, each applied to the same two real screens, and scored them from 1 to 5 against our personas: fit for Sam and Kai, spoiler clarity, readability, accessibility, and how different it felt from Reddit or Discord.

<Gallery
  strip="/images/watch-party/tiles-5.webp"
  stripSize="3740x675"
  itemSize="700x595"
  images="/images/watch-party/tile-1.webp, /images/watch-party/tile-2.webp, /images/watch-party/tile-3.webp, /images/watch-party/tile-4.webp, /images/watch-party/tile-5.webp"
  captions="Couch Club|Fan Mode|Safe Space|Comic Multiverse|Neon City"
  alt="Five style tiles: Couch Club, Fan Mode, Safe Space, Comic Multiverse, Neon City"
/>

Comic Multiverse won with 23 out of 25. I took its headings font, Chakra Petch, from Neon City.

The style isn’t just decoration. Every part of it has a job:

- **A hard shadow means you can press it.** A locked episode has no shadow.
- **Yellow means caution**, and it only appears on hidden spoilers.
- **Body text stays neutral** (Archivo), so long threads are easy to read.

<Callout>
1 spoiler hidden
</Callout>

![The Comic Multiverse style tile](/images/watch-party/tile-comic.webp "1440x1224")

---

## Testing the style against real content

After a review with my professor, I filled every placeholder with real posters and tested the style with very different moods: dark dramas like Severance and The Pitt next to a bright cartoon like X-Men ’97. The ink outline and hard shadow frame both the same way.

![Home screen with Stranger Things, Grey’s Anatomy, X-Men ’97 and Prison Break](/images/watch-party/stress-test-home.webp "804x1748")

I also raised every small text to a 12px minimum and set posts at 15px with 1.5 line spacing.

<!-- Contrast computed with the WCAG 2.x formula on the palette's text/background pairs
     (ink, secondary, accent on cream, white and yellow; white on accent). Lowest: accent
     #1F3FBF on cream #FFF8E7 = 7.87:1. VERIFY: if any other text colour exists in the final
     screens (e.g. greys on locked episodes, text over posters), check those pairs too. -->
<Stat value="7.9:1" label="lowest text contrast in the palette; every pair passes WCAG AAA" />
<Stat value="2 → 0" label="severity 3 issues after my heuristic review" />
<Stat value="21" label="screens, golden path fully interactive" />

No state relies on colour alone. Spoilers use an icon, a label and blur. Locked episodes use a lock and text.

[Try the prototype in Figma →](https://www.figma.com/proto/mAmAL0VrC7tI2tcORTDhVa/INF1611_PRA5102_A6_JuanManuelSirtori_FinalPrototype_2026-12-15?node-id=3-8618)

---

## What I learned

- **Read data in context.** Our research said “people share links,” and that was true. But they shared them to recommend a show, not inside an episode discussion. The URL field was answering the wrong question.
- **Give the style a job.** An expressive style is easier to defend when every visual choice means something.
- **I’d test the redesign with users.** My final checks were a heuristic review and an accessibility audit. Next time I’d put the new version in front of Sam and Kai again, and I’d design the hard edge cases earlier, like spoilers inside the group chat.

---

<small>
I used Claude as a design collaborator for critique, options and Figma execution, and Figma AI for the illustrated avatars and group images. Research, testing, design decisions and final choices are mine.
Show artwork © its respective owners, used here for prototyping only.
</small>

<!--
ASSET LIST (all included in /images/watch-party/, exported at 2x as .webp)

cover.webp              1920x1080. Episode Discussion on ink background with a yellow hard shadow
folder-thumb.webp       600x600. Top of the Episode Discussion (title, Watched/Not Watched, spoiler chip)
hero-3-screens.webp     Home + Group Page + Episode Discussion, framed, on cream
progress-before.webp    Team prototype, Episode Discussion (804x1748)
progress-after.webp     Final, Episode Discussion Not watched (804x1748)
chat-before.webp        Group Page with the chat on top (804x1748)
chat-after.webp         Final Group Page (804x1748)
form-before.webp        Team prototype, post form (804x1748)
form-after.webp         Final, compose sheet (804x1748)
tiles-5.webp            The 5 style tiles in one strip
tile-1.webp ... tile-5.webp   The same tiles one by one, for a carousel if the strip is too wide on mobile
tile-comic.webp         The chosen Comic Multiverse tile, full size
stress-test-home.webp   Final Home with Stranger Things, Grey's Anatomy, X-Men '97 and Prison Break

VIDEO
peek-flow.mp4           354x770, 11 s, muted loop. One continuous Snipping Tool take (waits sped up 2x/4x): Not watched -> See spoiler sheet -> Revealed -> Watched (with Undo toast)
peek-flow-poster.webp   First frame; shown before playback and for reduced motion

Before/after pairs are the same size, so the slider lines up.
-->
