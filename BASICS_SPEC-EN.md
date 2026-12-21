# Beginner challenges: JavaScript

Implement the three functions in `starter/basics.js`. The automated tests use the contract below:

1. `sumNumbers(numbers)`: returns the sum of an array of finite numbers. An empty array returns `0`. Input that is not an array of finite numbers throws `TypeError`.
2. `reverseText(text)`: returns the reversed text without corrupting characters outside the Unicode basic plane (for example, simple emojis). Input that is not a string throws `TypeError`.
3. `countVowels(text)`: returns the number of ASCII vowels (`a`, `e`, `i`, `o`, `u`), case-insensitive. Input that is not a string throws `TypeError`.

The tests are in `tests/basics.test.mjs`. The solution command must pass; the starter command must fail until the functions are implemented.
