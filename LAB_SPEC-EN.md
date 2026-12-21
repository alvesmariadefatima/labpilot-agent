# LAB_SPEC: parseDuration
LabPilot project. Core problem: implement `parseDuration(text)`, which converts strings like `"1h 30m 5s"` into seconds.
- Prerequisites: strings, basic regex, errors (throw), Number.
- Estimated time: 30-40 min.
- Contract: input is a string; units `d`,`h`,`m`,`s` (86400/3600/60/1); parts separated by spaces, in any order, each unit at most once; non-negative integers. Output: integer (seconds).
- Errors: `TypeError` if not a string; `RangeError` if empty, invalid format, unknown unit or repeated unit.
- Rubric: happy path 40%, edge cases 25%, errors 25%, anti-cheating 10%.
