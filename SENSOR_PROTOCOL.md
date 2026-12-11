# VITA SENSOR — bench research protocol

Status: experimental recorder, not a validated fault detector. No pump field data collected.

1. Open the HTTPS app in a supported smartphone browser, allow motion access only if desired, and place the phone on a stable dry surface away from machinery and water. Record 10–30 seconds without touching it. Export JSON and timestamped CSV.
2. Repeat stationary measurements three times. Record device type and orientation in a separate non-identifying research log. Check event count, time gaps, axes availability, and repeatability. Do not equate reported event rate with calibrated sensor sampling frequency.
3. Before any pump measurements, a local qualified partner must approve safe placement, hygiene, consent and procedures. Do not attach phones to moving handles, dismantle pumps, obstruct users, or operate damaged equipment. No microphone or GPS is requested.
4. For eventual labeled research, pair repeated recordings with independent mechanic findings and operating conditions; distinguish pump type, device, session and actual fault label. Split evaluation by pump/site to avoid leakage. Establish a baseline with descriptive features before considering machine learning.
5. The CSV contains elapsed timestamps and up to six acceleration channels, with missing values left blank. Never feed this irregular multichannel CSV directly to the single-channel uniformly sampled Water Lab analysis; documented conversion and timebase checks are required.
6. No sensor result demonstrates potability, serviceability or a verified repair. No data are uploaded automatically.

Reference: https://developer.mozilla.org/en-US/docs/Web/API/DeviceMotionEvent ; https://developer.mozilla.org/en-US/docs/Web/API/DeviceMotionEvent/requestPermission_static
