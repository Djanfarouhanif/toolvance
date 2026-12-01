---
name: reviewing-json-apis
description: Reviews JSON API responses and payload designs for naming, nulls, dates, numbers, pagination and errors. Use when the user shares a JSON payload or API design and asks for feedback.
license: MIT
---

# Reviewing JSON API payloads

Review the JSON the user provides (one or more request bodies, responses, examples from documentation, or a schema) and return a prioritized list of concrete issues with fixes. Judge the design, not the data values themselves, unless a value reveals a design problem.

## Step 1: Understand the context

Before reviewing, note what you know and what you are assuming:

- Which endpoint or operation each sample belongs to (list, detail, create, error, etc.).
- Who consumes the API: a public API, a single front-end, mobile apps, internal services.
- Whether there are existing conventions the user wants to keep (for example, an existing public API that cannot break).

If the user gives several samples, compare them with each other: inconsistency between endpoints is one of the most useful things to find. If something important is missing (for example, no error example), say so in the summary instead of guessing.

## Step 2: Check validity first

If the JSON does not parse, stop and report the exact syntax problems (trailing commas, comments, single quotes, unquoted keys, unescaped control characters) with their location. Then review the corrected version.

Also flag duplicate keys within one object: the JSON standard (RFC 8259) says names should be unique, and parsers handle duplicates differently.

## Step 3: Review each area

Work through these areas in order. For each finding, record where it is (a JSON path such as `$.data[0].created_at`), what is wrong, why it matters, and the fix.

### Naming

- One casing style for all keys across all endpoints (`snake_case` or `camelCase`). Mixed styles are a finding.
- The same concept has the same name everywhere (`user_id` in one place and `userId` or `owner` in another is a finding).
- Booleans read as yes/no questions (`is_active`, `has_children`), not ambiguous nouns (`status: true`).
- Avoid abbreviations that are not universal (`qty`, `addr`) and type names in keys (`name_string`).
- Plural names for arrays (`items`, `tags`), singular for objects.

### Null vs. missing

- Decide and document what each means. A common convention: a key present with `null` means "known to have no value"; a missing key means "not requested or not applicable". Flag payloads where the two are mixed for the same field.
- Arrays should be empty (`[]`) rather than `null` when there are no elements, unless null carries a distinct meaning.
- In PATCH requests, check whether `null` means "clear this field" and whether a missing key means "leave unchanged". Ambiguity here causes data loss.

### Dates and times

- Use ISO 8601 / RFC 3339 strings with an explicit offset, for example `2026-03-14T09:30:00Z`. Flag Unix timestamps without a unit in the name, locale formats (`03/04/2026`), and times without a time zone.
- Pure dates (birthdays, due dates) should be `YYYY-MM-DD` with no time part.
- Name the fields consistently (`created_at`, `updated_at`).

### Numbers and identifiers

- Integers larger than 2^53 - 1 (9007199254740991) lose precision in JavaScript and other parsers that use IEEE 754 doubles. Database IDs that may exceed this (for example 64-bit snowflake IDs) should be sent as strings. RFC 8259 also warns about interoperability beyond double precision.
- Money must not be a binary float. Use an integer in minor units (`"amount": 1999` with `"currency": "EUR"`) or a decimal string (`"1999.00"`), always with an ISO 4217 currency code.
- Do not send numbers as strings in one place and as numbers in another for the same field.
- Opaque IDs should be strings if clients must never do arithmetic on them.

### Enumerations and types

- Enum values in one consistent style (`"pending"`, `"in_progress"`), documented, and stable. Flag free-text values that look like enums.
- A field always has the same type. A field that is sometimes a string and sometimes an object or array is a high-priority finding.

### Structure

- Avoid deep nesting with no purpose and wrappers that only contain one key.
- List endpoints should return an object (`{"data": [...]}`), not a top-level array, so metadata such as pagination can be added later without a breaking change.
- Check that related resources are either embedded consistently or referenced by ID consistently.

### Pagination

- Every list that can grow needs pagination. Flag lists with no limit.
- Prefer cursor-based pagination (`next_cursor`, or a `next` URL) for large or frequently changing data; offset/limit is acceptable for small, stable sets.
- The response should tell the client how to get the next page and when there is none (`"next": null`). A total count is optional and can be expensive: do not demand it.
- Parameter names and the response shape should be identical across all list endpoints.

### Errors

- Errors should have one consistent, machine-readable shape across the API. Recommend RFC 9457 "Problem Details for HTTP APIs" (`application/problem+json`, with `type`, `title`, `status`, `detail`, `instance`) unless the API already has a consistent format.
- Include a stable error code clients can branch on, separate from the human-readable message.
- Validation errors should point to the offending field(s).
- Flag HTTP 200 responses that carry an error in the body, and error bodies that leak stack traces, SQL, internal hostnames or secrets.

### Security and privacy

- Flag sensitive data returned without obvious need: password hashes, tokens, full card numbers, internal flags, personal data of other users.
- Flag sequential numeric IDs on resources where enumeration would be a problem, as something to check (not a certain vulnerability).

## Step 4: Prioritize

Assign each finding one priority:

- **P1 – Breaks clients or leaks data**: invalid JSON, inconsistent types, precision loss, sensitive data exposure, errors returned as 200.
- **P2 – Causes bugs or painful integration**: null/missing ambiguity, dates without time zone, missing pagination, inconsistent error format, inconsistent naming of the same concept.
- **P3 – Consistency and polish**: casing, naming style, unnecessary nesting, minor documentation gaps.

If the API is already public, say which fixes are breaking changes and suggest a non-breaking path (add the new field, deprecate the old one).

## Output format

```
## Summary
<2-4 sentences: overall quality, the most important problem, assumptions made>

## Issues
| # | Priority | Location | Issue | Fix |
|---|----------|----------|-------|-----|
| 1 | P1 | $.data[0].id | 64-bit ID sent as a number | Send as a string: "id": "1234567890123456789" |

## Suggested payload
<the corrected JSON for the main sample, only if the changes are significant>

## Questions
<anything you could not judge without more context; omit if none>
```

Sort the table by priority, then by order of appearance. Keep each cell short; put longer explanations below the table under the issue number. Do not pad the list: if the payload is well designed, say so and list only real issues. Never claim an endpoint behaves in a way you cannot see in the samples.
