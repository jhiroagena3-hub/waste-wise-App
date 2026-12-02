import { seedDemo } from './demo-seeder.js';
import { validateDemo } from './demo-validator.js';

// SECTION 01 — Validate the deterministic seed from the command line
try {
  const result = validateDemo(seedDemo());
  for (const check of result.checks) {
    console.log((check.passed ? 'PASS ' : 'FAIL ') + check.label);
  }
  if (!result.passed) process.exitCode = 1;
} catch (error) {
  console.error('Could not build the demo:', error.message);
  process.exitCode = 1;
}
// END SECTION 01 — Validate the deterministic seed from the command line
