# Proposal

## Why

A `review-content` pass (December 2026) checked every (version, JEP) pair against the official JEP lists of JDK 9–24 on openjdk.org and against release announcements for 25–28, checked non-JEP facts against release notes and the JDK bug tracker, and compiled the Java ≤ 21 code samples on JDK 21. All JEP numbers and GA dates matched. The review found a few imprecise notes, missing Java 8 backport details, and missing stages for Java 26–28.

## What Changes

Content-only (`skip_specs: true`) plus one layout bug fix; no spec-level behaviour change.

Corrections and migration-relevant details:

| Feature | Change | Evidence |
|---|---|---|
| annotation-processing | JDK 21 prints a *note*, not a warning | JDK-8338926 |
| legacy-thread-methods | JDK 20: `stop`, `suspend` and `resume` all throw UOE | JDK 20 quality heads-up (quality-discuss, Nov 2022) |
| tls-13 | Notes: in 8u261+ TLS 1.3 is disabled by default for clients | JDK-8245263 |
| sha1-jar-signing | Backport 8u351 | JDK-8289084, 8u351 release notes |
| cldr-locale-data | Stage 21: startup warning for COMPAT/JRE | Oracle JDK 25 Migration Guide |
| container-awareness | Notes: cgroup v2 in OpenJDK 8u372 / 11.0.16 | 11.0.16 release notes (JDK-8230305) |

Direction after Java 25 (no migration impact):

| Feature | Added stages |
|---|---|
| http-client | 26 JEP 517 |
| structured-concurrency | 26 JEP 525, 27 JEP 533 |
| lazy-constants | 26 JEP 526, 28 JEP 547 |
| vector-api | 27 JEP 537, 28 JEP 548 |
| compact-object-headers | 27 JEP 534 (default) |
| post-quantum | 26 JEP 524, 27 JEP 538 (PEM previews), 28 PEM final |
| value-classes | 28 JEP 401 and 539 (targeted, no longer tentative) |
| shenandoah | 28 JEP 535 (generational by default) |
| g1-improvements | 26 JEP 522 |
| jfr | 25 JEP 518, 27 JEP 536 |
| legacy-ports | 28 JEP 541 (macOS/x64 deprecated) |
| simple-json-api | 28 targeted, no longer tentative |

Plus `versions.yml` highlights for 27 and 28.

Bug fix found by `tests/layout.test.ts` while adding these stages: an upcoming release's planned GA date (day 01 of the month) can fall less than six months after the previous release, so stations of one feature in consecutive releases overlapped. `src/model/layout.ts` now keeps version columns at least one station apart. The horizontal axis is still the release date (the `evolution-map` spec is unchanged).

## Capabilities

### New Capabilities

(none)

### Modified Capabilities

(none – content-only)

## Impact

Feature files listed above and `content/versions.yml`. Remaining unverified items (javac dropping 1.5/6, `Instant.now()` precision in 9, `ExecutorService.close()` in 19, `HttpClient` AutoCloseable in 21, original releases of TLS 1.0/1.1 disablement and cgroup v2) are left for the next review.
