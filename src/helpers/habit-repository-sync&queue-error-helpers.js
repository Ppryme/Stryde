/**
 * True for bugs in our own code (bad variable, wrong type, etc.), which
 * should surface immediately. Network and Supabase errors return false
 * and still fall back to the offline queue.
 */
export function isProgrammingError(err) {
  if (
    err instanceof ReferenceError ||
    err instanceof SyntaxError ||
    err instanceof RangeError
  ) {
    return true;
  }
  if (err instanceof TypeError) {
    // fetch failures for type errors
    return !/fetch|network|load failed|aborted/i.test(err.message);
  }
  return false;
}