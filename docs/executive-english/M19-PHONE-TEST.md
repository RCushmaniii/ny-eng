# M19 voice test on real phones (EE-021)

**Status: not run.** No row below has been filled from a real device. A desktop browser with a
simulated microphone was used to check the code paths (see [STATUS.md](./STATUS.md)), and that does
not count: phone browsers differ in exactly the places this test measures.

## What this test answers

Before any speech service is paid for, three questions need real answers:

1. Does recording start, stop and play back on the phones pilot learners actually carry?
2. How long does a learner wait between tapping **Start** and being able to speak?
3. Does the microphone switch off every time the learner stops, discards, leaves or locks the phone?

Nothing is uploaded in this test. The recording stays in the browser's memory and is discarded when
the page closes. The transcript and the follow-up question on the test screen are labelled
stand-ins, not a speech service.

## What you need

- The laptop that holds this repository, and a phone, both on the same Wi-Fi network.
- About 15 minutes per phone.
- A quiet room for one run and a noisy one (a café, a running fan) for another.

## Start the test server (laptop, PowerShell)

Go to the app folder.

```powershell
cd "C:\Users\Robert Cushman\Projects\ny-eng\apps\learn"
```

Install its packages. Only needed the first time.

```powershell
npm install
```

Start the server in phone mode. Phones refuse the microphone on plain `http`, so this mode serves
`https` with a certificate made on the spot.

```powershell
npm run dev:phone
```

The terminal prints a line that starts with `Network:` and looks like
`https://192.168.1.23:5180/`. That address, with `lab/m19` on the end, is what you type on the phone.

If Windows asks whether to let Node.js through the firewall, choose **Private networks** and
**Allow access**. Without it the phone cannot reach the laptop.

## On the phone

1. This screen is no longer linked from the app (2026-12-17): it shows a simulated transcript,
   which reads as "it did not hear me". Type its address by hand.
1. Open the browser under test and type the `Network:` address followed by `lab/m19`, for example
   `https://192.168.1.23:5180/lab/m19`.
2. The browser warns that the connection is not private, because the certificate was made on the
   laptop a moment ago. On Chrome tap **Advanced**, then **Proceed**. On Safari tap **Show
   Details**, then **visit this website**, then **Visit Website**.
3. Run the checks in the next section.
4. After each recording, scroll to **Measured on this device**, tap **Copy results** and paste the row into a message to yourself. Add the
   phone model, the operating system version and the browser version.

## Checks to run on each phone

Mark each one pass or fail in the second table below.

| # | Do this | Passes when |
| --- | --- | --- |
| 1 | Open the page and wait 10 seconds without touching anything | No microphone prompt appears, the page says **Microphone: off**, and the browser shows no recording indicator |
| 2 | Tap **Start recording**, allow the microphone, speak for about 20 seconds, tap **Stop recording** | A recording appears under **Your recording** and plays back clearly |
| 3 | Look at the browser's own microphone indicator after **Stop recording** | The indicator is gone within two seconds |
| 4 | Tap **Discard** | The recording disappears, the page says **Microphone: off**, and the indicator is gone |
| 5 | Record a full 60-second briefing | **WAV size (bytes)** reads close to 1,920,044 |
| 6 | Record again and keep talking past one minute | Recording stops by itself at 1:15 and says that is the limit |
| 7 | Tap **Start recording** and **Stop recording** within one second | A "too short" message appears with another try and the text option |
| 8 | Record five seconds with the microphone covered | A message says nothing could be heard, and no recording is kept |
| 9 | Start recording, then lock the phone or switch to another app, then come back | The page says **Recording interrupted**, nothing was kept, and the indicator is gone |
| 10 | Start recording, then take or place a phone call | Same as check 9, and the page does not freeze |
| 11 | Start recording, then tap **Today** at the top | The browser's microphone indicator goes away |
| 12 | In the browser's site settings, block the microphone, reload, tap **Start recording** | **Microphone access was not allowed** appears, and **Continue with text instead** still works |
| 13 | Tap **Continue with text instead**, type `Our margins fell seven percent.`, tap **Submit typed answer** | An **Unsupported claim** note appears and you stay on the same step |
| 14 | Replace it with `Operating costs grew seven percentage points faster than sales.` and submit | A CEO follow-up appears, and the result says spoken skills were not assessed |
| 15 | After a recording, change the simulated transcript, then tap **Confirm transcript** | The line under the box reads **Edited: counted as assisted for content scoring** |
| 16 | Rotate the phone during a recording | Recording continues and **Stop recording** stays reachable |
| 17 | Turn on the screen reader (TalkBack or VoiceOver) and repeat check 2 | Every control is announced by name, and "Recording started" and "Recording stopped" are spoken |
| 18 | Repeat check 2 in the noisy room | Playback is intelligible, and **Clipping (%)** stays under 1 |

## Devices to cover

At minimum, the three the specification names:

| Device | Browser | Why |
| --- | --- | --- |
| A mid-range Android phone | Chrome, current version | The most common pilot device |
| An iPhone | Safari, current iOS | Safari handles audio capture differently from every other browser |
| A Windows or Mac laptop | Chrome or Edge | The comparison case |

If a pilot learner uses something else (Samsung Internet, Firefox on Android, an older iPhone), add
a row for it.

## Results: measurements

Paste the **Copy results** row for each run. Leave a row out rather than estimating it.

| Device and browser | Tap to permission (ms) | Permission | Capture path | Sample rate (Hz) | Duration (s) | WAV bytes | Encode (ms) | Clipping (%) | RMS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| _none yet_ | | | | | | | | | |

## Results: checks

| Device and browser | Date | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| _none yet_ | | | | | | | | | | | | | | | | | | | | |

## What the results decide

- **Checks 3, 4, 9, 10 or 11 fail on any phone:** the recorder is not safe to put in front of a learner.
  Fix before anything else (EE-020).
- **Check 2 fails on Safari only:** plan the Safari path separately before choosing a speech
  service (EE-022).
- **Tap to permission result is over about 1,500 ms on the Android phone:** the first-run experience needs
  a visible "getting the microphone ready" state.
- **Everything passes:** EE-021 closes, and EE-022 (choosing and measuring a speech service) can
  start. That step costs money and sends audio to an outside company, so it needs Robert's explicit
  approval first.

## Limits of this test

It measures capture on the device only. It says nothing about transcription accuracy, response time
from a speech service, cost per session, or whether the feedback is useful. Those belong to EE-022
and EE-023 and cannot be answered locally.
