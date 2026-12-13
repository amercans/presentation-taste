# presentation-taste

A skill that teaches an AI agent to art-direct a presentation, not just fill slides.

Most generated presentations fail the same way: every slide is a title, three icons and three paragraphs. The type is fine, the colours are fine, and nobody remembers any of it. This skill is about the decisions that come before layout — what each slide should do, when the content deserves a diagram instead of bullets, where the eye should rest — and the discipline that makes a presentation look like one careful person made it.

## See it

Every pair below is the same content from a fictional water utility, built twice. The slides are real PowerPoint files, rendered in PowerPoint. Source: [`examples/larkfield-water/source/`](examples/larkfield-water/source/).

**Rhythm.** Six slides in one form read as one long slide. The same story with a photo, a number, a divider and a strip gives the eye somewhere to rest.

![Rhythm](images/rhythm.jpg)

**Give content its shape.** A sequence in time is a timeline, not a list.

![Shape](images/shape.png)

**One big number.** Five small figures compete. One carries the slide; the rest can wait.

![Number](images/number.png)

**Text on photos.** No translucent box. Tone the whole photo and let the text sit on it.

![Photo](images/photo.jpg)

**Honest charts.** A share of readings and a share of residents answer different questions. They do not belong on one axis.

![Honest chart](images/honest-chart.png)

**Headlines say something.** "Results" is a label. The finding is the headline.

![Headline](images/headline.png)

**Steps with images.** Three bullets become three steps you can see, with photos toned to the brand colour.

![Strip](images/strip.jpg)

**One grid.** Two neighbouring slides laid on top of each other. Before, every card moves. After, nothing does.

![Grid](images/grid.png)

## What's inside

| File | What it is |
|---|---|
| `SKILL.md` | The workflow: read the brand, plan, build, look, then show. |
| `principles.md` | The taste: rhythm, shape, numbers, colour, type, photos, consistency, honesty. |
| `checklist.md` | What to look at on the rendered slides before anyone else sees them. |
| `your-brand/` | Empty slots for your logo, colours, font, photos, past presentations and audience. |
| `examples/larkfield-water/` | A fictional brand, filled in, with an example plan and the source of every image above. |

## How to use it

1. Copy this folder into your agent's skills directory (for Claude Code: `~/.claude/skills/presentation-taste/`).
2. Fill `your-brand/`. Leave a slot empty if you do not have it; the skill will ask instead of guessing.
3. Ask for a presentation. You will get a plan first. Change it until it is right, then let it build.

## What it will not do

- Draw or generate a logo.
- Invent a number, a source, a quote or a name.
- Use a stock photo where you gave it a real one.
- Shrink type to make text fit.

## Principles in one breath

Give the eye somewhere to rest every few slides. If the content has a shape, show the shape. One big number beats five small ones. One font, one main colour, one grid. Never a translucent box over a photo. Your best past presentation outranks any default. A visible gap is better than a convincing fake.

## License

MIT
