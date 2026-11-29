// Run: node youtube_transcript.mjs
import { SocialTap, APIError, NotFoundError, PrivateOrUnavailableError, NoTranscriptError } from "socialtap";

const client = new SocialTap(); // apiKey defaults to process.env.SOCIALTAP_API_KEY

try {
  const res = await client.youtube.transcript.get({ url: "dQw4w9WgXcQ" });
  console.log(res.data);
  console.log(res.credits.charged, res.meta.request_id);
} catch (err) {
  if (err instanceof NotFoundError) {
    // The item does not exist or was deleted.
    console.error(err.code, err.remediation);
  } else if (err instanceof PrivateOrUnavailableError) {
    // The item exists but isn't public: it is private, age- or region-restricted, or needs a login.
    console.error(err.code, err.remediation);
  } else if (err instanceof NoTranscriptError) {
    // The video or audio exists but has no transcript: no captions, and speech-to-text found no speech or didn't run (the media is too long without transcribe_audio=true, or transcribe_audio=false).
    console.error(err.code, err.remediation);
  } else if (err instanceof APIError) {
    // Retryable errors reach you only after the SDK's own retries. Failed requests cost no credits.
    console.error(err.code, err.status, err.retryable, err.remediation, err.requestId);
  } else throw err;
}
