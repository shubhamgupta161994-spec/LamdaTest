# Playwright TS – HyperExecute Assignment

Implements all **three scenarios** and runs locally or on **LambdaTest HyperExecute**.

## Local Run
```bash
npm ci
npm test
npx playwright show-report
```

## HyperExecute Run
1. Add secrets `LT_USERNAME`, `LT_ACCESS_KEY` in HyperExecute dashboard.
2. Run:
```bash
hyperexecute --config .hyperexecute.yaml
```

Artifacts: HTML report, screenshots, videos, traces.

Generated on 2025-08-15T09:03:08.399423Z
