# Brain & Bump – e-learning knowledge clip

## The storyline

**Main message:** *Your brain isn't getting worse. It's getting ready.*

| Step | Question | Key message | Paper |
|---|---|---|---|
| 1. Pregnancy | Is my brain shrinking? Am I getting "dumb"? | Hormones reshape the brain (about 5% less grey matter). That's change, not damage. | Servin-Barthet et al., 2025 |
| 2. Birth | Why can I feel so emotional around birth? | Hormones and the brain chemicals made from them affect mood. Postpartum depression has a body side and is not your fault. | Osborne et al., 2025 |
| 3. After birth | Does my brain go back to normal? | The brain grows again for months, but not exactly back to how it was: it adapts to motherhood. | Servin-Barthet et al., 2025 + Losse et al., 2026 |

## Folder structure

```
index.html        → the page layout (sections)
css/style.css     → colours and design 
js/content.js     → All the text, questions, video links, thumbnails, sources 
js/main.js        → timeline and character logic
images/           → Mia (3 versions), the brain, the 3 video thumbnails
videos/           → the 3 clips (.mp4)
```

## How the Website Works
We custom-built this site using three core web technologies:

* **HTML (`index.html`) - The Structure:** Defines the layout of the page, including the headings, video players, timeline buttons, and scientific source list.
* **CSS (`css/style.css`) - The Visual Design:** Controls the colors, rounded cards, mobile responsiveness, and fonts. It also powers the walking animation when Mia moves along the timeline.
* **JavaScript (`js/content.js` & `js/main.js`) - The Interactivity:** Stores all the text, bullet points, and citations in one clean file (`content.js`) and updates the page automatically when a visitor clicks between **Pregnancy**, **Birth**, and **After birth**.

### Key Custom Features
* **Interactive Timeline:** Clicking a stage smoothly moves Mia along the progress bar and updates her illustration, video, and takeaway points without reloading the page.
* **Dynamic U-Curve Graph (SVG):** The brain grey-matter trajectory chart is drawn using a Scalable Vector Graphic (SVG).
* **Accessibility & Mobile Support:** The layout automatically adapts for phone screens and respects browser reduced motion settings for visitors sensitive to animation.


