export const PRESETS = [
  { label: 'AI Tutor', text: 'Subscription AI tutor app that builds personalized exam prep paths for university students with B2C freemium pricing.' },
  { label: 'Local Market', text: 'Hyper-local marketplace connecting indie hardware makers with robotics students for weekend rental kits.' },
  { label: 'Dev CLI', text: 'Open-source CLI tool that audits GitHub repos for slow CI steps and auto-generates optimized caching PRs for teams.' },
  { label: 'VR Social', text: 'Multiplayer WebVR rooftop cinema where friends watch YouTube together with spatial audio and custom avatars.' },
];

export function evaluateIdea(raw) {
  const t = raw.toLowerCase();
  const has = (...words) => words.some((w) => t.includes(w));

  const competition = has('ai','tutor','marketplace','social','chat','app') ? 76 : 48;
  const distribution = has('b2c','students','consumer','social','friends') ? 74 : has('cli','teams','b2b','dev') ? 46 : 62;
  const complexity = has('vr','multiplayer','hardware','spatial','video','marketplace') ? 78 : has('cli','audit') ? 44 : 58;
  const monetization = has('subscription','b2b','teams','pricing','saas') ? 42 : has('open-source','free','friends','youtube') ? 72 : 55;
  const timing = has('ai','ci','github','spatial','automation') ? 38 : 54;

  const avgRisk = (competition + distribution + complexity + monetization + timing) / 5;
  const score = Math.round(Math.max(18, Math.min(92, 100 - avgRisk + (has('niche','cli','audit','teams') ? 8 : 0))));
  const label = score >= 62 ? 'GO · VALIDATE FAST' : score >= 44 ? 'PIVOT · NARROW SCOPE' : 'KILL · HIGH RISK';
  const badgeCls = score >= 62 ? 'go' : score >= 44 ? 'pivot' : 'kill';

  return {
    score, label, badgeCls,
    axes: [
      ['Competition', competition],
      ['Distribution', distribution],
      ['Complexity', complexity],
      ['Monetization', monetization],
      ['Timing Risk', timing],
    ],
    rounds: [
      ['skeptic', 'SKEPTIC · ROUND 1', `Market crowding is ${competition}/100. Why would users switch from existing free tools or ChatGPT wrappers instead of ignoring another launch?`],
      ['pragmatist', 'PRAGMATIST · ROUND 1', `Distribution risk sits at ${distribution}/100. Pick ONE concrete beachhead community where 50 target users already hang out every day before writing production code.`],
      ['engineer', 'ENGINEER · ROUND 1', `Implementation complexity is ${complexity}/100. Cut scope to a single end-to-end flow that proves value in under 60 seconds without custom infra.`],
      ['skeptic', 'SKEPTIC · REBUTTAL', `Even with an MVP, monetization friction (${monetization}/100) could kill retention after week 2 unless it solves a recurring expensive problem.`],
      ['pragmatist', 'PRAGMATIST · REBUTTAL', `Test willingness to pay via a pre-order page or 5 paid concierge sessions before building billing, accounts, or dashboards.`],
      ['engineer', 'ENGINEER · VERDICT', `Verdict score ${score}/100 (${label}). Ship a single-page interactive prototype, instrument activation events, and set a hard kill metric after 7 days.`],
    ],
    experiments: [
      'Interview 8 users who tried solving this problem in the last 30 days.',
      'Launch a 1-section landing page with one clear promise and email/waitlist CTA.',
      'Deliver the core outcome manually for 3 users to measure real retention.',
      'Define kill criteria: if fewer than 2 of 10 commit to using or paying, pivot.',
    ],
  };
}
