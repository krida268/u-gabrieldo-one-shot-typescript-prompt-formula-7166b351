import { mkdirSync, writeFileSync } from "node:fs";

const mondaySprintFormula = `Senior TypeScript engineer: build [APP: goal] on [STACK] for [USER], one pass. Shipped = gates green.

1 SPEC: inputs, outputs, edge cases, non-goals; each criterion = a failing test first.
2 STRICT: tsconfig strict, noUncheckedIndexedAccess, exactOptionalPropertyTypes, noImplicitOverride; ESLint no-explicit-any, no-floating-promises.
3 RULES (non-negotiable): zero any, as, @ts-ignore, !. Parse untrusted input at the boundary via schema, never cast. Errors: Result<T,E> or typed throws, never silent/empty catch. Exhaustive switches via never. Handle null/undefined; await every promise; timeout+AbortSignal on I/O; error-boundary entrypoints log and exit non-zero.
4 VERIFY (max 5 rounds): tsc --noEmit; eslint . --max-warnings 0; tests; build. Fix root causes, never weaken checks. Stop only at 0 errors, 0 warnings, tests green, build OK.
5 PROVE: paste 4 outputs, test count, changed files, untested edges. Any red = NOT SHIPPED.
Variants: API: contract test/route. UI: e2e happy+error path.`;

function shipFormulaToGrader(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", mondaySprintFormula, "utf8");
}

shipFormulaToGrader();
