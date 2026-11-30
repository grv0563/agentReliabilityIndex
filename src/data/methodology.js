export const SYSTEM_FRAMEWORKS_OVERVIEW = [
  {
    id: 'benchmarking',
    index: '01',
    title: 'Agent Benchmarking Framework',
    question: 'What can the agent do?',
    positioning: 'Evaluation and Evidence',
    summary:
      'Establishes rigorous scientific, engineering, technological, and harness-level evidence of agent capability, limits, and economics.',
  },
  {
    id: 'adoption',
    index: '02',
    title: 'Agent Adoption Framework',
    question: 'Should we use and commit to the agent?',
    positioning: 'Decision and Investment Framework',
    summary:
      'Aligns use-case fitness, operational and strategic commitment economics, and organizational risk before deployment.',
  },
  {
    id: 'assurance',
    index: '03',
    title: 'Agent Reliability and Assurance Framework',
    question: 'Does it continue to work reliably and deliver value?',
    positioning: 'Continuous Value Assurance and Lifecycle Management Framework',
    summary:
      'Governs production rollout, live runtime monitoring, and full-lifecycle evolution so value persists beyond initial launch.',
  },
]

export const BENCHMARKING_LAYERS = [
  {
    id: 'science',
    index: '1.1',
    title: 'Science',
    subtitle: 'First-principles foundations of autonomous intelligence, agency, and normative bounds.',
    items: [
      { title: 'Agency', detail: 'Goal-directed autonomy, initiative boundaries, and capacity for consequential action.' },
      { title: 'Intelligence and Cognition', detail: 'Reasoning depth, abstraction, planning, and adaptive problem solving.' },
      { title: 'Affect', detail: 'Modeling, recognizing, and appropriately calibrating affective states and salience.' },
      { title: 'Perception', detail: 'Grounded sensory and multimodal signal interpretation across noisy environments.' },
      { title: 'Learning', detail: 'Generalization, transfer, continual adaptation, and feedback integration.' },
      { title: 'Phenomenology', detail: 'Structured characterization of internal representational states and experiential framing.' },
      { title: 'Sentience', detail: 'Epistemic criteria and boundaries separating behavioral simulation from moral patienthood.' },
      { title: 'Axiology', detail: 'Value theory, preference ordering, and alignment with human ethical worth.' },
      { title: 'Governance', detail: 'Institutional oversight structures, accountability chains, and decision authority.' },
      { title: 'Compliance', detail: 'Verifiable adherence to legal, regulatory, and domain-specific standards.' },
    ],
  },
  {
    id: 'engineering',
    index: '1.2',
    title: 'Engineering',
    subtitle: 'System architecture, meta-cognitive loops, data pipelines, training, and serving infrastructure.',
    stages: [
      {
        id: 'hypothesis',
        index: 'A',
        title: 'Hypothesis: Core Beliefs and Values of Intelligence',
        detail: 'Explicit architectural assumptions, inductive biases, and normative principles guiding system design.',
      },
      {
        id: 'cognitive-architecture',
        index: 'B',
        title: 'Cognitive System Architecture',
        detail: 'End-to-end computational structure spanning multimodal intake, core neural primitives, meta-cognitive orchestration, and inference decoding.',
        subsystems: [
          {
            title: 'Input, Modality and Input Preprocessing',
            detail: 'Ingestion, normalization, tokenization, and cross-modal signal conditioning.',
          },
          {
            title: 'Input Representation',
            detail: 'Structured embeddings, latent projections, and unified context framing.',
          },
          {
            title: 'Core Architecture Components',
            detail: 'Foundational neural and cognitive building blocks inside the model core.',
            children: [
              'Hidden Width',
              'Attention Mechanism',
              'Positional Encodings Mechanism',
              'Residual Connection and Layer Norm',
              'FFN Architecture',
              'Memory',
              'Cognitive Functions',
              'World Models',
              'External Encoder Contexts — Specialist Contexts or Cross-Modality Integration',
            ],
          },
          {
            title: 'Output Architecture',
            detail: 'Structured generation heads, typed tool-call schemas, and action emitters.',
          },
          {
            title: 'Meta-Cognitive / Reasoning Loop Across Models',
            detail: 'Dynamic orchestration, test-time deliberation, routing, and runtime policy guardrails.',
            children: [
              'Test-Time Compute: Deliberation Compute and Compute Budget',
              'Intelligence Routing',
              'Model Selection',
              'Difficulty and Risk Classification',
              'Safety, GRC and Policy Enforcement',
              'Output Quality and Performance Metrics Enforcement',
              'Tool Usage and External Environment',
              'Implementation Strategies',
            ],
          },
          {
            title: 'Sampling, Decoding and Inference',
            detail: 'Constrained decoding, speculative execution, temperature schedules, and verifier-guided search.',
          },
        ],
      },
      {
        id: 'data',
        index: 'C',
        title: 'Data',
        detail: 'Provenance, curation, synthetic trajectory synthesis, deduplication, and domain coverage.',
      },
      {
        id: 'training',
        index: 'D',
        title: 'Training',
        detail: 'Pre-training, post-training, reinforcement learning over tool environments, and alignment tuning.',
      },
      {
        id: 'evaluation',
        index: 'E',
        title: 'Evaluation',
        detail: 'Reproducible benchmark suites, adversarial stress tests, and regression harnesses.',
      },
      {
        id: 'mode-inference',
        index: 'F',
        title: 'Mode Inference',
        detail: 'Adaptive execution modes balancing fast-path responses against deliberate multi-step reasoning.',
      },
      {
        id: 'system-serving',
        index: 'G',
        title: 'System Serving',
        detail: 'Low-latency runtime scheduling, KV-cache management, throughput scaling, and fault isolation.',
      },
    ],
  },
  {
    id: 'technology',
    index: '1.3',
    title: 'Technology',
    subtitle: 'Applied operational profile translating engineering capability into measurable value and governance.',
    items: [
      { title: 'Potential', detail: 'Theoretical ceiling and frontier headroom across emerging workloads.' },
      { title: 'Capability', detail: 'Demonstrated task breadth and functional proficiency under evaluation.' },
      { title: 'Capacity', detail: 'Sustained concurrency, context throughput, and operational scale.' },
      { title: 'Performance', detail: 'End-to-end latency, completion speed, and resource utilization efficiency.' },
      { title: 'Quality', detail: 'Accuracy, determinism, factual grounding, and output consistency.' },
      { title: 'Experience', detail: 'Human-agent ergonomics, legibility, controllability, and trust calibration.' },
      { title: 'Cost vs. Expense vs. Value vs. Worth', detail: 'Distinguishing direct token spend and operational overhead from realized utility and enduring strategic worth.' },
      { title: 'Governance', detail: 'Policy control planes, audit trails, and access accountability across deployments.' },
      { title: 'Compliance', detail: 'Continuous conformance with industry standards, privacy mandates, and internal policy.' },
    ],
  },
  {
    id: 'harness',
    index: '1.4',
    title: 'Agent Harness',
    subtitle: 'Runtime scaffolding, multi-agent coordination, user archetypes, and systemic technology frictions.',
    items: [
      'Agency',
      'Context',
      'Memory',
      'Persistence',
      'Adaptation',
      'Skills',
      'Tools Usage',
      'Integration',
      'Communication',
      'Coordination',
      'Environment',
      'Normativity and Governance',
      'Security',
      'Reliability',
      'Economics',
      'Intelligence',
      'Reasoning',
      'Execution Runtime',
      'Runtime Monitoring',
    ],
    archetypes: {
      operationalMode: 'Always-On Agent',
      userTiers: [
        'Consumer',
        'Prosumer',
        'Power User',
        'Enterprise User',
        'Public / Govt User',
      ],
    },
    trilemma: [
      {
        axis: 'Personalization',
        friction: 'Privacy Friction',
        detail: 'Deep context retention and user modeling intensify data exposure and consent boundaries.',
      },
      {
        axis: 'Socialization',
        friction: 'Security Friction',
        detail: 'Multi-agent and cross-user interaction expands attack surfaces, prompt injection, and privilege drift.',
      },
      {
        axis: 'Commercialization',
        friction: 'Trust Friction',
        detail: 'Monetization incentives can diverge from user agency, neutrality, and transparent alignment.',
      },
    ],
  },
]

