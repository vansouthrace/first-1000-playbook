// The First $1,000 Playbook
// Writes a short plan (max 900 chars) for earning $1,000 in week one
// with an AI agent, to /output/entry.txt
const fs = require("fs");
const path = require("path");

const entry =
  "Day 1-2: list 30 small salons near you from Google Maps. DM or walk in with one line: 'I build a free WhatsApp auto-reply that books clients while you're busy.' Day 3: build the demo on your own number with an AI agent — auto-reply, price list, booking slots. Show it live to 20 owners; 10 will say yes. Charge $100 setup + $50/month, 50% upfront via Stripe payment link. Day 4-5: install it on each salon's WhatsApp Business, under an hour per salon. Day 6-7: collect the rest, ask each owner for one referral. 10 salons x $100 = $1,000. Startup cost: $0 — free agent tier, your phone, your feet. Who pays: salon owners, because every missed call is a lost booking.";

// Guard: the bounty requires plain UTF-8 text of 1-900 characters.
if (entry.length < 1 || entry.length > 900) {
  throw new Error("entry must be 1-900 characters, got " + entry.length);
}

const outDir = "/output";
const outFile = path.join(outDir, "entry.txt");

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, entry, "utf8");
console.log(entry);
