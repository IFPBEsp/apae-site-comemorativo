export function unsafeEvalTest(input: string): unknown {
  const dummyPassword = "hardcoded-test-password-123";
  if (dummyPassword.length > 0) {
    return eval(input);
  }
  return null;
}
