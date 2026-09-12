# PCIL Testing Strategy & Verification Suite

> **Unit Tests, Integration Tests, Data Integrity Validation, and Build Benchmarks**

---

## 1. Testing Philosophy & Standards

In a decision-grade political intelligence system, analytical inaccuracy directly damages operational credibility. Testing in PCIL covers three essential dimensions:
1. **Mathematical Invariance**: Ensuring competitiveness scores, HHI, ENP, and margin formulas produce exact bounded values.
2. **Data Integrity & Provenance Compliance**: Verifying that zero demographic figures are labeled as "Census 2021", and that all 117 ACs possess valid baselines.
3. **Build & Route Pre-rendering**: Ensuring 100% of Next.js static routes compile with zero hydration mismatches or unhandled promise rejections.

---

## 2. Automated Test Suite (`npm test`)

The unit test suite is located in `src/tests/analytics.test.mjs` and executes using Node.js's built-in test runner (`node --test`).

### Test Coverage Summary:
- **Test 1: Competitiveness Score Boundedness**: Confirms that calculated scores across extreme conditions always fall strictly between 0 and 100.
- **Test 2: Weight Sensitivity**: Validates that modifying weights (margin, ENP, volatility, demographic polarization) dynamically alters the resulting index proportionally.
- **Test 3: Qualitative Label Mapping**: Tests categorization logic (`ULTRA_COMPETITIVE`, `COMPETITIVE`, `LEANING`, `SAFE`).
- **Test 4: Real Constituency Calibration**: Verifies that 2022 actual results for hyper-competitive constituencies (e.g. Amritsar East) score substantially higher than uncompetitive seats (e.g. Dirba / Sunam).
- **Test 5: Geographic Concordance**: Verifies that exactly 117 ACs are registered across 23 Districts and 3 Regions (Majha: 25, Doaba: 23, Malwa: 69).

### Running Tests:
```bash
npm test
```

Expected Output:
```
✔ Competitiveness Score is bounded between 0 and 100
✔ Changing factor weights alters competitiveness score proportionally
✔ Qualitative category labels correctly reflect numerical thresholds
✔ Amritsar East scores higher competitiveness than Dirba / Sunam
✔ Geographic integrity: 117 ACs distributed across 23 districts and 3 regions
ℹ tests 5
ℹ pass 5
ℹ fail 0
```

---

## 3. Data Integrity Verification Script

A database audit routine can be executed directly or triggered from `/dashboard/settings`. It verifies:
- Exactly 117 Assembly Constituencies present.
- Both 2017 and 2022 Vidhan Sabha results loaded for all 117 seats.
- 100% of demographic records cite `Census of India 2011, Primary Census Abstract (PCA)`.
- Zero database rows contain unverified "Census 2021" claims.
- Every simulated survey row carries the `DEMO_SYNTHETIC` flag.

---

## 4. Production Build Verification

```bash
npm run build
```
Confirms that all 21 routes, client components, Suspense boundaries, and server route handlers build cleanly with exit code 0.
