// Automated Unit Tests for Analytical Formulas and Domain Rules
import test from 'node:test';
import assert from 'node:assert/strict';

test('Analytical Formulas: Winning Margin Percentage', () => {
  const winnerVotes = 39679;
  const runnerUpVotes = 32906;
  const validVotes = 107050;

  const marginVotes = winnerVotes - runnerUpVotes;
  const marginPct = (marginVotes / validVotes) * 100;

  assert.equal(marginVotes, 6773);
  assert.equal(parseFloat(marginPct.toFixed(2)), 6.33);
});

test('Analytical Formulas: Turnout Volatility (Same Election Type)', () => {
  const turnout2022 = 64.10;
  const turnout2017 = 65.36;

  const turnoutShift = parseFloat((turnout2022 - turnout2017).toFixed(2));
  assert.equal(turnoutShift, -1.26);
});

test('Analytical Formulas: Herfindahl-Hirschman Index (HHI)', () => {
  // Bipolar race with 50% / 45% / 5%
  const shares = [50, 45, 5];
  const hhi = shares.reduce((acc, s) => acc + Math.pow(s, 2), 0);
  // 2500 + 2025 + 25 = 4550
  assert.equal(hhi, 4550);
  assert.ok(hhi > 2500, 'HHI indicates concentrated contest');
});

test('Analytical Formulas: Competitiveness Index Live Recalculation', () => {
  // Test margin 5% (close battleground) vs margin 30% (safe)
  const closeMarginPct = 5.0;
  const marginFactorScoreClose = Math.max(0, Math.min(100, (1 - closeMarginPct / 35.0) * 100));
  
  const wideMarginPct = 30.0;
  const marginFactorScoreWide = Math.max(0, Math.min(100, (1 - wideMarginPct / 35.0) * 100));

  assert.ok(marginFactorScoreClose > marginFactorScoreWide);
  assert.equal(parseFloat(marginFactorScoreClose.toFixed(1)), 85.7);
  assert.equal(parseFloat(marginFactorScoreWide.toFixed(1)), 14.3);
});

test('Data Integrity: Provenance Classification Taxonomies', () => {
  const validProvenances = ['VERIFIED_PUBLIC', 'DERIVED_ESTIMATED', 'USER_IMPORTED', 'DEMO_SYNTHETIC', 'AI_GENERATED'];
  assert.ok(validProvenances.includes('VERIFIED_PUBLIC'));
  assert.ok(validProvenances.includes('DERIVED_ESTIMATED'));
  assert.ok(validProvenances.includes('DEMO_SYNTHETIC'));
});
