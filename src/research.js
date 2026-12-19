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
      "We learn which states to aim for from recordings without action labels. An agent can use these predictions to learn faster when it starts interacting with its environment."
  },
  {
    title: "Evaluation-Time Policy Switching for Offline Reinforcement Learning",
    venue: "AAMAS 2025",
    format: "Oral and poster",
    links: [{ label: "Paper", href: "https://www.ifaamas.org/Proceedings/aamas2025/pdfs/p1520.pdf" },
            { label: "Code", href: "https://github.com/nati-warwick/policy_switching"}
    ],
    abstract:
      "We use uncertainty estimates to decide when an agent should follow its learned policy and when it should imitate the behaviour in its training data."
  },
  {
    title: "Action Dimension Coordination via Centralised Critics for Continuous Control",
    venue: "In preparation · 2026",
    links: [],
    abstract: "We investigate how centralised critics and attention can help agents coordinate multiple continuous actions."
  },
];
