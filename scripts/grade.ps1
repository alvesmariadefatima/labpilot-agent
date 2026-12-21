param([ValidateSet('starter','solution')][string]$Target='solution')
$env:LAB_TARGET=$Target
node --test tests/
exit $LASTEXITCODE
