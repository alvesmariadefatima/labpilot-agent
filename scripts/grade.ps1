param(
  [ValidateSet('starter','solution')][string]$Target='solution',
  [ValidateSet('duration','basics')][string]$Exercise='duration'
)
$env:LAB_TARGET=$Target
node --test "tests/$Exercise.test.mjs"
exit $LASTEXITCODE
