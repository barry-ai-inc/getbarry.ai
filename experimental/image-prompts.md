# Barry image set: prompts

These are ready to generate with OpenAI's image model (gpt-image), either directly or through Higgsfield.

## Shared style (append to every prompt)

> Photorealistic documentary interview still, shot on a full-frame camera with an 85mm lens at f/2. Warm natural window light, soft shadows, shallow depth of field. Real skin texture and natural, unretouched faces. Modern corporate office in warm neutral tones (paper white, oak, terracotta). Calm, candid expression; the subject is not looking at the camera. No readable text on screens, no logos, no watermarks.

Generate at 1536×1024 (landscape) unless marked portrait. Save as `assets/art/<file>.webp` (`cwebp -q 80 -resize 1600 0`).

## Steps 1–7 (How Barry works cards)

| File | Step | Prompt |
|---|---|---|
| `step-1.webp` | Observe | A customer service specialist in her 30s working at a laptop with a headset around her neck, switching between apps, in an open-plan office in morning light. Medium close-up from the side. |
| `step-2.webp` | Blueprint | A finance director in his 50s with grey hair and rolled sleeves, reviewing a roadmap on a large wall screen with a younger colleague in a glass meeting room. Over-the-shoulder shot. |
| `step-3.webp` | Process Intelligence | An operations lead in her 40s at a whiteboard covered in sticky notes and arrows, mapping a workflow, mid-gesture. Sunlit loft office. |
| `step-4.webp` | Knowledge Base | A team lead in his 30s walking a new hire through a procedure on a laptop at a shared desk, both leaning in. Friendly, focused. |
| `step-5.webp` | RL Environments | A machine-learning engineer in her late 20s at dual monitors in the evening, warm desk lamp, city lights through the window behind. Close-up, three-quarter profile. |
| `step-6.webp` | Rollout forecast | Three leaders around a meeting table looking at a chart on a tablet, one pointing, coffee cups on the table. Late-afternoon light. |
| `step-7.webp` | Agents and approvals | A compliance officer in his 40s with glasses reviewing an activity log on a tablet, standing by a tall window. Close-up portrait, thoughtful. |

## Replacing repeats

`p-ops`, `p-finance` and `p-eng` each appear 3–4 times across the site. These shots replace the repeats:

| File | Used in | Prompt |
|---|---|---|
| `p-ops-2.webp` (portrait) | For employers photo | An operations director in her 50s, close-up interview portrait, seated in a sunlit office above the city, mid-sentence. |
| `p-eng-2.webp` (portrait) | For employees photo | A software engineer in his 30s, close-up interview portrait in a warm evening office, thinking before answering. |
| `menu-blueprint.webp` | Platform menu: Blueprint | A CFO in her 40s, tight head-and-shoulders portrait, warm light, a soft-focus boardroom behind. |
| `menu-process.webp` | Platform menu: Process Intelligence | An operations analyst in his 30s, tight portrait, a soft-focus whiteboard behind. |
| `menu-environments.webp` | Platform menu: RL Environments | An ML engineer in her 30s, tight portrait lit by monitor glow and a desk lamp. |
| `menu-agents.webp` | Platform menu: Agents | A compliance lead in his 50s, tight portrait by a window, calm expression. |

All people are generated and illustrative. Label them as such on the site.
