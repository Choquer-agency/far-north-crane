import type { Metadata } from "next";
import WebflowPage from "@/components/WebflowPage";

const title = "Heavy Haul Trucking Companies: What to Check Before Booking | Far North Crane";
const headline =
  "Heavy Haul Trucking Companies: What to Check Before You Book a Machinery Move in Saskatchewan";
const desc =
  "How to compare heavy haul trucking companies for a machinery move in Saskatchewan: permits, loading, timing, winter roads and getting costs up front.";
const url = "https://www.farnorthcrane.com/blog/heavy-haul-trucking-companies";
const og =
  "https://uploads-ssl.webflow.com/606398120ed24f73ec185447/6140ed75476eab24ffa5ccd6_open-graph.jpg";
const imgs = [
  "https://www.farnorthcrane.com/images/Far-North-Crane---Transport.jpg",
  "https://www.farnorthcrane.com/images/Crane-Setup.jpg",
  "https://www.farnorthcrane.com/images/Far-North-Crane---Heavy-Transport.jpg",
];

const faqs: [string, string][] = [
  [
    "Do I need a permit to move heavy equipment in Saskatchewan?",
    "A permit is needed when a vehicle or load doesn't meet the limits in The Vehicle Weights and Dimensions Regulations, 2010. Most over-dimensional permits apply when the load can't meet legal size or weight limits or can't be broken down. Applications go through the SGI Permit Office. RM, city, SaskPower, SaskTel or rail approvals may also apply.",
  ],
  [
    "How long does an oversize load permit take?",
    "For most non-complicated moves, the goal is one business day, and many permits are issued within an hour when all the information is provided. Building moves can take up to two weeks to review. Massive moves can take months or longer and require a Transportation Management Plan.",
  ],
  [
    "When are spring road bans in Saskatchewan?",
    "Spring road restrictions depend on the weather. They typically start in the first week of March in the southwest, with the rest of the province following over two to three weeks. Orders are issued every Tuesday and Friday by 12:30 p.m. CST and may last up to six weeks. Check the Highway Hotline or 5-1-1 for current restrictions.",
  ],
  [
    "Can a heavy haul company also load and unload the equipment?",
    "Loading and unloading arrangements vary by company. Some carriers only supply the truck and leave the lift to you, while others plan the crane work as part of the move. Ask who loads, who unloads and who supplies any crane before you book. At Far North Crane, operators load and secure equipment, and crane rentals can be part of the same plan.",
  ],
  [
    "How much does it cost to move heavy machinery?",
    "The cost of moving heavy machinery depends on the size and weight of the equipment, the distance, and any special requirements or equipment. Permits, escorts, route constraints and crane lifts at either end add to it. The most reliable way to compare is a written quote that lists each of those items and what is excluded.",
  ],
];

const ld = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description: desc,
    mainEntityOfPage: url,
    datePublished: "2026-12-13",
    dateModified: "2026-12-13",
    image: imgs,
    author: { "@type": "Organization", name: "Far North Crane" },
    publisher: { "@type": "Organization", name: "Far North Crane" },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.farnorthcrane.com/" },
      { "@type": "ListItem", position: 2, name: "Blog", item: "https://www.farnorthcrane.com/blog" },
      { "@type": "ListItem", position: 3, name: headline, item: url },
    ],
  },
];

const faqHtml = faqs.map(([q, a]) => `<h3>${q}</h3><p>${a}</p>`).join("\n");

const permitUrl =
  "https://www.saskatchewan.ca/business/transportation-and-road-construction/information-for-truckers-and-commercial-trucking-companies/commercial-vehicle-overweight-and-overdimensional-permits";
const weightsUrl =
  "https://www.saskatchewan.ca/business/transportation-and-road-construction/information-for-truckers-and-commercial-trucking-companies/regulations-and-road-restrictions/increased-weights-and-road-restrictions";
const restrictionsUrl =
  "https://www.saskatchewan.ca/business/transportation-and-road-construction/information-for-truckers-and-commercial-trucking-companies/regulations-and-road-restrictions";

