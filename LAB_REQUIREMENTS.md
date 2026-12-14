# Labs 8–12: requirements and implementation map

These are assignment requirements extracted from the five supplied PDFs, not permission to publish or submit work. Website features are implemented locally. GitHub commits/push, live GitHub Pages verification and the lecturer demonstration remain separate submission steps.

## How the CV and assignments fit together

- The CV describes Adomas Šablovski's VILNIUS TECH (VGTU) AI systems studies, 2025–2029 (expected), confidential client website/webshop/SEO work, video-context RAG project, and ongoing joint research on Lithuanian grammatical cases in LLMs using activation patching. ROCm is a current interest.
- The client is unnamed. No client brand, private URL, commercial results, finished paper, degree or proficiency score has been invented.
- The MATLAB gallery is evidence of coursework. Required media are expandable service examples with author credits.
- Prices are explicitly classroom examples, not an actual quote.
- The skill board is an interactive project demo. Its ranks are not claims about Adomas's professional qualifications.
- The contact form demonstrates local validation and feedback. It does not send email. Public contact details have not yet been provided.
- CV printing hides services, contact demo and skill board. The normal website still contains those required sections.

## Common requirements in every PDF

- Complete tasks sequentially; demonstrate and explain completed work to the lecturer.
- Mandatory part: up to 6 points if on time; optional part: up to 4 points if on time.
- The documents specify 5 and 2 points respectively for late completion.
- Save changes as GitHub commits, upload to the repository and demonstrate the published `github_username.github.io` website.
- Implementation is not a guarantee of a grade; timing, explanation and submission are assessed separately.

## Lab 8 — HTML elements

Source: `HTML_LD8.pdf`, pages 1–2.

| Part | Requirement | Local implementation |
| --- | --- | --- |
| Mandatory | Resume/experience with at least 3 education or experience entries | `index.html#studijos`: studies, client work, research, CV project, MATLAB coursework |
| Mandatory | At least 3 MATLAB graphs from labs 3–4, with titles and descriptions | `#darbai`: three original LD4 images and captions |
| Mandatory | Services table of 4 rows × 3 columns, including header + at least 3 entries | `#paslaugos`: service, description, price |
| Mandatory | Unordered list of at least 3 relevant technologies/tools | HTML, CSS, MATLAB |
| Mandatory | Ordered list of at least 3 stages for the first service | Three website creation stages |
| Mandatory | Nested list with at least 2 items | Two items nested under HTML |
| Mandatory | Images in `assets/img`, preserved proportions and meaningful alt text | Hero, MATLAB plots and avatars |
| Mandatory | Replace template/demo filler with relevant CV content; orderly layout | Personalized single-page CV; old page URLs redirect to sections |
| Optional | Downloaded media in `assets/media` | `typing.mp4`, `clock-ticking.mp3` |
| Optional | `<video>` using the specified Pexels typing clip | Expandable service example, native controls |
| Optional | `<iframe>` using the embed URL for YouTube ID `BoUVIhtqjAw` | Expandable technology resource |
| Optional | `<audio>` using the specified Pixabay one-minute quartz clock clip | Expandable service example, native controls |
| Optional | Verify visibility and media operation in a browser | Local video/audio played with advancing timestamps and paused when the example closed; durations 12.12 s and 60.34 s. YouTube needs a final playback check |

Specified sources:

- https://www.pexels.com/video/person-is-typing-using-computer-keyboard-7534244/
- https://www.youtube.com/watch?v=BoUVIhtqjAw
- https://pixabay.com/sound-effects/quartz-clock-ticking-one-minute-253102/

## Lab 9 — CSS

Source: `HTML_LD9.pdf`, pages 1–2.

