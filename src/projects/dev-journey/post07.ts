import { definePost } from '../../lib/factories';

// 7 — Schemathesis: requests generated from the OpenAPI schema, and what they broke.
export default definePost({
  title: 'A fuzzer read my API docs',
  highlightWord: 'fuzzer',
  subtitle: 'Requests generated from my OpenAPI schema. Run 1: 102 failures.',
  layout: 'checklist',
  quote: 'Your tests check what you thought of. A fuzzer checks what you wrote down.',
  layoutData: {
    items: [
      'A NUL character in any text: PostgreSQL can’t store it (500)',
      '?before=9223372036854775808 overflowed BIGINT (500)',
      'A non-ASCII signature crashed compare_digest (500)',
      '"7.5e-238" accepted as a date by Pydantic’s lax mode',
      '"position": false read as 0, until StrictInt',
      '45 undocumented status codes, 38 off-schema error bodies',
    ],
  },
  linkedInCaption: `Project 04 • Post 7/9 — DevJourney API (Python)

325 tests, all green. Then I pointed a fuzzer at the API.

Schemathesis reads the OpenAPI schema FastAPI generates, and turns it into requests: valid ones, edge cases and plain garbage. Then it checks every answer:
→ no 500s
→ only documented status codes
→ bodies that match the schema
→ invalid input rejected, auth enforced

Run 1: 102 unique failures. Across the runs, three were real 500s:

💥 a NUL character (\\u0000) in any text field. PostgreSQL can't store it. Now a 422 with a clear message.
💥 ?before=9223372036854775808. Python ints never overflow; PostgreSQL's BIGINT does. Every int that reaches SQL now has a maximum.
💥 a non-ASCII export signature. compare_digest refuses non-ASCII strings. Signatures are now 64 hex characters, compared as bytes.

The quieter findings were about the contract:
→ Pydantic's lax mode read 0.5, 0 and "7.5e-238" as dates (Unix time). Fine inside your code, wrong for a public API. Dates now must be ISO-8601 with an offset.
→ "position": false was read as 0. StrictInt fixed it.
→ 45 status codes the docs didn't mention, 38 error bodies that didn't match the documented schema, 4 missing Allow headers on a 405.

13 failures were the API being right about rules a schema can't express: an unknown time zone, a change more than 30 days old. Those went into a baseline: failures I read and accepted. New failures still break the run.

The mistake I made: --update-baseline adds whatever the run found. Once, it quietly added a real bug (the 7.5e-238 date). I caught it by reading the file. Now the rule is: never update the baseline without reading every new entry.

What fuzzing finds that tests don't: the gap between what you documented and what the code does.

Next post: one request, followed through every service in the stack.

Have you tried property-based testing or fuzzing on an API? 👇

#Python #FastAPI #Testing #Fuzzing #OpenAPI #APISecurity #BackendDevelopment #SoftwareQuality #LearningInPublic`,
});
