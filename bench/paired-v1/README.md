# Does Chaff help smaller models design a better screen?

The paired study asks the same model to redesign the same working interface twice, once with the GitHub guide and once with the brief alone. The [frozen protocol](protocol.json) specifies the three briefs, tested guide revision, viewport widths and scoring criteria.

## Coverage

| Client and model | Observed status |
| --- | --- |
| Codex, GPT-5.6 Luna, low | Ferry baseline attempted. The bundled client could not open a workspace shell or inspect the starter. |
| Codex, GPT-6 Luna, low | Ferry baseline attempted. Shell and browser inspection failed. The starter remained unchanged. |
| Antigravity, Gemini 3.8 Flash, low | Pending a session with verified model selection. |
| Antigravity, Gemini 4 Hydrogen | Pending a session with verified model selection. |

These initial attempts provide no paired visual result. The [earlier print-booking trial](../trials/print-booking/) documents a separate guided test with screenshots.

## Reproduce one pair

Use fresh directories outside the Chaff checkout, in a location without inherited agent instructions. Run the following commands from this directory, substituting two new paths:

```sh
python prepare.py ferry baseline /path/to/new/baseline
python prepare.py ferry guide /path/to/new/guide
```

Open each starter in its own empty agent session and give it the prompt printed by the command. Retain the model ID, host, effort, prompt, elapsed time, original and final HTML, and tool failures. Use the same tools and 20-minute limit for both conditions. Alternate the starting condition across repetitions and keep incomplete attempts in the record.

Capture both pages at 320, 390 and 1440 CSS pixels. Exercise selection and confirmation with pointer and keyboard, inspect overflow and check the supplied brand colors. Randomize captures and hide the model and condition for visual review. Publish per-model wins, ties, losses, functional passes and missing runs with raw counts. Use the middle-ranked completed pair by improvement for the cover image, breaking ties by run ID.
