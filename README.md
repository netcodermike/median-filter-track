# Median Filter Track

Remove short impulse spikes with a centered rolling median and report sample changes.

![Sample run from Median Filter Track](docs/demo.webp)

## Run

Install Node.js 22 or newer. Run these commands from the repository root.

```sh
node app.mjs sample.json
```

Replace `sample.json` with a JSON file following the same structure. The app prints a JSON report to standard output.

Use an odd positive window. Near the edges the window is clipped to available samples. Even clipped windows use the mean of their two middle values. The tool smooths samples without changing their count.

## Verify

Run `python check.py` with Python 3.11 or newer after the build step when applicable. The check verifies the bundled scenario and confirms that an invalid input returns an error.

## Report field `peakChangeIndex`

Identifies the first largest absolute correction by zero-based index, or null if unchanged. Input files can use UTF-8 with or without a byte order mark.
