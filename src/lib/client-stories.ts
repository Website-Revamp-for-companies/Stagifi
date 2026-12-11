/**
 * Client success stories. Figures here must be verified from a public source and named in `source`;
 * estimates (projected volume, commission, profit) are never published.
 */
export const spaceMatch = {
  href: "/work/spacematch/",
  company: "SpaceMatch Inc.",
  companyUrl: "https://spacematchinc.com",
  city: "Chicago",
  person: "Michael Kang",
  role: "Founder & Team Lead, SpaceMatch Inc.",
  /** Material connection, shown wherever the quote appears. */
  disclosure: "Michael Kang is also the founder of Stagifi. Stagifi was built in-house at SpaceMatch, then opened to other agents.",
  photo: "/clients/michael-kang.jpg",
  headshot: "/clients/michael-kang-headshot.jpg",
  headline: "Stagifi is the reason SpaceMatch grew.",
  shortQuote: "We turned concepts into sales to high-quality 3D visuals, our property was sold long before construction even started",
  quote: [
    "I’ll say it plainly: SpaceMatch’s growth runs on Stagifi.",
    "We turned concepts into sales to high-quality 3D visuals, our property was sold long before construction even started. 3D visualization let us sell projects before the foundation was poured. Virtual staging turned vacant, stale listings into contracts in days. That success brought sellers, then investors, then agents. Our team grew from 8 agents to 22, with 600+ closed sales and 128 five-star reviews.",
    "Every dollar of growth since then has Stagifi in it. That’s why I built it into a company, so other teams can do what we did.",
  ],
  stats: [
    { value: "606", label: "Closed sale sides since 2021" },
    { value: "$231M+", label: "Sales volume since 2021" },
    { value: "No. 9", label: "AREAA A-List team by transaction sides" },
    { value: "128", label: "Five-star reviews on Zillow" },
  ],
  source: "Sale sides and volume: Coldwell Banker closing records, 2021 to Oct 23, 2026 (closings at Real Broker since Nov 2026 not yet included). Team size: Coldwell Banker roster at Dec 31. Reviews: SpaceMatch’s Zillow team profile, December 2026.",
  business: "Residential, commercial, investment & business brokerage",
} as const;

/**
 * SpaceMatch year-by-year record, verified Dec 10, 2026. null = not verifiable, never estimated.
 * sides/volume: Coldwell Banker ePay closing statements (sale sides; leases and referrals excluded).
 * agents: CB roster at Dec 31 incl. team lead. reviews: Zillow five-star reviews, cumulative by review date.
 * 2026 is partial: CB closings to Oct 23; Real Broker closings since Nov 9 are not in the records.
 */
export const spaceMatchYears = [
  { year: 2014, sides: null, volume: null, agents: null, reviews: 0, milestones: ["Michael Kang enters real estate and connected with Stagifi"] },
  { year: 2015, sides: null, volume: null, agents: null, reviews: 0, milestones: ["First MLS closing"] },
  { year: 2016, sides: null, volume: null, agents: null, reviews: 0, milestones: [] },
  { year: 2017, sides: null, volume: null, agents: null, reviews: 0, milestones: [] },
  { year: 2018, sides: null, volume: null, agents: null, reviews: 0, milestones: [] },
  { year: 2019, sides: null, volume: null, agents: null, reviews: 4, milestones: [] },
  { year: 2020, sides: null, volume: null, agents: null, reviews: 5, milestones: ["Founded the SpaceMatch team", "First MLS-recorded business sale"] },
  { year: 2021, sides: 37, volume: 14654250, agents: 8, reviews: 21, milestones: ["Team registered at Coldwell Banker Realty, Gold Coast office"] },
  { year: 2022, sides: 84, volume: 29417995, agents: 17, reviews: 41, milestones: ["Earned CLHMS and GUILD luxury designations"] },
  { year: 2023, sides: 112, volume: 41296820, agents: 16, reviews: 86, milestones: [] },
  { year: 2024, sides: 168, volume: 63243569, agents: 22, reviews: 98, milestones: ["Record year: 168 closed sale sides"] },
  { year: 2025, sides: 114, volume: 40301035, agents: 20, reviews: 104, milestones: ["AREAA A-List: No. 9 team by transaction sides"] },
  { year: 2026, sides: 91, volume: 42868959, agents: null, reviews: 128, milestones: ["Joined Real Broker, LLC", "Moved the office to Evanston"] },
] as const;
/** The last year in the records is incomplete (to Oct 23, 2026). */
export const spaceMatchPartialYear = { year: 2026, note: "Jan 1 – Oct 23" };

