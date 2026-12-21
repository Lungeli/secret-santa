## How it works

1. **Organizer** opens the admin page (`/`), enters the participants, a minimum budget, date, and an optional note, then taps **Generate Pairings**.
2. Each participant gets a personal **Copy Link** button. The organizer never sees who got whom, so they can take part in the draw too.
3. **Participants** open their link (`/reveal#s=<token>`), tap the wax seal, and the envelope opens to show their match.

## Privacy

- No API routes, server actions, or database.
- Each participant's match (`{ giver, receiver, eventTitle, budget, date, note }`) is JSON, then UTF-8, then XOR-ciphered, then URL-safe Base64, and placed in the URL **hash fragment**. Browsers never send the fragment to a server, so it doesn't appear in server logs.
- The XOR key ships in the client bundle, so this is obfuscation rather than strong encryption. Anyone with the source can decode a link they hold. It stops casual peeking, not a determined attacker.
