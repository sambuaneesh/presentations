// The practitioner study (RQ4) and the internal choice of "our best" decomposition. Facts come from the
// meeting notes and transcripts (papers/tse-2026/meetings/) and the internal-rating pool
// (papers/tse-2026/meetings/2026-11-26/proposals/internal-rating/metric-shortlist.md, build_pool.py).
import { html, C, F, box, Stage, Card, Inside, SHIELD, Term, P, H, List, Note, Table, reveal, SlideSource } from '../ui.js'
import { useGo } from './front.js'
import { SLIDES } from '../deck.js'

const idx = (scene) => SLIDES.findIndex((s) => s.scene === scene)
const hand = (size, extra) => ({ fontFamily: F.hand, fontSize: size, lineHeight: 1.2, color: C.ink, ...extra })
const sans = (size, extra) => ({ fontFamily: F.sans, fontSize: size, lineHeight: 1.45, color: C.ink, ...extra })

// ------------------------------------------------------------------ RQ4: what practitioners see
const CRITERIA = [
	['every service has one purpose you can name', 'BCP'],
	['service boundaries follow business capabilities, not technical layers', 'domain alignment'],
	['classes that work together sit together', 'CMod'],
	['no cycles of dependencies between services', 'CiD'],
	['service sizes are reasonable for the system', 'size balance'],
]
const Blob = ({ x, y, w, h, color }) => html`<div style=${{ ...box(x, y, w, h), borderRadius: 14, border: `2.5px solid ${color}`, background: color + '1f' }} />`
function Version({ x, y, label, on, still, delay = 0 }) {
	return html`<div style=${{ ...box(x, y, 420, 270), ...reveal(on, still, { delay }) }}>
		<div style=${{ ...box(0, 0, 420, 270), border: `2.5px solid ${C.ink}`, borderRadius: 18, background: '#fffdf8' }} />
		<div style=${{ position: 'absolute', left: 22, top: 12, ...hand(34) }}>${label}</div>
		<${Blob} x=${24} y=${70} w=${110} h=${170} color="#2f6fb5" />
		<${Blob} x=${150} y=${70} w=${120} h=${80} color="#2e9e6e" />
		<${Blob} x=${150} y=${162} w=${120} h=${78} color="#c0578e" />
		<${Blob} x=${286} y=${70} w=${110} h=${170} color="#6f675c" />
		<div style=${{ position: 'absolute', left: 30, top: 120, ...sans(15, { color: C.dim }) }}>Service A</div>
		<div style=${{ position: 'absolute', left: 292, top: 120, ...sans(15, { color: C.dim }) }}>Service D</div>
	</div>`
}
export function StudyScene({ b, still }) {
	const B = still ? 2 : b
	const drawer = {
		title: 'The practitioner study: how it was decided', kicker: 'RQ4',
		tabs: [
			{ id: 'why', label: 'Why two versions', render: () => html`<div>
				${P('The design narrowed in three steps. First idea: show practitioners the decompositions of all three approaches. Dropped: practitioners have little time, their own criteria could contradict our metrics, and it would question the reference we already use.')}
				${P('Second idea: show only our decomposition and ask for feedback. Then Henry suggested showing our best decomposition next to the human one, so that the ratings have a point of comparison.')}
				${P('So, per system: the monolith, plus two versions, blinded: one is our best workflow decomposition, one is the human reference. The order is randomised and the services carry neutral names.')}
				${P('Source: meetings of 26 Nov (decisions 2–9) and 3 Dec (opening summary).', { fontSize: 16, color: C.dim })}</div>` },
			{ id: 'nov26', label: 'Decided on 26 Nov', render: () => html`<div>${List([
				'RQ4 asks about perceived quality with respect to criteria, not "adoptability" (tooling and company culture) or "usefulness" (confused with usability).',
				'Ask "how good, with respect to each criterion", not "which is better" or "how close".',
				'A Likert rating per criterion and per version, plus a free-text comment.',
				'Practitioners are told not to use AI tools ("otherwise we are using AI to evaluate AI").',
				'Format: a web questionnaire, not an interview.',
				'A small codebook defines the criteria; it goes to the internal raters and to the practitioners, and is released as an artefact.',
			])}</div>` },
			{ id: 'dec3', label: 'Refined on 3 Dec', render: () => html`<div>${List([
				'Eoan\'s codebook maps one question to each quality aspect: single purpose (BCP), domain alignment, CMod, CiD, service size.',
				'No labelled neutral middle such as "acceptable": it becomes the easy answer. Keep 1–5, but describe every point, not just 1, 3 and 5.',
				'The examples open on a click, so the form does not look long.',
				'The overall question asks whether the decomposition is acceptable as "a basis for decomposition"; "a starting point" sounded like a rough draft.',
				'The final "which of the two is better" question is removed: it can be inferred from the ratings and could contradict them. In its place: "Any other comments?", which can also reveal criteria we missed.',
				'No question asking practitioners to weight the criteria: with few participants it goes beyond the research question.',
				'If practitioners rate the workflow\'s version above the human one, that is reported as it is.',
			])}${Note('The wording of each question is still being refined in Eoan\'s codebook; the statements on the slide paraphrase the meeting.')}</div>` },
			{ id: 'not', label: 'Not asked, and why', render: () => html`<div>${Table(['not asked', 'why'], [
				['all three approaches', 'too long for practitioners; their criteria could contradict ours'],
				['adoptability, usefulness', 'vague; reviewers attack them'],
				['which version is better', 'inferred from the ratings; could contradict them'],
				['weights for the criteria', 'beyond the research question with few participants'],
				['any AI-assisted rating', 'we would be using AI to evaluate AI'],
			], { align: ['left', 'left'] })}</div>` },
		],
	}
	return html`<${Stage} still=${still}>
		<div style=${{ ...box(110, 300, 360, 300), border: `2.5px solid ${C.ink}`, borderRadius: 18, background: '#fffdf8', padding: '18px 22px', boxSizing: 'border-box' }}>
			<div style=${hand(36)}>the monolith</div>
			<div style=${sans(19, { color: C.dim, marginTop: 10 })}>one page per system: what it does, its use cases, its classes by package, its tables</div>
		</div>
		<svg width="1920" height="1080" style=${{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none', ...reveal(B >= 1, still) }}>
			<path d="M 480 420 C 520 400, 520 370, 560 370" stroke=${C.ink} strokeWidth="3" fill="none" />
			<path d="M 480 480 C 520 520, 520 680, 560 690" stroke=${C.ink} strokeWidth="3" fill="none" />
		</svg>
		<${Version} x=${560} y=${250} label="Version 1" on=${B >= 1} still=${still} />
		<${Version} x=${560} y=${560} label="Version 2" on=${B >= 1} still=${still} delay=${120} />
		<div style=${{ ...box(110, 640, 400, 200), ...sans(19, { color: C.dim }), ...reveal(B >= 1, still) }}>One version is <b style=${{ color: C.red }}>our best workflow decomposition</b>, the other the <b>human reference</b>. Order randomised, service names neutral.</div>
		<div style=${{ ...box(1030, 250, 780, 600), border: `2.5px solid ${C.red}`, borderRadius: 18, background: '#fffdf8', padding: '18px 24px', boxSizing: 'border-box', ...reveal(B >= 2, still) }}>
			<div style=${hand(34, { color: C.red })}>for each version: rate 1 to 5</div>
			${CRITERIA.map(([t, m], i) => html`<div key=${m} style=${{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 16 }}>
				<div style=${{ flex: 1, ...sans(19) }}>${t} <span style=${{ color: C.dim, fontSize: 15 }}>(${m})</span></div>
				<div style=${{ display: 'flex', gap: 6, flex: 'none' }}>${[1, 2, 3, 4, 5].map((n) => html`<span key=${n} style=${{ width: 30, height: 30, borderRadius: 15, border: `2px solid ${C.ink}`, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', ...sans(15) }}>${n}</span>`)}</div></div>`)}
			<div style=${{ marginTop: 20, ...sans(19) }}>Would you accept this as a basis for decomposition?</div>
			<div style=${{ marginTop: 14, height: 54, border: `2px dashed ${C.dim}`, borderRadius: 10, padding: '8px 12px', boxSizing: 'border-box', ...sans(17, { color: C.dim }) }}>Any other comments?</div>
			<div style=${{ marginTop: 14, ...sans(16, { color: C.dim }) }}>every point of each scale is described · examples open on a click · no AI tools</div>
		</div>
		<div style=${{ ...box(1030, 872, 780, 60), ...hand(32), ...reveal(B >= 2, still) }}>each version is <span style=${{ color: C.red }}>rated</span>, the two are never compared</div>
		<${Inside} x=${110} y=${880} w=${400} label="How it was decided" drawer=${drawer} still=${still} />
		<${SlideSource}>meetings 26 Nov, 3 Dec · RQ4 protocol draft (planned; not run yet)</${SlideSource}>
	</${Stage}>`
}