| Part | Requirement | Local implementation |
| --- | --- | --- |
| Mandatory | Create `assets/css/custom.css`, loaded after template `main.css` | Both linked in that order; original template retained |
| Mandatory | New font family, styles for h1–h6 and paragraphs, visibly different from template | Segoe UI/system font, new type scale and green/ink palette |
| Mandatory | New button appearance including `:hover` and `:active`; new links | Custom button, link and interaction rules |
| Mandatory | Change margin/padding in About, Experience and Portfolio | Dedicated section and content spacing |
| Mandatory | Improve section content borders, corners or shadows | Project cards, education blocks, gallery, form, board |
| Mandatory | Two additional different components, at least 3 CSS properties each, distinct from typography/button/section edits | Navigation: background, spacing, border, shadow. Existing LD8 media players: border, corner radius and shadow. XP track also receives custom styles |
| Mandatory | Readable contrast and orderly layout | Dark text, visible focus, responsive layouts |
| Optional | Style ordered and unordered lists using pseudo-elements or counters | `::before` markers and CSS `counter(steps)` |
| Optional | Separate nested-list appearance | Border, indentation and smaller text |
| Optional | Distinct table header and zebra rows or hover effect | Dark green header, alternating rows and hover |
| Optional | Equal table-cell padding and centered content | Shared th/td rules including mobile override |

## Lab 10 — CSS graphics and animation

Source: `HTML_LD10.pdf`, pages 1–2. All new animations are in `custom.css`.

| Part | Requirement | Local implementation |
| --- | --- | --- |
| Mandatory | At least 2 new `@keyframes` animations, not template animations | `float-shape`, `cv-spin`, `heading-accent`, `service-gradient` |
| Mandatory | At least one animation with 4+ states changing 2+ properties | `float-shape`: 0%, 30%, 60%, 100%; transform and opacity |
| Mandatory | CSS-only decorative loading indicator in Services | `.css-loader`, not a blocking page loader |
| Mandatory | Main section headings decorated with both `::before` and `::after`, animated via keyframes, no extra decoration markup | Animated heading accents |
| Mandatory | Animations fit the CV without covering content or breaking functions | Small decorations outside text; reduced-motion support |
| Optional | Animated gradient background in Services | `.services-section` with `service-gradient` |
| Optional | At least 2 animated CSS shapes in About | Border circle and CSS triangle with floating/rotation/scaling |

## Lab 11 — JavaScript form

Source: `HTML_LD11.pdf`, pages 1–2. All form JavaScript is in `assets/js/custom.js`.

| Part | Requirement | Local implementation |
| --- | --- | --- |
| Mandatory | New `custom.js`; all lab JS changes there | Loaded after pre-existing navigation script |
| Mandatory | Contact form: first name, surname, email, phone, address, 3 ratings (1–10), Send | `#kontaktai`, eight required fields and `Siųsti` |
| Mandatory | Consistent form spacing, alignment and visual style | Responsive grid and labeled fields |
| Mandatory | Prevent default submission/page reload | `event.preventDefault()` |
| Mandatory | Collect every field in a JavaScript object and log it | `Object.fromEntries`, `console.log` |
| Mandatory | Display all object values below the form with field labels | Safe text-node summary |
| Mandatory | Show three-rating average as `FirstName LastName: average` | Two-decimal average |
| Mandatory | Send disabled until all required fields are filled | Disabled initially; validity controls enablement |
| Optional | Live checks: required fields, email, letters-only names, ratings 1–10; keep Send disabled on any error | Unicode-letter validation, format/range checks, inline errors and `aria-invalid` |
| Optional | Phone digit input, automatic separators, length limit, final `+370 6xx xxxxx` | Formatter strips non-digits, limits national portion to 8 and validates mobile prefix |
| Optional | Clear button resets all inputs, results, average and errors without reload | `Išvalyti`, native reset with UI cleanup |

The lab does **not** require an email backend or sending a message to the CV owner. The demo explicitly explains its local behavior. Form data is not written to localStorage.

## Lab 12 — Skill progress module

Source: `HTML_LD12.pdf`, pages 1–3.

