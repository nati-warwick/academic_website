export const profiles = {
    scholar: "https://scholar.google.com/citations?user=BwX7xkQAAAAJ&hl=en",
    github: "https://github.com/nati-warwick",
    linkedin: "https://www.linkedin.com/in/natinael-neggatu-b7b1ba167/",
};

export const publications = [
  {
    title: "Action-Free Offline-to-Online Reinforcement Learning via Discretised State Policies",
    venue: "ICLR 2026",
    format: "Poster",
    links: [
      { label: "Paper", href: "https://arxiv.org/pdf/2602.00629" },
      { label: "Code", href: "https://github.com/nati-warwick/action-free-offline-to-online-RL" },
      { label: "Poster", href: "https://iclr.cc/virtual/2026/poster/10009328" },
    ],
    abstract:
      "Even when a dataset omits actions, the recorded states and rewards can tell an agent which changes are worth pursuing. We train a policy offline to choose from a discrete set of possible state changes. During online training, an inverse dynamics model learns which actions can produce those changes. On locomotion benchmarks, agents learned faster and achieved higher final returns with this guidance."
  },
  {
    title: "Evaluation-Time Policy Switching for Offline Reinforcement Learning",
    venue: "AAMAS 2025",
    format: "Oral and poster",
    links: [{ label: "Paper", href: "https://www.ifaamas.org/Proceedings/aamas2025/pdfs/p1520.pdf" },
            { label: "Code", href: "https://github.com/nati-warwick/policy_switching"}
    ],
    abstract:
      "An offline RL policy can overvalue actions that rarely appear in its training data. At each step, we use disagreement among critics and variation across recorded trajectories to decide whether to follow the RL policy or imitate the recorded behaviour. Switching between the two policies yielded higher average returns than either policy alone on all six AntMaze datasets."
  },
  {
    title: "Action Dimension Coordination via Centralised Critics for Continuous Control",
    venue: "In preparation · 2026",
    links: [],
    abstract:
      "We formulate continuous control as a multi-agent problem, with one agent per action dimension. In a robot arm, for example, each agent could choose the torque for one joint. To keep action selection efficient while allowing the agents to learn together, we introduce centralised critics that evaluate the combined effect of their choices."
  },
];
