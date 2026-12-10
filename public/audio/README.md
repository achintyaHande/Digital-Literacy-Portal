# Pre-recorded Lesson Audio (Optional)

You can place pre-recorded MP3 files here so SeniorConnect plays clear human voice recordings instead of relying only on phone text-to-speech.

## Naming convention

`/public/audio/<lang>/<lessonId>-<step>.mp3`

- `<lang>`: `en`, `hi`, or `kn`
- `<lessonId>`: `calling`, `messaging`, `upi`, `fraud`, `settings`, `playstore`, `sos`, `medical`, `linkclicked`
- `<step>`: 1-based step number (`1`, `2`, `3`, ...)

### Examples
- `public/audio/en/calling-1.mp3`
- `public/audio/hi/fraud-2.mp3`
- `public/audio/kn/linkclicked-1.mp3`

## How fallback works
1. When a user taps **Listen** on a lesson step, `StepAudioButton` checks whether `/audio/<lang>/<lessonId>-<step>.mp3` exists and returns an `audio/*` response.
2. If the MP3 file exists, it plays directly (and is cached offline by the PWA service worker).
3. If the file does not exist (or fails to play), the app automatically falls back to the device's built-in Web Speech API text-to-speech at a slow `0.85` speaking rate.