// ------------------------------------------------------------------ RQ4: choosing our best, 51 → 8
const SYS = ['JPetStore', 'Spring PetClinic', 'PartsUnlimitedMRP', '7ep Demo']
const SYS_COLOR = ['#2f6fb5', '#c0578e', '#2e9e6e', '#6f675c']
const COUNTS = () => Table(['step', ...SYS], STEPS.map((st) => [st.label.replace(/^\d · /, ''), ...st.n.map(String)]), { align: ['left', 'right', 'right', 'right', 'right'], size: 17 })
const STEPS = [
	{ k: 'distinct', label: 'distinct decompositions', n: [10, 11, 13, 17], at: 0,
		rule: html`every valid output of the workflow, 8 models × 5 runs per system; identical <${Term} k="partition">partitions</${Term}> count once`,
		body: () => html`<div>${P('Only the workflow\'s own outputs: eight models, five runs each, on each of the four systems. Two outputs are the same decomposition if they put the same classes together; service names are ignored. A repeat adds nothing to look at, but how many runs produced it is kept: it becomes the support later.')}${P('Result: 51 distinct decompositions.')}${COUNTS()}</div>` },
	{ k: 'front', label: '1 · not beaten on every measure', n: [5, 6, 7, 17], at: 1,
		rule: html`kept unless another one is at least as good on all six <${Term} k="reference-free">reference-free measures</${Term}> and better on one: the <${Term} k="pareto-front" />`,
		body: () => html`<div>
			${P(html`A decomposition is dropped only if another one is at least as good on all six <${Term} k="reference-free">reference-free measures</${Term}> (CMod, CiD, DTP, DI, BCP, MF) and better on at least one. What remains is the <${Term} k="pareto-front" />.`)}
			${P(html`MF is the size balance the workflow itself uses: <b>MF = max(0, 100 · (1 − 0.6 · s_max − 0.4 · s_1))</b>, with s_max the share of classes in the largest service and s_1 the share of single-class services.`)}
			${P('No decomposition beats all the others on every measure, so a single winner does not exist. 7ep Demo loses nothing at this step: each of its 17 decompositions is best somewhere.')}${COUNTS()}</div>` },
	{ k: 'merged', label: '2 · near-copies merged', n: [2, 5, 3, 7], at: 1,
		rule: html`decompositions at most two <${Term} k="class-moves">class moves</${Term}> apart form one group, shown by its most frequent member, the <${Term} k="near-copy">representative</${Term}>`,
		body: () => html`<div>
			${P(html`<b>Distance.</b> Pair the services of two decompositions one to one so that the most classes stay in place; the classes left outside their partner service are the <${Term} k="class-moves">class moves</${Term}>. Two or fewer: near-copies.`)}
			${P(html`<b>Grouping.</b> Take the decompositions from the most to the least frequent (ties: produced by more models). The first one not yet in a group becomes a representative and absorbs every remaining decomposition within two moves of it. Repeat.`)}
			${P('The rating site shows only the representative; its near-copies add their runs to the group\'s support.')}
			${Note(html`Worked example with three toy decompositions: click <${Term} k="class-moves">class moves</${Term}> and <${Term} k="near-copy">representative</${Term}>.`, C.dim)}${COUNTS()}</div>` },
	{ k: 'oneoffs', label: '3 · one-offs dropped', n: [2, 2, 1, 4], at: 2,
		rule: html`groups that a single run produced (<${Term} k="support">support</${Term}> 1) are dropped: they are unlikely to come back`,
		body: () => html`<div>
			${P(html`<b>Support</b>: the runs behind a group, its representative's plus those of its near-copies. A group with support 1 came from one run of one model, and no other run produced it or anything within two class moves of it.`)}
			${P('Such a result is unlikely to come back if the workflow runs again, so it does not show what the workflow typically does. Spring PetClinic, for example: five groups after step 2, three of them one-offs, so two remain.')}${COUNTS()}</div>` },
	{ k: 'cap', label: '4 · at most three per system', n: [2, 2, 1, 3], at: 2,
		rule: html`the three groups with the highest support stay (ties: more models), so that rating stays short`,
		body: () => html`<div>${P('At most three candidates per system, the highest support first (ties: more models). Only 7ep Demo had four groups left; its least supported one was dropped.')}${P('Result: 8 candidates. PartsUnlimitedMRP has one, so the raters only confirm it.')}${COUNTS()}</div>` },
]
export function FunnelScene({ b, still }) {
	const B = still ? 2 : b
	const X0 = 860, unit = 15.5, rowY = (i) => 268 + i * 124
	const limits = { id: 'limits', label: 'Our choices and their limits', render: () => html`<div>${List([
		'The thresholds are ours: two class moves for a near-copy, support of at least two runs, three candidates per system.',
		'The representative of a group is its most frequent member, not its best-scoring one.',
		'Grouping is greedy and compares with the representative only: a decomposition two moves from a member but three from the representative starts its own group.',
		'Near-copies are looked for only among the decompositions left after step 1, so a dropped decomposition adds no support.',
		'Frequency is a proxy for "typical"; it says nothing about quality, which is what the raters judge.',
	])}${P('Source: metric-shortlist.md and build_pool.py in the internal-rating folder.', { fontSize: 16, color: C.dim })}</div>` }
	return html`<${Stage} still=${still}>
		<div style=${{ ...box(X0, 236, 960, 30), display: 'flex', gap: 24, ...sans(17, { color: C.dim }) }}>
			${SYS.map((s, i) => html`<span key=${s}><span style=${{ display: 'inline-block', width: 14, height: 14, borderRadius: 3, background: SYS_COLOR[i], marginRight: 7 }} />${s}</span>`)}
		</div>
		${STEPS.map((st, i) => {
			const total = st.n.reduce((a, v) => a + v, 0)
			let acc = 0
			const drawer = { title: st.label.replace(/^\d · /, ''), kicker: 'choosing our best', tabs: [{ id: 'rule', label: 'The rule', render: st.body }, limits] }
			return html`<div key=${st.k} style=${reveal(B >= st.at, still, { delay: st.at && i % 2 === 0 ? 150 : 0 })}>
				<${Card} drawer=${drawer} still=${still} style=${{ left: 110, top: rowY(i) - 8, width: 720, height: 112, padding: '8px 46px 8px 18px', border: `2px solid ${C.line}`, boxShadow: 'none' }}>
					<div style=${hand(30, { whiteSpace: 'nowrap' })}>${st.label}</div>
					<div style=${sans(17, { color: C.dim, lineHeight: 1.35, marginTop: 4 })}>${st.rule}</div>
					<span style=${{ position: 'absolute', right: 14, top: 10, ...sans(18, { color: C.red, fontWeight: 600 }) }}>⌕</span>
				</${Card}>
				${st.n.map((v, j) => { const x = X0 + acc * unit; acc += v; return html`<div key=${j} title=${`${SYS[j]}: ${v}`} style=${{ ...box(x, rowY(i) + 18, Math.max(v * unit - 3, 4), 60), background: SYS_COLOR[j], borderRadius: 6, opacity: 0.85 }} />` })}
				<div style=${{ ...box(X0 + total * unit + 14, rowY(i) + 20, 200, 60), ...hand(46, { color: i === STEPS.length - 1 ? C.red : C.ink }) }}>${total}</div>
			</div>`
		})}
		<div style=${{ ...box(110, 900, 1700, 80), ...sans(20, { color: C.dim }), ...reveal(B >= 2, still) }}>
			8 candidates go to the internal rating: JPetStore 2 · Spring PetClinic 2 · PartsUnlimitedMRP 1 · 7ep Demo 3. C2C is never used. Click a step for its full rule, a dotted term for its definition and a worked example.
		</div>
		<${SlideSource}>internal-rating pool (metric-shortlist.md, build_pool.py) · meeting 3 Dec</${SlideSource}>
	</${Stage}>`
}

// ------------------------------------------------------------------ RQ4: the internal rating
const Node = ({ x, y, w, h, children, color = C.ink, on = true, still, delay = 0, dashed }) => html`<div style=${{ ...box(x, y, w, h), border: `2.5px ${dashed ? 'dashed' : 'solid'} ${color}`, borderRadius: 16, background: '#fffdf8', padding: '12px 16px', boxSizing: 'border-box', ...reveal(on, still, { delay }) }}>${children}</div>`
export function RatingScene({ b, still }) {
	const B = still ? 2 : b
	const go = useGo()
	const drawer = {
		title: 'The internal rating', kicker: 'choosing our best',
		tabs: [
			{ id: 'cands', label: 'Candidates per system', render: () => html`<div>${Table(['system', 'candidates', 'note'], [
				['JPetStore', '2', ''], ['Spring PetClinic', '2', ''], ['PartsUnlimitedMRP', '1', 'one candidate: the raters confirm it'], ['7ep Demo', '3', ''],
			], { align: ['left', 'right', 'left'] })}${Note('How often each candidate was produced, and by which models, is kept out of this deck until the rating is over, so that it cannot sway the raters.')}</div>` },
			{ id: 'site', label: 'The rating site', render: () => html`<div>${List([
				'Raters pick who they are, then go system by system.',
				'Per candidate: a map of the services and the dependencies between them, the six measures as bars with the best value marked, and every class as a chip.',
				'Clicking a class opens what it does, its package, its dependencies (and where they land in each candidate), the tables it uses, the use cases it takes part in, its methods and its source.',
				'Each rater saves a best pick, an optional second pick, and a comment. Saves are kept; the latest counts.',
				'The two primary raters never see each other\'s picks; the tie-breakers see only whether they agree.',
				'The link is shared privately, never in this deck.',
			])}</div>` },
			{ id: 'noc2c', label: 'Why no C2C', render: () => html`<div>${P('C2C measures how close a decomposition is to the human reference. The practitioners will see that same reference next to ours, so choosing our best by C2C would favour the candidate that looks most like the human one, and bias the very comparison RQ4 makes.')}</div>` },
		],
	}
	return html`<${Stage} still=${still}>
		<${Node} x=${110} y=${300} w=${300} h=${150}><div style=${hand(34)}>8 candidates</div><div style=${sans(17, { color: C.dim })}>from the pruning, shuffled, labelled A, B, C</div></${Node}>
		<${Node} x=${500} y=${250} w=${340} h=${110}><div style=${hand(32)}>Aneesh</div><div style=${sans(16, { color: C.dim })}>best · optional second · comment</div></${Node}>
		<${Node} x=${500} y=${390} w=${340} h=${110}><div style=${hand(32)}>Eoan</div><div style=${sans(16, { color: C.dim })}>blind to each other</div></${Node}>
		<svg width="1920" height="1080" style=${{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none' }}>
			<path d="M 410 360 L 498 305 M 410 390 L 498 445" stroke=${C.ink} strokeWidth="3" fill="none" />
			<g style=${reveal(B >= 1, still)}>
				<path d="M 842 305 L 960 360 M 842 445 L 960 390" stroke=${C.ink} strokeWidth="3" fill="none" />
				<path d="M 1040 300 L 1040 250 L 1180 250" stroke=${C.fix} strokeWidth="3" fill="none" />
				<path d="M 1040 450 L 1040 540 L 1180 540" stroke=${C.red} strokeWidth="3" fill="none" />
				<path d="M 1500 250 L 1600 250 L 1600 320 M 1500 540 L 1600 540 L 1600 470" stroke=${C.ink} strokeWidth="3" fill="none" />
			</g>
		</svg>
		<div style=${{ ...box(960, 300, 160, 150), ...reveal(B >= 1, still) }}>
			<div style=${{ ...box(25, 0, 110, 110), transform: 'rotate(45deg)', border: `2.5px solid ${C.ink}`, background: '#fffdf8', borderRadius: 10 }} />
			<div style=${{ ...box(0, 32, 160, 50), textAlign: 'center', ...hand(26) }}>same best?</div>
		</div>
		<${Node} x=${1180} y=${210} w=${320} h=${80} color=${C.fix} on=${B >= 1} still=${still}><div style=${hand(30, { color: C.fix })}>yes: decided</div></${Node}>
		<${Node} x=${1180} y=${485} w=${320} h=${120} color=${C.red} on=${B >= 1} still=${still}><div style=${hand(28, { color: C.red })}>no: Henry · Karthik · Roberta</div><div style=${sans(16, { color: C.dim })}>a strict majority decides</div></${Node}>
		<${Node} x=${1440} y=${320} w=${370} h=${150} on=${B >= 1} still=${still}><div style=${hand(30)}>one per system</div><div style=${sans(16, { color: C.dim })}>goes to the practitioners, next to the human reference</div></${Node}>
		<div style=${{ ...box(110, 650, 1700, 230), ...reveal(B >= 2, still) }}>
			<div style=${hand(34)}>what a rater sees, and what not</div>
			<div style=${{ display: 'flex', gap: 30, marginTop: 10 }}>
				<div style=${{ flex: 1, ...sans(19) }}><span style=${{ color: C.fix, fontWeight: 700 }}>sees:</span> the services as a map, the six reference-free measures, and for any class what it does, what it depends on, its tables and use cases</div>
				<div style=${{ flex: 1, ...sans(19) }}><span style=${{ color: C.red, fontWeight: 700 }}>does not see:</span> the approach or model behind a candidate, how often it was produced, or C2C</div>
			</div>
		</div>
		<${Inside} x=${110} y=${900} w=${360} label="Candidates and the site" drawer=${drawer} still=${still} />
		<div ...${SHIELD} class="tp-btn" onClick=${(e) => { e.stopPropagation(); if (idx('p4-rq4-funnel') >= 0) go(idx('p4-rq4-funnel')) }}
			style=${{ ...box(500, 900, 380, 50), pointerEvents: 'all', cursor: 'pointer', ...sans(19, { color: C.dim }), display: 'flex', alignItems: 'center' }}>← how the 8 were chosen</div>
		<${SlideSource}>meetings 26 Nov, 3 Dec · internal-rating site</${SlideSource}>
	</${Stage}>`
}