export const ADOPTION_PILLARS = [
  {
    index: '2.1',
    title: 'User-Need or Use Case Fitness',
    summary: 'Validates whether an autonomous agent genuinely fits the operational job before allocating engineering resources.',
    items: [
      {
        title: 'Horizon of Commitment',
        detail: 'Immediate, short-term, and long-term value expectations aligned with organizational timelines.',
      },
      {
        title: 'Nature and Complexity of Use Case',
        detail: 'Task ambiguity, multi-step branching depth, error tolerance, and human-in-the-loop requirements.',
      },
      {
        title: 'Cost of Usage, Adoption and Integration',
        detail: 'Total effort across API/token consumption, workflow integration, change management, and team onboarding.',
      },
    ],
  },
  {
    index: '2.2',
    title: 'Commitment Model — Cost, Expense, Value and Worth of Commitment',
    summary: 'Separates short-run expenditure from durable organizational payoff across two decision horizons.',
    items: [
      {
        title: 'Operational Commitment',
        detail: 'Direct token cost, runtime maintenance expense, daily throughput value, and reliability worth in live workflows.',
      },
      {
        title: 'Strategic Commitment',
        detail: 'Vendor lock-in cost, capability-building expense, compounding competitive value, and long-horizon institutional worth.',
      },
    ],
  },
  {
    index: '2.3',
    title: 'Risk and Governance',
    summary: 'Establishes pre-commitment guardrails, blast-radius limits, regulatory readiness, and executive sign-off criteria.',
    items: [
      {
        title: 'Operational, Security & Compliance Risk',
        detail: 'Failure mode severity, data residency constraints, auditability requirements, and fallback ownership.',
      },
    ],
  },
]

export const ASSURANCE_PILLARS = [
  {
    index: '3.1',
    title: 'Deployment Plan',
    summary:
      'Staged rollout architecture using shadow execution, canary cohorts, explicit rollback triggers, and bounded tool permissions.',
    checkpoints: [
      'Shadow-mode evaluation against production traffic',
      'Canary release with deterministic safety gates',
      'Automated circuit breakers and rollback thresholds',
    ],
  },
  {
    index: '3.2',
    title: 'Production Monitoring Plan',
    summary:
      'Continuous runtime observability over completion accuracy, retry inflation, latency drift, policy violations, and unit token economics.',
    checkpoints: [
      'Live reliability-per-token and retry telemetry',
      'Drift detection across upstream models and tool APIs',
      'Real-time GRC, safety, and policy conformance alerts',
    ],
  },
  {
    index: '3.3',
    title: 'Agent Lifecycle Management',
    summary:
      'Disciplined governance from model upgrades and prompt/skill versioning through continuous re-benchmarking and structured retirement.',
    checkpoints: [
      'Regression verification prior to model or harness updates',
      'Periodic re-evaluation of value vs. worth of commitment',
      'Controlled deprecation, archival, and replacement protocols',
    ],
  },
]
