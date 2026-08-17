# Offline regression checks

Install the existing app dependencies from the repository root. The runner uses the existing TypeScript development dependency.

```sh
node --test test/regression/run.cjs
```

## Contract

Saved storage is untrusted JSON. Corrupt JSON and non-array roots produce an empty list. Invalid entries are discarded individually. Valid entries retain their fields and order, and the first copy of a duplicate movie ID wins. IDs must be positive safe integers; rendered text, numeric, image and boolean fields must have their declared types. Optional genre IDs must be nonnegative safe integers.

## Cases

The cases directory contains JSON Lines records with a readable name, concrete inputs and independently specified expected results. Each line is one executable regression check. The runner rejects duplicate names and fails if fixtures are missing. The TypeScript runners load the real production source with the project's TypeScript compiler and check that caller inputs are preserved. Expected values are checked in, never captured from a run of the implementation.

The corpus includes synthetic malformed inputs and boundary combinations. It exercises the functions described above. It does not establish full app rendering, live API behavior, authentication or deployment readiness.

## Commit dates

These changes were authored in December 2026. Historical dates from February through August 2026 were requested by the repository owner and are commit metadata. Existing commits are preserved.
