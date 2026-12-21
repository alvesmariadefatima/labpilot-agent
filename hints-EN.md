# Hints
1. Conceptual: think about splitting the text into independent pieces, each with a number + unit, and a table of multipliers.
2. Structural: validate the type first; split on spaces; validate the format of each part; accumulate a total and track which units have already appeared.
3. Surgical: in the loop, reject (RangeError) any part that does not match digits + one known letter or whose unit was already seen; empty input is also a RangeError.