const md = `If a loader, a crane or a piece of plant machinery has to move across Saskatchewan, the heavy haul trucking companies you call will not all handle the job the same way. Some plan the whole move, and some send a truck and leave the rest to you. This guide gives you a checklist for comparing them: permits, loading and unloading, timing, winter roads and getting costs up front before you book.

This is a buyer's checklist, not a ranked list of carriers. The permit and road rules quoted here come from the Government of Saskatchewan. The questions are the ones worth asking any hauler before a machine leaves the yard.

Far North Crane is a crane service company in Saskatoon. Its work includes heavy equipment transport, plant maintenance, commercial site jobs and commercial crane rental, so these are the same questions we expect customers to ask us.

![Heavy equipment loaded on a Far North Crane transport trailer](${imgs[0]})

## What heavy haul trucking companies actually do

Heavy haul means moving loads that cannot be broken down into smaller parts and that exceed the legal size or weight limits for the road. A dozer with its blade attached, a crane, or a production machine built as one unit all fit that description. You cannot split them across two trucks, so the truck, the trailer and the route have to be planned around the load.

The province uses the same idea. On [its commercial vehicle permit page](${permitUrl}), the Government of Saskatchewan says most over-dimensional permits are issued when "the vehicle or load can't meet legal size or weight limits" and/or "the load is non-divisible". Non-divisible is the word to listen for when you describe your job to a hauler.

Far North Crane's transport page lists the kinds of loads that usually need this service: cranes, bulldozers, excavators and other construction equipment, plant machinery, and old machinery that needs removing. Treat those as examples. Any single item that is too wide, tall, long or heavy for a standard load belongs in the same conversation.

### Heavy haul vs. regular flatbed freight

Regular flatbed freight fits inside legal limits. Lumber, pallets of material and steel that can be split across several loads are typical. A flatbed carrier books that kind of cargo like any other shipment, with no special route and no permit for the size of the load.

Heavy haul starts where those limits end. The trailer may need to sit lower to keep the overall height down, or spread the weight across more axles. The route has to avoid low wires, tight turns and roads that cannot carry the weight. The paperwork starts well before the truck is dispatched.

### The jobs a full-service hauler takes on: permits, route, trailer, loading, delivery

A capable company works through the whole move with you. Expect it to cover each of these steps, or to tell you plainly which ones are yours:

- **Permit application:** measuring the loaded vehicle and applying for the provincial permit and any local approvals.
- **Route planning:** checking heights, widths, bridges, municipal roads and seasonal weight limits along the way.
- **Choosing the trailer:** matching deck height, length and axle count to the load.
- **Securing the load:** chains, binders and blocking suited to the machine, checked before departure.
- **Escorts:** arranging escort vehicles, signs and lights when the permit calls for them.
- **Loading and unloading:** a ramp, a winch or a crane at each end, with one person accountable for the lift.
- **Delivery:** setting the load down where it needs to go, which may be well past the gate.

When you compare heavy haul trucking companies, ask each one to walk you through this list and name who does every step. The answers tell you a lot about how the move will go.

A carrier that only supplies a truck can be fine for a machine that drives onto a trailer and stays within legal limits. For anything oversize, you would be the one chasing permits, booking a crane and lining up the timing. That is a lot of handoffs for one move. Each one is a place where the schedule can slip.

## Oversize loads and permits in Saskatchewan

Permits are where many moves get delayed, so ask about them first. Everything in this section comes from [the province's overweight and over-dimensional permit page](${permitUrl}). It is worth reading yourself before you book.

### When a permit is required

A permit is needed when a vehicle or load doesn't meet the limits in The Vehicle Weights and Dimensions Regulations, 2010. Permits are issued under Section 36 of The Highways and Transportation Act, 1997.

In practice, the measurements of the loaded vehicle decide the question. Measure the equipment as it will travel, including attachments and anything else that stays on during the move. A hauler can then add its own truck and trailer figures to see where the load sits against the limits.

### Single trip, annual and special permits

Saskatchewan has three kinds of permit worth knowing about:

- **Single trip permits** cover a one-time move on a specific route. Most give up to two weeks to complete the move.
- **Annual permits** allow travel on multiple highways, but they aren't available above certain size and weight limits.
- **Special permits** are issued directly by the Ministry of Highways and usually take longer.

A one-off machinery move matches the single trip description. If a hauler tells you your load will need a special permit, build the extra time into your project schedule now.

### What the permit application asks for

Applications go through the SGI Permit Office. It is open seven days a week from 6 a.m. to 10 p.m., and closed on Christmas Day, Boxing Day and New Year's Day. The application needs:

- Overall dimensions: width, length and height
- Vehicle and trailer details
- Weight per axle group
- Actual gross vehicle weight
- Start and end locations
- The roads that will be used

A good hauler will ask for the equipment's dimensions and weight early, because the permit cannot be filed without them. If a company quotes an oversize move without asking for any measurements, treat that as a warning sign.

### How long permits take

For most non-complicated moves, the goal is one business day. Many permits are issued within an hour when all the information is provided.

Larger jobs take longer. Building moves can take up to two weeks to review. Massive moves can take months or longer and require a Transportation Management Plan.

Missing details cost time. Have dimensions, weights, addresses and your preferred date ready before you ask for quotes.

### Approvals beyond the provincial permit: RMs, cities, power lines and rail crossings

The provincial permit is not always the only approval. Depending on the route and the load:

- **Rural municipalities:** approval is needed if the route uses municipal roads and the vehicle exceeds legal secondary weights.
- **Cities:** city permits are needed for travel on city streets.
- **Power and phone lines:** SaskPower and SaskTel approval is needed if overall load height exceeds 5.18 metres, and copies are submitted if the height exceeds 6.0 metres.
- **Rail crossings:** rail companies must be notified if the vehicle is wider than a crossing clearance.

Around Saskatoon, one detail helps tall loads. The province's [regulations and road restrictions page](${restrictionsUrl}) describes a high clearance corridor. It includes Saskatoon to the Alberta border on Highway 7, and Saskatoon to Shellbrook via Highways 12 and 40. Over-dimension loads can move along it without raising or cutting utility lines.

### Signs, lights and escorts

Most permits require warning signs, lights and escort vehicles, depending on load size and time of day. Those requirements affect both the price and the hours the load can travel.

Ask heavy haul trucking companies the same two questions about every item in this section: who applies for it, and who pays for it? A written answer avoids most permit surprises.

## Loading and unloading: when the move needs a crane

Many machinery moves go wrong at the ends of the trip rather than on the road. The equipment has to get onto the trailer at one site and off it at another. That might be a plant floor, a building site or a tight yard with a fence on three sides.

Loading and unloading heavy equipment is simple when the machine drives itself up a ramp. It gets harder quickly when it can't. If nobody planned that part, the truck sits waiting while the day runs out.

### Signs the load needs a lift at one or both ends

A crane is often the right tool when one of these applies:

- **No ramp access.** Soft ground, a loading dock, a slope or a crowded yard can make it impossible to drive or winch the load on or off.
- **The equipment does not drive.** Production machinery, a unit pulled out of a plant line, or a machine that won't start has to be lifted.
- **The load sets inside or onto a structure.** Machinery that goes into a building, onto a roof or onto an upper floor needs a lift.
- **Placement has to be precise.** Equipment that lands on a foundation, anchor bolts or a prepared pad has to come down exactly where it belongs.

If any of these apply at the pickup, the delivery or both, plan the lift together with the haul.

![Crew setting up a mobile crane on a job site before loading heavy equipment](${imgs[1]})

### Questions to ask about who does the lift

This is where a quote can look complete and still leave you holding the hardest part of the job. Ask each company:

- Who loads the equipment, and who unloads it?
- If a crane is needed, does the company supply it, or do I book it?
- Who checks ground conditions and set-up space at each site?
- Who rigs and secures the load once it is on the deck?
- What happens if the crane and the truck arrive at different times?

If the hauler leaves the lift to you, you will be [renting a crane for the lift](/residential-and-commercial-crane-rentals-saskatoon) yourself and matching its schedule to the truck. That can work, but it is one more booking to coordinate. If you are still weighing up different ways to move a machine, our earlier article covers [how truck cranes compare with flatbed hauling](/blog/truck-cranes-vs-flatbed-hauling).

Far North Crane's transport page says its operators load and secure the equipment. Crane rentals can be part of the same plan when a load needs a lift. Whoever you hire, look for that kind of arrangement: one plan that covers the lift as well as the drive.

## Moving machinery in a prairie winter

Saskatchewan's seasons change what a road can carry. Moving heavy machinery in January is a different job from moving it in April. A capable hauler plans around both.

### Winter weights: when roads can carry more

According to [the province's page on increased weights and road restrictions](${weightsUrl}), cold temperatures freeze and strengthen roads, so more weight can be hauled on provincial highways in winter. The winter weight period typically runs November 16 to March 14. It may be postponed if the weather stays mild.

The southwest follows a different calendar. There, winter weights don't apply until December 1, and they end on the last day of February.

For a heavy move, that window can matter. Ask the company whether your load and route benefit from winter weights, and what changes if the period starts late.

### Spring road bans and the thaw

As the thaw arrives, restrictions follow. Spring road restrictions depend on the weather. They typically start in the first week of March in the southwest, with the rest of the province following over two to three weeks.

A few details are worth knowing:

- Restriction orders are issued every Tuesday and Friday by 12:30 p.m. CST.
- They may last up to six weeks and can change with 48 hours' notice.
- Nine-month primary highways revert to secondary weights in spring: March 15 to June 15 in the south, and April 1 to June 30 in the north.

If your project can choose its date, avoid booking a heavy move into the thaw. If it can't, ask the hauler how it will route around restrictions, or what date it would suggest instead.

### Municipal roads and day-of conditions

Rural municipalities set their own weight limits. A route that is open on the highway may still be restricted on the last few kilometres of grid road to your site. Current provincial restrictions are posted on the Highway Hotline, or you can call 5-1-1.

Ask each company three things:

- How it checks restrictions before the move date, and again on the day.
- How it handles loading and securement in the cold, when the ground, ramps and decks can be icy.
- What happens to the schedule, and to the price, if weather or a new restriction delays the move.

A clear answer to that last question is worth as much as the quote itself.

## Questions to ask about cost and timing

Price and timing are where quotes look most alike and differ the most. The checklist below helps you compare like with like.

### What moves the price

Far North Crane's transport page names the main cost factors for moving equipment: the size and weight of the equipment, the transport distance, and any special requirements or equipment. The permit rules above add more factors:

- Permits and approvals, including any RM, city, utility or rail steps
- Escort vehicles, signs and lights
- Route constraints that add distance or limit travel times
- Lifts at loading and unloading

Two quotes that look far apart may be pricing different jobs. One may include permits, escorts and a crane at each end. The other may include only the truck and driver.

### What a written quote should list

Before you compare heavy haul trucking companies on price, make sure each quote names the same things:

- The equipment, with its dimensions and weight
- Pickup and drop-off locations
- Which permits and approvals are needed, and who obtains them
- Escorts, if the permit requires them
- How the load will be loaded and unloaded, including any crane
- The timeline, from permit application to set-down
- What is excluded, and what could change the price

If a quote leaves out a line, ask for it in writing before you commit. In Far North Crane's words: "We let you know your costs up-front before you commit to finishing large projects with us."

### Timing: permits, escorts and site readiness

Timing comes from three places. Most non-complicated permits aim for one business day, but special permits and building moves take longer. Seasonal restrictions can narrow the window. And the site has to be ready when the truck arrives.

Site readiness is the part you control. Clear the path, confirm there is room for the truck and any crane, disconnect the equipment from power and services, and have someone on site who can make decisions. Escorts also need to be booked to match the permit's travel times.

Far North Crane states its own commitment plainly: "We move machinery and materials safely and on-time." Whoever you hire, ask how they will hold the date and how they will tell you if something changes.

## Why one company for the lift and the haul helps

Every handoff on a machinery move is a place where time leaks out. A crane that arrives late leaves the loaded trailer waiting. A truck that shows up before the crane is set up leaves the crew standing around.

When one company plans the lift, the transport and the set-down, there is one schedule and one party accountable for it. The people who rig the machine also know how it will be unloaded, and the driver knows what the drop-off site looks like.

Far North Crane's transport page lays out its process in four steps:

1. **Quote:** the equipment and the move are reviewed, and the costs are set out.
2. **Route planning:** the route is worked out around the load.
3. **Loading:** operators load and secure the equipment.
4. **Delivery:** the load travels to its destination.

The company describes the result this way: "We have a track record of delivering on time and within budget, this is because we are able to take on the entire project from start to finish, ensuring fluidity throughout." You can read more about how that works on the page for [Far North Crane's heavy equipment transport service in Saskatoon](/heavy-equipment-transport-services-saskatoon).

![Far North Crane handling a heavy equipment lift and haul](${imgs[2]})

If you do hire separate companies, the same principle still applies. Put one person in charge of the whole schedule, and make sure the crane operator and the driver work from the same plan.

## Key takeaways for comparing heavy haul trucking companies

- A capable heavy haul company handles permits, route, trailer, securement, escorts and unloading, or tells you in writing which steps are yours.
- Non-divisible and oversize loads need a provincial permit, applied for through the SGI Permit Office.
- RM, city, SaskPower and SaskTel, and rail approvals can apply in addition to the provincial permit.
- Plan around winter weights and spring road bans, and check municipal limits on the last stretch of road.
- Confirm who does the lift at each end before you book the truck.
- Get costs, exclusions and the timeline in writing up front.
- One company for the lift and the haul means fewer handoffs and one schedule.

## Frequently asked questions

{{FAQ}}

## Book your next machinery move with a clear plan

The right heavy haul trucking company answers the permit, loading, seasonal and cost questions clearly, and puts the answers in writing. Use the checklist above on every quote you collect, and compare the answers as well as the totals.

If you are planning a move around Saskatoon, [tell us what needs to move and where](/contact). Include the load, the pickup and drop-off points and the date you have in mind, and we can talk through the move and the costs before you commit.`;

