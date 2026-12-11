# Proposal

## Why

An independent `review-content` pass (run by a separate agent) checked the items left unverified by `apply-content-review-2026-12`. Six of seven claims were confirmed; the clock-precision feature overstated Java 9, and several touched files did not meet the content style (`## Why` too short, missing `## Before / after`).

## What Changes

Content-only (`skip_specs: true`); no behaviour change.

| Feature | Change | Evidence |
|---|---|---|
| clock-precision | Java 9 gives up to microseconds; new stage 15 (Linux nanoseconds); `migration.at: [9, 15]`; Why + Before / after | JDK-8068730; JDK-8242504 committed to jdk/jdk 2020-05-29, before the JDK 15 fork on 2020-06-11 (openjdk.org/projects/jdk/15) |
| executor-autocloseable | Why expanded; Before / after added | JDK-8285450 (CSR) |
| javac-old-targets | Stage 9 note "1.5 and older"; Why expanded | JDK 9 migration guide; JDK-8173605; JEP 182 |
| tls-legacy-disabled | Why expanded; Notes: OpenJDK 8u292 and 11.0.11 | JDK-8202343 |
| container-awareness | Notes cite JDK-8230305 | JDK-8230305 |

Confirmed without change: `ExecutorService.close()` (19), `HttpClient` AutoCloseable (21), TLS 1.0/1.1 disabled in 16 with 8u291, cgroup v2 in 15, Java 8 GA 2014-03-18.

Not added (not verified to the day): OpenJDK 8u372 release date; Windows clock precision.
