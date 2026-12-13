import { definePost } from '../../lib/factories';

// 7 — Media uploads: straight to object storage, and every claim about the file checked.
export default definePost({
  title: 'Trust nothing a phone uploads',
  highlightWord: 'nothing',
  subtitle: 'Phone → storage, never through the API. The API signs, then checks.',
  layout: 'truthTable',
  quote: 'The phone describes the file. The server checks it.',
  layoutData: {
    columns: ['the phone says', 'checked by', 'a lie gets'],
    rows: [
      { cells: ['“a JPEG”', 'the policy, then the bytes', 'refused'] },
      { cells: ['“94 KB”', 'the policy, then HEAD', 'refused'], highlighted: true },
      { cells: ['“4000 × 3000”', 'the header, not decoded', '> 40 MP: refused'] },
      { cells: ['(GPS in EXIF)', 'rotate, then re-encode', 'stripped'] },
    ],
    note: 'The live check caught the first version: it only enforced the global 10 MB, so a phone announcing 1 KB could upload 9 MB.',
  },
  linkedInCaption: `Project 02 • Post 7/9 — ConnectHub API (Python)

Both ConnectHub apps used to have an "image URL" text field. That's gone. Now you pick a photo, and it's uploaded the way production apps do it.

The bytes never pass through the API:
1️⃣ The phone asks: "may I upload 94 KB of JPEG?"
2️⃣ The API answers with a presigned POST: a URL and a signed policy for exactly that file. This key, JPEG, at most 94 KB, valid 15 minutes.
3️⃣ The phone sends the file straight to object storage (S3-compatible). The storage itself enforces the policy.
4️⃣ The phone says "done". The API checks the object exists and has the right size, and a worker takes over.

Through the API, the bytes would travel twice and tie up a server for the whole upload. This way they travel once.

Then the rule of this post: trust nothing the phone said.
→ "It's a JPEG": the policy checks the type, then Pillow reads the real format from the bytes.
→ "It's 94 KB": the policy caps it, and the API checks again with a HEAD request.
→ "It's an image of normal size": the pixel count is read from the header BEFORE decoding. Over 40 megapixels is refused. That's how you stop a decompression bomb: a tiny file that expands to gigabytes.
→ The photo knows where it was taken: GPS is in its EXIF metadata. The worker rotates the pixels upright first (EXIF also holds the orientation), then encodes a fresh JPEG without any metadata.

Re-encoding is also a sanitizer. Only pixels survive, so a file crafted to crash image decoders never reaches other people's phones.

My favourite bug of the project came from the live check. The first version only enforced the global 10 MB limit. A phone that announced 1 KB could upload 9 MB. Now the policy caps the upload at the size the phone announced.

Two smaller decisions:
→ the database stores keys, not URLs, so moving to a CDN is one setting
→ every new image gets a new id, so its URL can be cached forever

One more: the plan said MinIO for local storage, but MinIO stopped publishing community Docker images in 2025. I used RustFS. Nothing in the code is specific to it: the same boto3 calls work on AWS S3 and Cloudflare R2.

Next post: chat, and why sent is not delivered.

How does your app upload images today? 👇

#Python #BackendDevelopment #AWS #S3 #Security #APIDesign #MobileDevelopment #FastAPI #LearningInPublic`,
});
