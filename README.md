# Mentora 5.1 — Gemini AI

Same learning studio, dark/light themes, animated orb, voice playback, microphone and text/code import, with Gemini replacing browser model inference. Custom guided sessions request progressive hints, and Ask Anything requests direct answers, displayed in the website. No model download. No dependencies other than Node.js 20.6+.

## Run locally
1. Create a new API key in Google AI Studio. Revoke any previously shared key.
2. Copy `.env.example` to `.env` and set `GEMINI_API_KEY` to the new key. Check that the selected `GEMINI_MODEL` is available on your project's free tier. The default is `gemini-3.5-flash-lite`.
3. Run `npm start` from the project directory; open http://127.0.0.1:3000. Click Check AI connection to make a real API test request.
4. Run `npm test` for the offline mocked tests.

The `.env` is private and excluded by `.gitignore`; never put the key in browser JS or commit it. No actual key is in this distribution. The local server binds to loopback; GitHub Pages cannot run the backend. For public deployment use a server-side hosting service with secret management and add abuse controls, server-enforced session state and rate limiting. Do not enable billing if the event requires free services. Gemini usage and model access depend on your account.

## Tutor behavior
Three learner attempts, two hints maximum, one neutral clarification on the first turn (then at most one hint). Solution requests and third unsuccessful attempts finish the run. The prompt and structured response schema restrict allowed actions; the frontend controls counters and the backend validates supplied state. Prompt safeguards are best-effort, not a guarantee against model mistakes or adversarial clients. Custom questions are outside the original challenge's concept restriction; remove custom and general modes before official submission if required. No arbitrary code execution. Learner content is sent to Gemini for inference; avoid personal or confidential information. Voice depends on browser capabilities.

## Verification
JavaScript syntax and mocked API tests are checked. Live Gemini inference could not be verified because the build environment cannot resolve the Google API host. Model access, key validity, free quota and hint content quality require testing on your own connection.
