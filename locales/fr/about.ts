export default {
  eyebrow: "À propos",
  tagline: "Studio solo",
  card: {
    title: {
      template: "{engineer}, avec un œil de designer.",
      engineer: "Ingénieur",
    },
    paragraph1:
      "Développeur frontend depuis plus de cinq ans, je conçois des expériences numériques qui privilégient la performance, la scalabilité et l’excellence visuelle.",
    paragraph2: {
      template:
        "Mon parcours m’a mené au-delà des frontières, dans des hubs tech dynamiques comme {city1} et {city2}, où j’ai affiné mes compétences et me suis ouvert à d’autres perspectives. J’ai collaboré sur des projets touchant le SaaS, l’e-commerce et la media tech, en construisant des produits qui évoluent et ont un réel impact.",
      city1: "Dublin",
      city2: "Amsterdam",
    },
    paragraph3: {
      template:
        "Je m’intéresse aux choses ennuyeuses — types, tests, accessibilité, budgets de performance, analytics dès le premier jour — parce que c’est ce qui permet au beau de vraiment {emphasis}.",
      emphasis: "durer",
    },
    paragraph4:
      "Au-delà du développement, je m’appuie sur une expertise précieuse en Psychologie, Marketing et Design, ce qui me permet d’aborder les projets de manière holistique et de livrer des solutions qui résonnent vraiment.",
    facts: {
      now: {
        label: "Actuel",
        primary: "Senior Frontend Engineer",
        suffix: "freelance",
      },
      based: { label: "Basé", primary: "UE", suffix: "Remote" },
      stack: {
        label: "Stack",
        primary: "Next.js · Expo · React · TypeScript",
        suffix: " ",
      },
      animation: { label: "Animation", primary: "Motion", suffix: " " },
      testing: {
        label: "Tests",
        primary: "Vitest · Playwright",
        suffix: " ",
      },
      analytics: { label: "Analytics", primary: "PostHog", suffix: "A/B" },
      languages: {
        label: "Langues",
        primary: "Anglais · Français",
        suffix: " ",
      },
    },
    signature: {
      firstName: "Alyx",
      lastName: "DARENNE",
      role: "Développeur Frontend",
      available: "Disponible",
    },
  },
} as const
