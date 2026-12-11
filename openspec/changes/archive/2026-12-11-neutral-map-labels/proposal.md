# Proposal

## Why

The hands-on review (December 2026) found map labels that state an end state on stations where it has not happened yet: "Nashorn removed" sits on the Java 8 station where Nashorn was introduced, and "Java EE removed", "CMS removed", "jaotc removed" and "Pack200 removed" sit on deprecated or experimental stations. A feature's `short` label is repeated on every one of its stations, so it must name the subject.

## What Changes

Content-only (`skip_specs: true`); no facts change.

| Feature | `short` before | `short` after | Stations it no longer mislabels |
|---|---|---|---|
| nashorn-removal | Nashorn removed | Nashorn | 8 final, 11 deprecated for removal |
| java-ee-corba-removal | Java EE removed | Java EE/CORBA | 9 deprecated for removal |
| cms-removal | CMS removed | CMS GC | 9 deprecated |
| experimental-aot-graal | jaotc removed | jaotc/Graal JIT | 9 and 10 experimental |
| pack200-removal | Pack200 removed | Pack200 | 11 deprecated for removal |

Titles stay as they are: a title names the change as a whole, and in the list it always sits next to the chip of the stage being shown.

`docs/conventions/content-style.md` gains the rule: `short` names the subject, not an end state, unless every stage is a removal.

## Impact

Five feature files and the content-style convention. No code, schema or spec change.