function inline(s: string): string {
  return s
    .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" loading="lazy" style="max-width:100%;height:auto">')
    .replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
    .replace(/\[([^\]]+)\]\((\/[^)]*)\)/g, '<a href="$2">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
}

function render(src: string): string {
  return src
    .split("\n\n")
    .map((b) => {
      if (b === "{{FAQ}}") return faqHtml;
      if (b.startsWith("## ")) return `<h2>${inline(b.slice(3))}</h2>`;
      if (b.startsWith("### ")) return `<h3>${inline(b.slice(4))}</h3>`;
      const lines = b.split("\n");
      if (lines.every((l) => l.startsWith("- ")))
        return `<ul>${lines.map((l) => `<li>${inline(l.slice(2))}</li>`).join("")}</ul>`;
      if (lines.every((l) => /^\d+\. /.test(l)))
        return `<ol>${lines.map((l) => `<li>${inline(l.replace(/^\d+\. /, ""))}</li>`).join("")}</ol>`;
      if (b.startsWith("![")) return inline(b);
      return `<p>${inline(b)}</p>`;
    })
    .join("\n");
}

function slugify(t: string): string {
  return t
    .replace(/<[^>]*>/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9_\- ]/g, "")
    .replace(/ /g, "-");
}

function addIds(html: string): string {
  const seen: Record<string, number> = {};
  return html.replace(/<h([23])>([\s\S]*?)<\/h\1>/g, (_m, lvl, inner) => {
    const base = slugify(inner);
    const n = seen[base] ?? 0;
    seen[base] = n + 1;
    const id = n === 0 ? base : `${base}-${n}`;
    return `<h${lvl} id="${id}">${inner}</h${lvl}>`;
  });
}

const body = render(md);
const firstH2 = body.indexOf("<h2>");
const intro = body.slice(0, firstH2);
const rest = body.slice(firstH2);

const article = addIds(
  `<section class="section"><div class="container"><div class="content-container">
<h1>${headline}</h1>
<div class="p-container">
${intro}
${rest}
</div></div></div></section>`
);

function transform(html: string): string {
  const s = html.indexOf('<section class="section is--contact-pattern">');
  const e = html.indexOf('<section class="section is--footer">');
  if (s < 0 || e < 0) return html;
  return html.slice(0, s) + article + html.slice(e);
}

export const metadata: Metadata = {
  title,
  description: desc,
  alternates: { canonical: url },
  openGraph: {
    title,
    description: desc,
    images: [og],
    type: "article",
    publishedTime: "2026-12-13",
    modifiedTime: "2026-12-13",
  },
  twitter: { card: "summary_large_image", title, description: desc, images: [og] },
};

export default function Page() {
  return (
    <>
      {ld.map((j, i) => (
        <script
          key={`post-ld-${i}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(j) }}
        />
      ))}
      <WebflowPage file="contact.html" transform={transform} />
    </>
  );
}
