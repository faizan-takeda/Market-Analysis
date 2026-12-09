(()=>{
"use strict";
// Leadership presentation layer. All underlying React controls, data and handlers remain intact.
const profiles={
  "/": {
    "view": "Executive briefing",
    "goal": "Read the evidence-led story from competitive change to implications for Takeda.",
    "metrics": [
      [
        "Sources",
        524
      ],
      [
        "Claims",
        1401
      ],
      [
        "Reports",
        198
      ]
    ],
    "chart": "Claim support status",
    "values": {
      "SUPPORTED": 1188,
      "PARTIALLY_SUPPORTED": 166,
      "INCONCLUSIVE": 19,
      "NEEDS_MORE_RESEARCH": 27,
      "CONTRADICTED": 1
    },
    "links": [
      "/companies",
      "/takeda-baseline",
      "/future"
    ],
    "layout": "narrative"
  },
  "/companies": {
    "view": "Competitive landscape",
    "goal": "Compare peer operating models before opening company-specific evidence.",
    "metrics": [
      [
        "Peer dossiers",
        3
      ],
      [
        "Company reports",
        54
      ]
    ],
    "chart": "Claim records by company",
    "values": {
      "ABBV": 339,
      "JNJ": 331,
      "LLY": 386,
      "TAK": 292,
      "MULTI": 1,
      "INDUSTRY": 99
    },
    "links": [
      "/powerhouses",
      "/differentiators",
      "/companies/compare"
    ],
    "layout": "directory"
  },
  "/companies/lly": {
    "view": "Company dossier",
    "goal": "Navigate the dossier by business, pipeline, capabilities and evidence gaps. Financial units remain as reported.",
    "metrics": [
      [
        "Company-tagged reports",
        13
      ],
      [
        "Company-linked claims",
        386
      ],
      [
        "Timeline events",
        41
      ]
    ],
    "chart": "Company-linked claims by status",
    "values": {
      "SUPPORTED": 352,
      "INCONCLUSIVE": 4,
      "PARTIALLY_SUPPORTED": 25,
      "NEEDS_MORE_RESEARCH": 5
    },
    "links": [
      "/powerhouses",
      "/pipeline",
      "/takeda"
    ],
    "layout": "dossier"
  },
  "/companies/jnj": {
    "view": "Company dossier",
    "goal": "Navigate the dossier by business, pipeline, capabilities and evidence gaps. Financial units remain as reported.",
    "metrics": [
      [
        "Company-tagged reports",
        14
      ],
      [
        "Company-linked claims",
        331
      ],
      [
        "Timeline events",
        56
      ]
    ],
    "chart": "Company-linked claims by status",
    "values": {
      "SUPPORTED": 300,
      "PARTIALLY_SUPPORTED": 27,
      "NEEDS_MORE_RESEARCH": 1,
      "INCONCLUSIVE": 3
    },
    "links": [
      "/powerhouses",
      "/pipeline",
      "/takeda"
    ],
    "layout": "dossier"
  },
  "/companies/abbvie": {
    "view": "Company dossier",
    "goal": "Navigate the dossier by business, pipeline, capabilities and evidence gaps. Financial units remain as reported.",
    "metrics": [
      [
        "Company-tagged reports",
        13
      ],
      [
        "Company-linked claims",
        339
      ],
      [
        "Timeline events",
        47
      ]
    ],
    "chart": "Company-linked claims by status",
    "values": {
      "SUPPORTED": 301,
      "PARTIALLY_SUPPORTED": 31,
      "NEEDS_MORE_RESEARCH": 2,
      "INCONCLUSIVE": 4,
      "CONTRADICTED": 1
    },
    "links": [
      "/powerhouses",
      "/pipeline",
      "/takeda"
    ],
    "layout": "dossier"
  },
  "/takeda-baseline": {
    "view": "Company dossier",
    "goal": "Navigate the dossier by business, pipeline, capabilities and evidence gaps. Financial units remain as reported.",
    "metrics": [
      [
        "Company-tagged reports",
        16
      ],
      [
        "Company-linked claims",
        292
      ],
      [
        "Timeline events",
        40
      ]
    ],
    "chart": "Company-linked claims by status",
    "values": {
      "SUPPORTED": 222,
      "PARTIALLY_SUPPORTED": 40,
      "INCONCLUSIVE": 10,
      "NEEDS_MORE_RESEARCH": 20
    },
    "links": [
      "/powerhouses",
      "/pipeline",
      "/takeda"
    ],
    "layout": "dossier"
  },
  "/companies/compare": {
    "view": "Comparative research",
    "goal": "Read cross-company reports alongside financial and operating-model comparisons.",
    "metrics": [
      [
        "Reports in scope",
        14
      ],
      [
        "Claim references (not unique)",
        1283
      ]
    ],
    "chart": "Referenced claims by status",
    "values": {
      "SUPPORTED": 500,
      "PARTIALLY_SUPPORTED": 65,
      "INCONCLUSIVE": 13,
      "NEEDS_MORE_RESEARCH": 5
    },
    "links": [
      "/powerhouses",
      "/differentiators"
    ],
    "layout": "directory"
  },
  "/powerhouses": {
    "view": "Financial intelligence",
    "goal": "Compare reported financial performance without mixing USD and JPY units.",
    "metrics": [
      [
        "Peer companies",
        3
      ],
      [
        "Financial datasets",
        4
      ],
      [
        "Product revenue series",
        16
      ]
    ],
    "chart": "Financial concepts by company",
    "values": {
      "LLY": 14,
      "JNJ": 13,
      "ABBV": 14,
      "TAK": 9
    },
    "links": [
      "/companies",
      "/commercial",
      "/pipeline"
    ],
    "layout": "analytics"
  },
  "/differentiators": {
    "view": "Operating mechanisms",
    "goal": "Examine the mechanisms of competitive advantage, not just company-level narratives.",
    "metrics": [
      [
        "Mechanism cards",
        14
      ],
      [
        "Moat entries",
        15
      ]
    ],
    "chart": "Mechanism cards by type",
    "values": {
      "mechanism_card": 14,
      "moat": 15
    },
    "links": [
      "/data-ai",
      "/takeda"
    ],
    "layout": "mechanisms"
  },
  "/commercial": {
    "view": "Market intelligence",
    "goal": "Trace launch, access and patient delivery to transferable commercial capabilities.",
    "metrics": [
      [
        "Reports in scope",
        11
      ],
      [
        "Claim references (not unique)",
        255
      ]
    ],
    "chart": "Referenced claims by status",
    "values": {
      "SUPPORTED": 90,
      "PARTIALLY_SUPPORTED": 18,
      "INCONCLUSIVE": 3,
      "NEEDS_MORE_RESEARCH": 4
    },
    "links": [
      "/powerhouses",
      "/policy",
      "/takeda"
    ],
    "layout": "analysis"
  },
  "/rd": {
    "view": "R&D intelligence",
    "goal": "Compare approvals and setbacks alongside scientific platform and pipeline evidence.",
    "metrics": [
      [
        "Approval records",
        46
      ],
      [
        "Setback records",
        20
      ],
      [
        "R&D reports",
        23
      ]
    ],
    "chart": "Approval records by company",
    "values": {
      "LLY": 14,
      "JNJ": 13,
      "ABBV": 13,
      "TAK": 6
    },
    "links": [
      "/pipeline",
      "/companies"
    ],
    "layout": "analytics"
  },
  "/pipeline": {
    "view": "Pipeline intelligence",
    "goal": "Compare dated pipeline and exclusivity events; distinguish observed events from future exposure.",
    "metrics": [
      [
        "Exclusivity events",
        8
      ],
      [
        "Approvals",
        46
      ],
      [
        "Setbacks",
        20
      ]
    ],
    "chart": "Exclusivity events by company",
    "values": {
      "ABBV": 1,
      "TAK": 3,
      "JNJ": 1,
      "LLY": 3
    },
    "links": [
      "/rd",
      "/takeda-baseline"
    ],
    "layout": "timeline"
  },
  "/data-ai": {
    "view": "Technology intelligence",
    "goal": "Distinguish concepts, pilots, operational deployments and demonstrated outcomes.",
    "metrics": [
      [
        "Maturity-tagged records",
        110
      ],
      [
        "Matrix initiatives",
        33
      ],
      [
        "Mechanism cards",
        14
      ]
    ],
    "chart": "Recorded maturity categories",
    "values": {
      "CONCEPT": 19,
      "OPERATIONAL": 43,
      "PILOT": 30,
      "PROTOTYPE": 10,
      "DEMONSTRATED_OUTCOME": 8
    },
    "links": [
      "/observatory",
      "/differentiators"
    ],
    "layout": "maturity"
  },
  "/observatory": {
    "view": "Technology observatory",
    "goal": "Distinguish concepts, pilots, operational deployments and demonstrated outcomes.",
    "metrics": [
      [
        "Maturity-tagged records",
        110
      ],
      [
        "Matrix initiatives",
        33
      ],
      [
        "Mechanism cards",
        14
      ]
    ],
    "chart": "Recorded maturity categories",
    "values": {
      "CONCEPT": 19,
      "OPERATIONAL": 43,
      "PILOT": 30,
      "PROTOTYPE": 10,
      "DEMONSTRATED_OUTCOME": 8
    },
    "links": [
      "/data-ai",
      "/differentiators"
    ],
    "layout": "maturity"
  },
  "/partnerships": {
    "view": "External innovation",
    "goal": "Examine how peers acquire innovation, keeping deal announcements distinct from outcome evidence.",
    "metrics": [
      [
        "Deal inventory rows",
        56
      ],
      [
        "Relationship edges",
        49
      ]
    ],
    "chart": "Deal inventory by company",
    "values": {
      "LLY": 17,
      "JNJ": 13,
      "ABBV": 16,
      "TAK": 10
    },
    "links": [
      "/ecosystem",
      "/differentiators"
    ],
    "layout": "analytics"
  },
  "/ecosystem": {
    "view": "Ecosystem intelligence",
    "goal": "Inspect recorded relationships and underlying claims; edges do not establish causation.",
    "metrics": [
      [
        "Deal relationship edges",
        49
      ],
      [
        "Knowledge graph nodes",
        260
      ]
    ],
    "chart": "Deal relationship types",
    "values": {
      "acquisition": 21,
      "asset_acquisition": 7,
      "co_innovation_partnership": 1,
      "platform_distribution": 1,
      "divestiture": 2,
      "license": 6,
      "license_option": 1,
      "research_collaboration_option": 1,
      "co_development": 1,
      "co_commercialization": 1,
      "license_equity_option": 1,
      "jv_dissolution": 1,
      "collaboration_terminated": 2,
      "venture_platform_membership": 3
    },
    "links": [
      "/partnerships",
      "/research-graph"
    ],
    "layout": "network"
  },
  "/policy": {
    "view": "Policy intelligence",
    "goal": "Separate policy exposure from announcements, litigation and unresolved questions.",
    "metrics": [
      [
        "Reports in scope",
        7
      ],
      [
        "Claim references (not unique)",
        61
      ]
    ],
    "chart": "Referenced claims by status",
    "values": {
      "SUPPORTED": 47,
      "PARTIALLY_SUPPORTED": 7,
      "INCONCLUSIVE": 1,
      "NEEDS_MORE_RESEARCH": 1
    },
    "links": [
      "/commercial",
      "/uncertainty"
    ],
    "layout": "analysis"
  },
  "/takeda": {
    "view": "Takeda implications",
    "goal": "Assess what can transfer, what needs adaptation and what requires internal validation.",
    "metrics": [
      [
        "Transfer lessons",
        21
      ],
      [
        "Public baseline capabilities",
        16
      ],
      [
        "Validation backlog",
        14
      ]
    ],
    "chart": "Public baseline capability classes",
    "values": {
      "EXISTING_STRENGTH": 6,
      "EXISTING_BUT_UNDERDEVELOPED": 4,
      "POTENTIAL_NEW_CAPABILITY": 1,
      "EVIDENCE_GAP": 4,
      "OTHER": 1
    },
    "links": [
      "/takeda-baseline",
      "/strategy"
    ],
    "layout": "mechanisms"
  },
  "/future": {
    "view": "Strategic agenda",
    "goal": "Navigate forward-looking research from domain changes to capital allocation and execution.",
    "metrics": [
      [
        "Candidate bets",
        18
      ],
      [
        "Scenario portfolios",
        3
      ],
      [
        "Milestones",
        54
      ]
    ],
    "chart": "Candidate bets by horizon",
    "values": {
      "H1": 10,
      "H2": 6,
      "H3": 2
    },
    "links": [
      "/strategy",
      "/portfolio",
      "/roadmap"
    ],
    "layout": "directory"
  },
  "/future/pharma": {
    "view": "Future operating model",
    "goal": "Explore domain-level hypotheses for the future pharmaceutical operating model.",
    "metrics": [
      [
        "Reports in scope",
        9
      ],
      [
        "Claim references (not unique)",
        253
      ]
    ],
    "chart": "Referenced claims by status",
    "values": {
      "SUPPORTED": 118,
      "PARTIALLY_SUPPORTED": 57,
      "INCONCLUSIVE": 9,
      "NEEDS_MORE_RESEARCH": 14
    },
    "links": [
      "/future/analogies",
      "/strategy"
    ],
    "layout": "analysis"
  },
  "/future/analogies": {
    "view": "Platform analogies",
    "goal": "Examine platform analogies as hypotheses, not proof that a model transfers to pharma.",
    "metrics": [
      [
        "Reports in scope",
        2
      ],
      [
        "Claim references (not unique)",
        113
      ]
    ],
    "chart": "Referenced claims by status",
    "values": {
      "SUPPORTED": 54,
      "PARTIALLY_SUPPORTED": 40,
      "INCONCLUSIVE": 5,
      "NEEDS_MORE_RESEARCH": 8
    },
    "links": [
      "/future/pharma",
      "/takeda"
    ],
    "layout": "analysis"
  },
  "/future/other": {
    "view": "Supporting strategic cases",
    "goal": "Read the supporting financial, investment and strategic cases in their original form.",
    "metrics": [
      [
        "Reports in scope",
        10
      ],
      [
        "Claim references (not unique)",
        604
      ]
    ],
    "chart": "Referenced claims by status",
    "values": {
      "SUPPORTED": 163,
      "PARTIALLY_SUPPORTED": 77,
      "INCONCLUSIVE": 8,
      "NEEDS_MORE_RESEARCH": 17
    },
    "links": [
      "/strategy",
      "/portfolio"
    ],
    "layout": "analysis"
  },
  "/future/scenarios": {
    "view": "Scenario planning",
    "goal": "Compare conditional futures and stress cases; none are forecasts.",
    "metrics": [
      [
        "Scenarios",
        5
      ],
      [
        "Stress cases",
        1
      ]
    ],
    "chart": "Candidate bets by horizon (context)",
    "values": {
      "H1": 10,
      "H2": 6,
      "H3": 2
    },
    "links": [
      "/portfolio",
      "/future/council"
    ],
    "layout": "scenarios"
  },
  "/future/council": {
    "view": "Challenge and assurance",
    "goal": "Review dissent, counterarguments and unreviewed assumptions before advancing a bet.",
    "metrics": [
      [
        "Council reviews",
        119
      ],
      [
        "Disagreements",
        17
      ],
      [
        "Counterarguments",
        95
      ]
    ],
    "chart": "Council review verdicts",
    "values": {
      "conditional": 64,
      "support": 45,
      "oppose": 10
    },
    "links": [
      "/strategy",
      "/uncertainty"
    ],
    "layout": "assurance"
  },
  "/strategy": {
    "view": "Investment thesis",
    "goal": "Assess each candidate bet, its prerequisites, assumptions and decision gates before committing capital.",
    "metrics": [
      [
        "Candidate bets",
        18
      ],
      [
        "Assumptions",
        37
      ],
      [
        "Stage gates",
        69
      ]
    ],
    "chart": "Candidate bets by decision",
    "values": {
      "BUILD": 4,
      "EXPERIMENT": 3,
      "INVEST": 1,
      "PARTNER": 5,
      "REJECT": 4,
      "DEFER": 1
    },
    "links": [
      "/portfolio",
      "/roadmap",
      "/future/council"
    ],
    "layout": "decision"
  },
  "/portfolio": {
    "view": "Capital allocation",
    "goal": "Explore allocation sensitivity using research assumptions; figures are not Takeda budgets.",
    "metrics": [
      [
        "Base portfolios",
        3
      ],
      [
        "Candidate bets",
        18
      ]
    ],
    "chart": "Base portfolio allocations (USD m, simulated)",
    "values": {
      "capital_constrained": 1130,
      "balanced": 1920,
      "ambitious": 3155
    },
    "links": [
      "/strategy",
      "/future/scenarios"
    ],
    "layout": "simulator"
  },
  "/roadmap": {
    "view": "Execution roadmap",
    "goal": "Review milestones, dependencies and decision gates as a proposed execution sequence.",
    "metrics": [
      [
        "Milestones",
        54
      ],
      [
        "Stage gates",
        69
      ]
    ],
    "chart": "Proposed milestones by year",
    "values": {
      "2027": 19,
      "2028": 9,
      "2029": 6,
      "2030": 2,
      "2031": 3,
      "2032": 4,
      "2033": 2,
      "2034": 1,
      "2035": 2,
      "2036": 2,
      "2037": 1,
      "2038": 2,
      "2040": 1
    },
    "links": [
      "/strategy",
      "/portfolio"
    ],
    "layout": "timeline"
  },
  "/uncertainty": {
    "view": "Evidence assurance",
    "goal": "Inspect weak, contrary and unresolved evidence; confidence labels are not probabilities.",
    "metrics": [
      [
        "Claims",
        1401
      ],
      [
        "Claims with contrary evidence",
        113
      ],
      [
        "Conflict records",
        110
      ]
    ],
    "chart": "Claim support status",
    "values": {
      "SUPPORTED": 1188,
      "PARTIALLY_SUPPORTED": 166,
      "INCONCLUSIVE": 19,
      "NEEDS_MORE_RESEARCH": 27,
      "CONTRADICTED": 1
    },
    "links": [
      "/conflicts",
      "/coverage"
    ],
    "layout": "assurance"
  },
  "/evidence": {
    "view": "Research assurance",
    "goal": "Review provenance and completeness before using evidence in decisions.",
    "metrics": [
      [
        "Sources",
        524
      ],
      [
        "Claims",
        1401
      ],
      [
        "Reports",
        198
      ]
    ],
    "chart": "Sources by credibility tier",
    "values": {
      "T1_primary_official": 294,
      "T2_company_published": 136,
      "T3_independent_reporting": 80,
      "T4_expert_opinion": 13,
      "T5_speculative": 1
    },
    "links": [
      "/encyclopedia",
      "/sources",
      "/coverage"
    ],
    "layout": "directory"
  },
  "/encyclopedia": {
    "view": "Claim registry",
    "goal": "Find original claim statements, evidence status and source locators.",
    "metrics": [
      [
        "Claims",
        1401
      ],
      [
        "Supported claims",
        1188
      ]
    ],
    "chart": "Claim kinds",
    "values": {
      "FACT": 1262,
      "INTERPRETATION": 108,
      "HYPOTHESIS": 21,
      "RECOMMENDATION": 10
    },
    "links": [
      "/sources",
      "/uncertainty"
    ],
    "layout": "registry"
  },
  "/sources": {
    "view": "Source registry",
    "goal": "Search publications by publisher, credibility tier and access status.",
    "metrics": [
      [
        "Source records",
        524
      ],
      [
        "Credibility tiers",
        5
      ]
    ],
    "chart": "Source credibility tiers",
    "values": {
      "T1_primary_official": 294,
      "T2_company_published": 136,
      "T3_independent_reporting": 80,
      "T4_expert_opinion": 13,
      "T5_speculative": 1
    },
    "links": [
      "/encyclopedia",
      "/coverage"
    ],
    "layout": "registry"
  },
  "/conflicts": {
    "view": "Audit trail",
    "goal": "Inspect amendments and reviewer reports rather than treating every claim as settled.",
    "metrics": [
      [
        "Conflict and amendment records",
        110
      ],
      [
        "Citation audit reports",
        8
      ]
    ],
    "chart": "Amendments by type",
    "values": {
      "status_adjusted_at_merge": 1,
      "audit_amendment": 82,
      "audit_proposal": 27
    },
    "links": [
      "/uncertainty",
      "/coverage"
    ],
    "layout": "assurance"
  },
  "/coverage": {
    "view": "Coverage ledger",
    "goal": "Identify source-family coverage and what remains unreviewed.",
    "metrics": [
      [
        "Source-family ledger rows",
        112
      ],
      [
        "Registered sources",
        524
      ]
    ],
    "chart": "Coverage ledger status",
    "values": {
      "partially_reviewed": 36,
      "reviewed": 42,
      "not_started": 23,
      "discovered": 11
    },
    "links": [
      "/sources",
      "/method"
    ],
    "layout": "registry"
  },
  "/method": {
    "view": "Research methodology",
    "goal": "Understand the protocol and rubric used to gather and judge evidence.",
    "metrics": [
      [
        "Method reports",
        5
      ],
      [
        "Workflow nodes",
        26
      ]
    ],
    "chart": "Research workflow node status",
    "values": {
      "done": 25,
      "pending": 1
    },
    "links": [
      "/research-graph",
      "/runs"
    ],
    "layout": "analysis"
  },
  "/research-graph": {
    "view": "Research workflow",
    "goal": "Inspect research dependencies in the process map.",
    "metrics": [
      [
        "Workflow nodes",
        26
      ],
      [
        "Workflow edges",
        33
      ]
    ],
    "chart": "Workflow node status",
    "values": {
      "done": 25,
      "pending": 1
    },
    "links": [
      "/method",
      "/runs"
    ],
    "layout": "network"
  },
  "/runs": {
    "view": "Research operations",
    "goal": "Review experiments, questions and the outstanding research backlog.",
    "metrics": [
      [
        "Experiment records",
        5
      ],
      [
        "Backlog records",
        6
      ]
    ],
    "chart": "Backlog records by priority",
    "values": {
      "1": 4,
      "2": 2
    },
    "links": [
      "/state",
      "/method"
    ],
    "layout": "registry"
  },
  "/state": {
    "view": "Research status",
    "goal": "Review the supplied snapshot and remaining work.",
    "metrics": [
      [
        "Tracked dataset categories",
        13
      ],
      [
        "Reports",
        198
      ],
      [
        "Indexed passages",
        3214
      ]
    ],
    "chart": "Selected research record counts",
    "values": {
      "timeline_events": 184,
      "approvals": 46,
      "setbacks": 20,
      "deal_inventory_rows": 56,
      "takeda_backlog": 14
    },
    "links": [
      "/runs",
      "/coverage"
    ],
    "layout": "assurance"
  },
  "/reports": {
    "view": "Research library",
    "goal": "Find complete research reports by topic and title.",
    "metrics": [
      [
        "Reports",
        198
      ],
      [
        "Research pillars",
        9
      ]
    ],
    "chart": "Reports by pillar",
    "values": {
      "evidence": 64,
      "companies": 54,
      "takeda": 16,
      "dataai": 6,
      "commercial": 7,
      "partnerships": 6,
      "rd": 7,
      "policy": 7,
      "future": 31
    },
    "links": [
      "/evidence",
      "/encyclopedia"
    ],
    "layout": "registry"
  },
  "/ask": {
    "view": "Research Q&A",
    "goal": "Ask the corpus using grounded browser search.",
    "metrics": [
      [
        "Indexed passages",
        3214
      ],
      [
        "Claim records",
        1401
      ]
    ],
    "chart": "Evidence kinds",
    "values": {
      "FACT": 1262,
      "INTERPRETATION": 108,
      "HYPOTHESIS": 21,
      "RECOMMENDATION": 10
    },
    "links": [
      "/encyclopedia",
      "/coverage"
    ],
    "layout": "qa"
  }
};
const names={'/companies':'Company intelligence','/companies/compare':'Cross-company reports','/powerhouses':'Financial comparison','/differentiators':'Competitive mechanisms','/commercial':'Commercial & access','/rd':'R&D intelligence','/pipeline':'Pipeline & LOE','/data-ai':'Data, AI & robotics','/observatory':'Technology observatory','/partnerships':'Partnerships','/ecosystem':'Ecosystem map','/policy':'Policy & regulation','/takeda-baseline':'Takeda baseline','/takeda':'Transfer to Takeda','/future':'Future plan','/future/pharma':'Future of pharma','/future/analogies':'Platform analogies','/future/scenarios':'Scenarios','/future/council':'Challenge & dissent','/strategy':'Candidate bets','/portfolio':'Capital allocation','/roadmap':'Execution roadmap','/uncertainty':'Uncertainty','/evidence':'Evidence overview','/encyclopedia':'Claim registry','/sources':'Source registry','/conflicts':'Conflicts & audits','/coverage':'Coverage','/method':'Research methodology','/research-graph':'Research workflow','/runs':'Research experiments','/state':'Project state','/reports':'All reports','/ask':'Research Q&A'};
const escape=s=>String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const label=s=>({LLY:'Lilly',JNJ:'J&J',ABBV:'AbbVie',TAK:'Takeda',MULTI:'Multiple companies',INDUSTRY:'Industry',H1:'H1',H2:'H2',H3:'H3'}[s]||String(s).replaceAll('_',' ').toLowerCase().replace(/^./,x=>x.toUpperCase()));
const path=()=>location.hash.slice(1).split('?')[0]||'/';
let lastMain=null,lastPath='',frame=0;
function briefing(main,p){
 const h=main.querySelector('h1');if(!h)return;
 const target=h.closest('.hero')||h;
 let after=target; if(target===h&&h.nextElementSibling?.matches('.lede'))after=h.nextElementSibling;
 const card=document.createElement('section');card.className='lead-brief';card.setAttribute('aria-label','Research scope and related analysis');
 const vals=Object.entries(p.values).sort((a,b)=>b[1]-a[1]);const max=Math.max(1,...vals.map(x=>x[1]));
 card.innerHTML=`<div class="lead-summary"><div class="lead-kicker">${escape(p.view)} · Research scope</div><p>${escape(p.goal)}</p><div class="lead-metrics">${p.metrics.map(([k,v])=>`<div><strong>${Number(v).toLocaleString()}</strong><span>${escape(k)}</span></div>`).join('')}</div><nav class="lead-links" aria-label="Related analysis">${p.links.map(x=>`<a href="#${x}">${escape(names[x]||x)} <span aria-hidden="true">→</span></a>`).join('')}</nav></div><div class="lead-chart"><div class="lead-charttitle">${escape(p.chart)}</div>${vals.length>1?`<div class="lead-bars">${vals.map(([k,v])=>`<div class="lead-bar"><span>${escape(label(k))}</span><div class="lead-track" aria-hidden="true"><i style="width:${100*v/max}%"></i></div><b>${Number(v).toLocaleString()}</b></div>`).join('')}</div>`:vals.map(([k,v])=>`<div class="lead-single"><b>${v}</b><span>${escape(label(k))}</span></div>`).join('')}<small>${p.layout==='simulator'?'Scenario inputs from the research; not Takeda budgets.':'Counts from the supplied research snapshot.'}</small></div>`;
 after.after(card);main.dataset.leadLayout=p.layout;
}
function contents(main){
 const headings=[...main.querySelectorAll('h2')].filter(h=>!h.closest('.md,.drawer,.lead-brief,.panel,.rcard,.narr,.bet,.embed,.reader')&&h.textContent.trim());
 // Narratives contain section headings inside their story cards.
 if(main.dataset.leadLayout==='narrative')headings.push(...main.querySelectorAll('.narr h2'));
 const unique=[...new Set(headings)].filter(h=>h.getClientRects().length);let nav=main.querySelector('.lead-contents');
 if(unique.length<2){nav?.remove();return}
 const signature=unique.map(h=>h.textContent).join('|');if(nav?.dataset.signature===signature)return;
 if(!nav){nav=document.createElement('nav');nav.className='lead-contents';nav.setAttribute('aria-label','On this page');(main.querySelector('.lead-brief')||main.querySelector('.hero')||main.querySelector('h1')).after(nav)}
 nav.dataset.signature=signature;nav.replaceChildren();const title=document.createElement('span');title.textContent='On this page';nav.append(title);
 unique.forEach((h,i)=>{const b=document.createElement('button');b.type='button';b.textContent=h.textContent.trim();b.onclick=()=>{h.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});h.tabIndex=-1;h.focus({preventScroll:true})};nav.append(b)});
}
function evidenceCells(main){for(const td of main.querySelectorAll('td.studio-evidence-col')){
 const chips=[...td.querySelectorAll('button.chip.id,button.idchip')];const prior=td.querySelector('.lead-evidence-toggle');if(chips.length<=4){prior?.remove();td.classList.remove('lead-dense');continue}
 if(prior&&prior.dataset.count===String(chips.length)){const open=prior.getAttribute('aria-expanded')==='true';chips.forEach((c,i)=>c.classList.toggle('lead-extra-cite',i>=3&&!open));continue;}prior?.remove();td.classList.add('lead-dense');const b=document.createElement('button');b.type='button';b.className='lead-evidence-toggle';b.dataset.count=chips.length;b.setAttribute('aria-expanded','false');const set=on=>{td.classList.toggle('lead-expanded',on);b.setAttribute('aria-expanded',String(on));b.textContent=on?'Show fewer citations':`View all ${chips.length} citations`;chips.forEach((c,i)=>{c.classList.toggle('lead-extra-cite',i>=3&&!on)})};set(false);b.onclick=()=>set(b.getAttribute('aria-expanded')!=='true');td.append(b);
}}
function tables(main){for(const w of main.querySelectorAll('.scroll,.tablewrap')){if(!w.querySelector('table'))continue;w.classList.add('lead-table');const t=w.querySelector('table');const heads=[...t.querySelectorAll('thead th')];if(heads.length){heads.forEach((h,i)=>{if(/^(year|value|count|discovered|reviewed|words|amount|usd m|revenue)$/i.test(h.textContent.trim()))for(const row of t.rows)row.cells[i]?.classList.add('lead-number')})}if(w.scrollWidth>w.clientWidth+4)w.classList.add('lead-wide');else w.classList.remove('lead-wide')}}
function reader(main){if(!path().startsWith('/read/'))return;main.dataset.leadLayout='reader';const md=main.querySelector('.reader-main .md');if(!md)return;for(const h of md.querySelectorAll('h2,h3'))h.classList.add('lead-reading-heading');for(const t of md.querySelectorAll('table')){if(t.parentElement.classList.contains('tablewrap'))continue;/* existing markdown renderer supplies wrapper; avoid moving React-owned nodes */}}
function enhance(){frame=0;const main=document.querySelector('main#main');if(!main)return;const pth=path();if(main!==lastMain||pth!==lastPath){const navigated=lastPath&&pth!==lastPath;lastMain=main;lastPath=pth;if(navigated&&!pth.startsWith('/read/'))window.scrollTo(0,0);const p=profiles[pth];if(p&&!main.querySelector('.lead-brief'))briefing(main,p);reader(main);document.title=(main.querySelector('h1')?.textContent||'Research')+' | Medicine 2040';}
 contents(main);evidenceCells(main);tables(main);reader(main);
 // Single production Q&A entry point is server-side. Preserve legacy retrieval, but remove browser-key setup from presentation.
 for(const el of main.querySelectorAll('details.llm')){if(el.dataset.leadSetup)continue;el.dataset.leadSetup='1';el.hidden=true;const a=document.createElement('a');a.className='lead-ai-link';a.href='./index.html#ask';a.textContent='Open browser research Q&A →';el.before(a)}
}
function schedule(){if(!frame)frame=requestAnimationFrame(enhance)}
new MutationObserver(schedule).observe(document.getElementById('root'),{childList:true,subtree:true});window.addEventListener('hashchange',schedule);window.addEventListener('resize',schedule);schedule();

})();