| Part | Requirement | Local implementation |
| --- | --- | --- |
| Mandatory | New section linked from navigation | `#pazanga`, “Pažangos lenta” |
| Mandatory | JS array of 6–8 profession-relevant skill objects with name, status, XP | 8 skills; HTML, CSS, JavaScript, SEO, MATLAB, RAG, ROCm, activation patching |
| Mandatory | 3 states: Planuojama, Mokomasi, Atlikta | 3 labeled columns |
| Mandatory | Each skill 20–80 XP; total at least 300 | 30 + 40 + 50 + 30 + 40 + 70 + 60 + 80 = 400 XP |
| Mandatory | Cards dynamically generated in JS, displaying name and XP | `renderSkills`; no static card markup |
| Mandatory | Any card can move to any state without reload | Accessible native select on every card |
| Mandatory | Only Atlikta counts toward XP; reverting removes XP | `calculateProgress` derives totals from current states |
| Mandatory | Four levels/ranks; automatically update upward and downward | See thresholds below |
| Mandatory | Show total XP, current level and rank | Progress summary |
| Mandatory | Progress bar relative to current level's start and next threshold; level 4 full | 100 XP = (100−50)/(150−50) = 50%; level 4 = 100% |
| Mandatory | Dynamic total skills, completed skills and completion percentage | 8 / completed / percentage |
| Mandatory | Four SVG versions of the same character from the provided generator, visibly different by level, in `assets/img` | `level-1.svg` through `level-4.svg`, exported from https://avataaars2.com/ |
| Mandatory | Switch avatar with JS if/else, including downgrade | `updateAvatar` |
| Mandatory | At least 3 distinct JS functions | Rendering, calculation, avatar, achievements, save/restore, status change |
| Mandatory | Readable module consistent with CV style | Responsive board and accessible state controls |
| Optional | Automatically save states to localStorage and restore on reload; use defaults when absent | Versioned storage key, validated saved statuses, fallback when storage unavailable/corrupt |
| Optional | “Įgūdžių atradėjas”: at least 1 completed | Achievement always visible, locked/unlocked states |
| Optional | “Įgūdžių meistras”: at least 4 completed | Same |
| Optional | “Įgūdžių ekspertas”: reach level 4 | Same |
| Optional | All achievements visible initially; distinct locked/unlocked look; relock when conditions no longer hold | Recomputed from current progress, no permanent unlock flag |

| Level | XP | Required rank |
| --- | --- | --- |
| 1 | 0–49 | Pradedantysis |
| 2 | 50–149 | Praktikantas |
| 3 | 150–299 | Specialistas |
| 4 | 300+ | Profesionalas |

Avatar export hashes from the specified generator: `07u005056402213`, `07u0050543022c3`, `07u3050528052a3`, `07u4050508052a3`. Same hair, skin and character; clothing, expression and accessories change. Artwork: Avataaars / Pablo Stanley; customizer: @gschoppe/avataaars. These are demonstration characters, not portraits of Adomas.

## Demonstration and verification

1. Open `index.html` with a local server or VS Code Live Server. Check the CV and three MATLAB plots.
2. Open both expandable Services media examples. Play/pause local video and audio; check the required YouTube embed on the final hosted origin.
3. Show `main.css` followed by `custom.css`, the styled lists/table and new keyframes. Reduced-motion preferences intentionally disable animations.
4. In the form, try a name containing digits, a malformed email, and rating 11: errors appear and Send stays disabled. Use fictional valid data and ratings 10, 9, 8: average is 9.00. Show the object in DevTools console. Clear the form.
5. On the initial board mark HTML (30 XP) and RAG (70 XP) complete: 100 XP, level 2, 50% progress. Add JavaScript (50): level 3 at 150 XP. Add activation patching (80), CSS (40), SEO (30): level 4 at 300 XP and all achievements unlocked.
6. Reload: progress remains. Move SEO out of Atlikta: 270 XP, level 3, 80% progress; expert achievement locks again and avatar downgrades. Reset the board when finished.
7. Run `node --test tests/logic.test.cjs` for threshold, reverse-progress, phone and validation tests.

Browser checks performed: desktop 1440px and mobile 390px layout, no horizontal overflow, mobile menu closes on navigation, images load, form validation/output/reset, 100/150/300 XP behavior, downgrade to 270 XP, avatar change, achievements and reload persistence. Local video/audio played with advancing timestamps and paused on closing their example. No browser console errors were observed. All 5 Node tests passed, including exact XP boundaries. YouTube playback and the final published origin still need verification.

## Remaining submission steps

- Commit the intended website files and push them to the correct GitHub repository. Existing uncommitted work was preserved; this task did not commit or push it.
- Check GitHub Pages settings and test the actual published URL, including the externally hosted YouTube embed.
- Demonstrate and explain each lab to the lecturer. No lab submission or grade is claimed by this checklist.
- Optional CV finishing detail: add the owner's approved public email/profile links when available. These are not needed for the local lab form behavior.
