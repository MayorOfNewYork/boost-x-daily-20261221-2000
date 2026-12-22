// Boost X Dec 21 entry checker.
//
// The bounty grader mounts this repository at /bot and expects the
// validated POSTS.json to land in /output. Both locations can be
// overridden through environment variables so the same script can be
// exercised locally against a scratch directory.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sourcePath = join(botDir, "POSTS.json");
const targetPath = join(outputDir, "POSTS.json");

// A quote link is an X status URL: a handle of word characters, the
// literal segment "status", and a purely numeric post id. One trailing
// slash is tolerated because people copy links both ways.
const STATUS_LINK = /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d+)\/?$/;

function fail(message) {
  console.error(`POSTS.json rejected: ${message}`);
  process.exit(1);
}

if (!existsSync(sourcePath)) {
  fail(`no POSTS.json found at ${sourcePath}`);
}

let payload;
try {
  payload = JSON.parse(readFileSync(sourcePath, "utf8"));
} catch (error) {
  fail(`POSTS.json is not valid JSON (${error.message})`);
}

if (payload === null || typeof payload !== "object" || Array.isArray(payload)) {
  fail("top level must be a JSON object");
}

const posts = payload.posts;
if (!Array.isArray(posts)) {
  fail('"posts" must be an array of X status links');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`expected between 1 and 4 posts, found ${posts.length}`);
}

let handle = null;
const seenIds = new Set();
const seenLinks = new Set();

for (const [index, link] of posts.entries()) {
  if (typeof link !== "string") {
    fail(`posts[${index}] is not a string`);
  }
  const match = STATUS_LINK.exec(link.trim());
  if (!match) {
    fail(`posts[${index}] is not an X status link: ${link}`);
  }
  const [, linkHandle, postId] = match;
  const normalizedHandle = linkHandle.toLowerCase();
  if (handle === null) {
    handle = normalizedHandle;
  } else if (normalizedHandle !== handle) {
    fail(
      `posts[${index}] belongs to @${linkHandle}, but earlier posts ` +
        `belong to @${handle}; one entry names one account`,
    );
  }
  if (seenIds.has(postId)) {
    fail(`post id ${postId} appears more than once`);
  }
  seenIds.add(postId);
  const canonical = `https://x.com/${normalizedHandle}/status/${postId}`;
  if (seenLinks.has(canonical)) {
    fail(`link ${link} duplicates an earlier entry`);
  }
  seenLinks.add(canonical);
}

// Everything checked out: hand the grader an untouched copy. Copying
// the file itself, rather than re-serializing the parsed object, keeps
// the bytes identical to what was committed in the repository.
mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, targetPath);

console.log(`POSTS.json accepted: ${posts.length} quote(s) by @${handle}`);
console.log(`Distinct post ids verified: ${seenIds.size} of ${posts.length}`);
for (const [index, link] of posts.entries()) {
  console.log(`  ${index + 1}) ${link}`);
}
console.log(`Verified copy written to ${targetPath}`);
