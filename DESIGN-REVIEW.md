# VEWF | Website design review

## Assessment

The earlier release served as a public information site. Its typography and navigation worked across small and large screens, but the homepage carried more visual detail than most inner pages. Repetition made it harder to distinguish one proposal from another. The programme wheel required visitors to discover that vertical scrolling moved it. A high-end commission also needs accountable publishing, accessible content and evidence of dependable service delivery. Those last areas still require operational work. A dollar value cannot be inferred from screenshots.

## What changed

| Benchmark | Earlier experience | Revised experience | Check |
|---|---|---|---|
| Narrative opening, informed by [Bangui](https://bangui-loubliee.advent.is/#homepage) | Wide school view, small figures, duplicate thumbnails | Original portrait and a stable slogan with supporting scenes controlled by touch or keyboard. The courtyard is part of the story below. | Switch the three scenes and read both primary links without waiting for a clip. |
| Interaction and depth, informed by [POWA](https://powa.snp.agency/) | Wheel tied to scrolling and buttons | Eight panels respond to drag, click, keyboard-accessible controls and scrolling. Corresponding descriptions and links update together. | Open the programme at each stop. Reduced motion keeps the plain directory links. |
| Readable typography | Repeated oversized headings and undifferentiated text | Bricolage for headings, Fraunces for emphasis and Public Sans for reading. Programme and project pages use different cover structures. | Compare a project and its parent programme on a phone. |
| Clear project status | Repeated generic photographs and a single promoted pilot | Six individually illustrated proposals. Directory, project, related content and measurement pages share the artwork. Each project identifies the images as generated. | Confirm the proposal, intended audience, planned activities, measurement and enquiry links. |
| Practical value | PDF links required opening each file | Six previews from the actual sheets, topic filtering, an enlarged reader and equivalent HTML. | Find a school cost planner on mobile, read it online and download the PDF. |
| Participation | Dense rows of enquiry links | Separate invitation routes, labelled official channels, contact copy controls and local time. | Verify the recipient and subject in each email action. A click does not establish receipt. |
| Trust | Generic sharing metadata and repeated imagery | Canonical and social metadata, credit notes, three proposed SDG links with measurement questions, and factual availability labels. | Inspect a shared link and review the credit page. |

## Source decisions

- The original website brief informs the foundation’s purpose. The developer handoff defines evidence, privacy, approval and usability requirements.
- Edition 3 pages 1–11 govern the public slogan, contact details, About and the eight programmes. Personal history, Director message and portraits still await approval. The Board oversight paragraph is public.
- Pages 12–26 supply programme and project language. The six proposed initiatives remain upcoming. Girls Can Thrive is a mentoring activity in The Girl Child.
- Pages 27–37 supply the three foundation posts, six attributed news summaries, worksheet originals and letter preview. The ability to subscribe depends on confirmation, unsubscribe and sender setup.
- The companion’s 70 features have separate readiness requirements. See [release register](RELEASE.md). No live intake, money collection, private reporting, accounts or staff dashboard is represented as working.

## Verification and remaining checks

The release was exercised in Chromium at 320, 375, 768, 1024 and 1440 CSS pixels. Static links and fragment targets were checked. The eight programme selections, drag navigation, topic filters, search, newsletter reading controls and six worksheet downloads were exercised separately. The automated axe-core 4.10.3 mobile scan covered 31 rendered pages at 390 CSS pixels with reduced motion. It found a small credit link, which was enlarged and retested.

Run `npm run build:vercel` and `node src/check-release.mjs` to repeat the static checks. These checks cannot certify WCAG compliance or verify staff response times. Before institutional sign-off, test with assistive technology and representative visitors, measure real mobile performance, confirm approved media and legal text, and complete the staff and service readiness checks. Metadata is prepared for sharing. Search engine indexing remains disabled pending launch approval.
