import statistics from "@/data/ONOCRA_DP02_Regional_Parenting_Statistics_V1.json";
import policies from "@/data/ONOCRA_DP03_Regional_Parenting_Policies_V1.json";
import knowledge from "@/data/ONOCRA_DP04_Digital_Parenting_Knowledge_Base_V1.json";

export const ethicalAISources = [
  {
    institution: "UNESCO",
    title: "AI competency framework for students",
    url: "https://www.unesco.org/en/articles/ai-competency-framework-students",
    sourceType: "international-public-interest",
  },
  {
    institution: "UNICEF",
    title: "Guidance on AI and children (v3)",
    url: "https://www.unicef.org/innocenti/reports/policy-guidance-ai-children",
    sourceType: "international-public-interest",
  },
  {
    institution: "UNICEF",
    title: "Parenting in the AI age",
    url: "https://www.unicef.org/parenting/digital-parenting/how-approach-ai-children",
    sourceType: "international-public-interest",
  },
  {
    institution: "eSafety",
    title: "AI chatbots and companions",
    url: "https://www.esafety.gov.au/newsroom/blogs/ai-chatbots-and-companions-risks-to-children-and-young-people",
    sourceType: "government-guidance",
    jurisdiction: "AU",
  },
  {
    institution: "klicksafe",
    title: "Mein Kind und KI",
    url: "https://www.klicksafe.de/materialien/mein-kind-und-ki-aufwachsen-mit-kuenstlicher-naehe",
    sourceType: "guidance",
    jurisdiction: "DE",
  },
  {
    institution: "NSPCC",
    title: "Report Remove (UK)",
    url: "https://www.nspcc.org.uk/keeping-children-safe/online-safety/online-reporting/report-remove",
    sourceType: "guidance",
    jurisdiction: "GB",
  },
];

export const parentingSources = [
  ...Object.values(statistics.sources),
  ...Object.values(policies.sources),
  ...Object.values(knowledge.sources),
  ...ethicalAISources,
];
