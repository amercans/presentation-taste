# presentation-taste

A skill that teaches an AI agent to art-direct a presentation, not just fill slides.

Most generated presentations fail the same way: every slide is a title, three icons and three paragraphs. The type is fine, the colours are fine, and nobody remembers any of it. This skill is about the decisions that come before layout — what each slide should do, when the content deserves a diagram instead of bullets, where the eye should rest — and the discipline that makes a presentation look like one careful person made it.

## What's inside

| File | What it is |
|---|---|
| `SKILL.md` | The workflow: read the brand, plan, build, look, then show. |
| `principles.md` | The taste: rhythm, shape, numbers, colour, type, photos, consistency, honesty. |
| `checklist.md` | What to look at on the rendered slides before anyone else sees them. |
| `your-brand/` | Empty slots for your logo, colours, font, photos, past presentations and audience. |
| `examples/larkfield-water/` | A fictional brand, filled in, with an example plan. |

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
