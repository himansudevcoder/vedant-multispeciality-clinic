export type Post = { slug: string; title: string; date: string; excerpt: string; body: string[] };

export const POSTS: Post[] = [
  {
    slug: "how-often-should-you-get-teeth-scaled",
    title: "How often should you get your teeth scaled?",
    date: "2026-12-01",
    excerpt: "Scaling removes the tartar that brushing cannot. Here is how to decide how often you need it.",
    body: [
      "Plaque that is not brushed away hardens into tartar within a few days. Tartar sits along the gum line, irritates the gums and can lead to bleeding, bad breath and, over time, gum disease.",
      "Many dentists suggest scaling every six to twelve months. People who smoke, chew tobacco, have diabetes or wear braces may need it more often. Your dentist will advise based on the health of your gums.",
      "Between visits, brush twice a day with a soft brush, clean between your teeth once a day and rinse after sweet snacks. See a dentist sooner if your gums bleed regularly or a tooth feels loose.",
    ],
  },
  {
    slug: "routine-blood-tests-in-a-health-check",
    title: "Which blood tests are part of a routine health check?",
    date: "2026-12-01",
    excerpt: "A short guide to the common tests, what they look at and how to prepare.",
    body: [
      "A routine check often starts with a complete blood count, blood sugar, a lipid profile and liver and kidney function tests. Together they give a broad picture of your blood, metabolism and organs.",
      "Fasting sugar and lipid profile usually need 8 to 12 hours without food. Drink water, and take regular medicines unless your doctor says otherwise.",
      "Tests show numbers, not diagnoses. Always have your report reviewed by a doctor, especially if a value is outside the reference range.",
    ],
  },
];
