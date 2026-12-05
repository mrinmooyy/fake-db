# Database helpers

[sortDatabases.ts](sortDatabases.ts) returns a sorted copy of the supplied array. Name keys use `localeCompare`. Date keys compare numeric epoch-millisecond timestamps, with `created-asc` putting older entries first and `created-desc` putting newer entries first. The database reducer calls this helper when it receives a sort action.

[id.ts](id.ts) supplies `uid(prefix)` for new database records. It combines the supplied prefix, a random base-36 fragment, and a time fragment. The format provides no uniqueness guarantee and is currently used for local record identity.
