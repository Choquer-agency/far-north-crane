import type { Metadata } from "next";
import WebflowPage from "@/components/WebflowPage";

const title = "Crane Hoisting Explained: Planning a Safe Heavy Lift | Far North Crane";
const headline =
  "Crane Hoisting Explained: How a Heavy Lift Is Planned, Rigged and Finished Safely";
const desc =
  "What crane hoisting involves, from the site check and lift plan to rigging and night lifts, explained by a Saskatoon crane and rigging team.";
const url = "https://www.farnorthcrane.com/blog/crane-hoisting-guide";
const og =
  "https://uploads-ssl.webflow.com/606398120ed24f73ec185447/6140ed75476eab24ffa5ccd6_open-graph.jpg";
const img1 = "/images/Far-North-Crane---Commercial-Rental.JPG";
const img2 = "/images/Far-North-Crane-Specialist.jpg";

const faqs: [string, string][] = [
  [
    "What is the difference between hoisting and rigging?",
    "Rigging and hoisting are two halves of one lift. Rigging attaches the load to the crane and balances it, using slings and hardware at the planned pick points. Hoisting is the crane lifting, moving and setting that rigged load. Both are planned together before the lift.",
  ],
  [
    "Who gives the signals during a crane hoist?",
    "Signals during a hoist come from one trained signaller standing in clear view of the operator. Only one person signals at a time, but the operator obeys a STOP signal from anyone, according to CCOHS. In Saskatchewan, the signaller must be sufficiently trained.",
  ],
  [
    "What should I have ready before booking a crane hoist?",
    "Before booking, gather the load's approximate weight and dimensions, where it sits now and where it needs to go. Note the site access, any overhead hazards such as power lines, and the timing, including off-hours needs. Far North Crane can quote from those details.",
  ],
];

const ld = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description: desc,
    mainEntityOfPage: url,
    datePublished: "2026-12-08",
    dateModified: "2026-12-08",
    image: ["https://www.farnorthcrane.com" + img1, "https://www.farnorthcrane.com" + img2],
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

const faqHtml = faqs
  .map(([q, a], i) => `<h3 id="faq-${i + 1}">${q}</h3><p>${a}</p>`)
  .join("\n");

const article = `<section class="section"><div class="container"><div class="content-container">
<h1>${headline}</h1>
<div class="p-container">
<p>Crane hoisting is the work of lifting a heavy load, moving it under control and setting it exactly where it belongs. Most of what makes a hoist safe is decided before the crane arrives. The weight is known, the ground is checked and the lift plan is written down. This guide covers each stage: the site check and lift plan, rigging and signalling on the day, hoisting inside a working plant, night lifts, choosing the machine and what drives the cost. It is written for site and plant managers around Saskatoon who are getting ready to book a lift.</p>
<img src="${img1}" alt="Far North Crane mobile crane set up on a commercial lift site" loading="lazy" style="max-width:100%;height:auto">

<h2 id="what-crane-hoisting-covers">What crane hoisting covers</h2>
<p>A hoist has three parts. The crane lifts the load off its support. It then moves the load by swinging, booming out or travelling. Finally it sets the load down on a foundation, post, roof or pad, or into a building.</p>
<p>Typical loads include structural steel beams and columns, highway and building signs, roof-mounted HVAC units, vessels and tanks, and machinery going into or out of a plant.</p>
<p>Hoisting and rigging are separate jobs that work together. Rigging attaches the load to the hook and balances it. Hoisting is the crane moving that rigged load. A lift needs both done right.</p>

<h2 id="before-the-lift-site-check-load-weight-and-the-lift-plan">Before the lift: site check, load weight and the lift plan</h2>
<p>The planning stage is where crane hoisting is made safe. Three questions get answered before anyone books a crane.</p>
<h3 id="know-the-load">Know the load</h3>
<p>Start with the weight, and include the rigging. Slings, shackles and spreader bars all add to what the crane carries. Record the dimensions, find the centre of gravity and choose the pick points. A load with an off-centre weight will tilt as it leaves the ground unless the rigging is set to match.</p>
<h3 id="check-the-site">Check the site</h3>
<p>The crane needs a firm, level setup area with room to extend its outriggers. Walk the access route the crane will drive in on. Look up for power lines, roof edges and pipe racks. Then trace the swing path from pick to landing so nothing sits in the way.</p>
<h3 id="write-the-lift-plan">Write the lift plan</h3>
<p>The lift plan puts the decisions on paper: which crane, where it sets up, the working radius, the rigging method, who signals the operator, the exclusion zone and the timing. Saskatchewan workplaces fall under The Occupational Health and Safety Regulations, 2020 (in force since April 1, 2021), and <a href="https://www.saskatchewan.ca/business/safety-in-the-workplace" target="_blank" rel="noopener">everyone in the workplace is legally responsible for safety</a>. A written plan gives every person on site the same picture.</p>

<h2 id="rigging-and-signalling-on-the-day">Rigging and signalling on the day</h2>
<img src="${img2}" alt="Crane rigging specialist preparing a load before a hoist" loading="lazy" style="max-width:100%;height:auto">
<h3 id="rigging-the-load">Rigging the load</h3>
<p>Riggers choose slings and hardware rated for the load and attach them at the planned pick points. Before the full hoist, the operator makes a short test lift, raising the load just clear of its support. That pause shows whether the load hangs level and the rigging is seated properly. If it tilts, it goes back down and the rigging is adjusted.</p>
<h3 id="who-signals-the-crane-operator">Who signals the crane operator</h3>
<p>The <a href="https://www.ccohs.ca/oshanswers/safety_haz/materials_handling/signals.html" target="_blank" rel="noopener">Canadian Centre for Occupational Health and Safety guidance on crane signals</a> says the operator should move loads by an established code of signals, given by a signaller. A signaller may be required by law. That applies especially when the operator cannot see the load, the landing or the path of travel. It also applies when the operator is too far away to judge distance, or when the crane works near power lines. In Saskatchewan, signallers must be sufficiently trained.</p>
<p>Loads move on signals from one signaller. The operator must obey a STOP signal no matter who gives it. The signaller wears high-visibility apparel, stays in clear view of the operator and keeps people out of the operating area. They never direct a load over a person, and they do no other job while signalling.</p>
<p>When distance or weather make visual signals unworkable, the employer must provide a radio, telephone or other audible signalling device. A pause is called with the "dog everything" signal: hands clasped in front of the body.</p>

<h2 id="hoisting-inside-a-working-plant">Hoisting inside a working plant</h2>
<p>Plant maintenance brings its own kind of hoist. A worn machine comes out, a component is lifted out for repair, or new equipment is set in place during a shutdown. These lifts happen inside or right beside a working facility.</p>
<p>That makes planning matter even more. Access is tight, overhead structures crowd the swing path and other crews work nearby. The shutdown window is fixed, so lifts are sequenced to keep downtime short. Each piece comes out and goes in without holding up the next crew.</p>
<p>Far North Crane offers custom heavy lifting for <a href="/industrial-plant-maintenance-saskatoon">industrial plant maintenance in Saskatoon</a>. The aim is to cut down maintenance times, and each job starts with an action plan.</p>

<h2 id="night-and-off-hours-lifts">Night and off-hours lifts</h2>
<p>Some hoists are scheduled at night or outside normal hours. Traffic is lighter, a road or lane can be closed, or a plant is already down. Working in the dark changes how the hoist itself is run.</p>
<p>The load, the landing and the swing path need strong lighting. Crews keep a clear line of communication, using radios where hand signals can't be seen. The exclusion zone is held tightly, because people and vehicles are harder to spot at night.</p>
<p>Here is one of our own night jobs: "Hoisted the new Martinsville and Warman overpass signs up to their posts with our 70-ton crane. We did it over two night-shifts." You can read about <a href="/past-projects">the overpass sign job on our past projects page</a>.</p>

<h2 id="crane-truck-service-or-a-larger-crane-matching-the-machine-to-the-load">Crane truck service or a larger crane: matching the machine to the load</h2>
<p>The load decides the machine. Four things drive the choice: the weight including rigging, the radius, the height and the site access. The radius is how far the boom must reach from the setup point. A crane's capacity drops as the radius grows. A light load set far away can need more machine than a heavy load set close by.</p>
<p>A service crane, the smaller truck-mounted kind, suits lighter, quicker picks and tight sites. Crane truck service can work well where a big machine has no room to set up. Heavier loads, longer reaches and taller lifts call for a larger mobile crane, which needs more setup room.</p>
<p>When you ask about a <a href="/residential-and-commercial-crane-rentals-saskatoon">commercial crane rental in Saskatoon</a>, describe the lift. Give the weight, the distance from where the crane can park to where the load lands, and any overhead obstacles.</p>

<h2 id="what-affects-the-cost-of-crane-hoisting">What affects the cost of crane hoisting</h2>
<p>The price of a hoist follows its inputs, and those change from job to job. The main factors are:</p>
<ul>
<li>Crane size and type</li>
<li>Load weight and working radius</li>
<li>Hours on site, including setup</li>
<li>Rigging needs</li>
<li>Night or off-hours work</li>
<li>Travel to the site and any permits</li>
</ul>
<p>We let you know your costs up-front before you commit to finishing large projects with us. On the day itself, the standard is just as plain. We move machinery and materials safely and on-time.</p>

<h2 id="frequently-asked-questions">Frequently asked questions</h2>
${faqHtml}

<h2 id="key-takeaways">Key takeaways</h2>
<ul>
<li>A safe hoist is planned before the crane arrives: the load, the site and the lift plan.</li>
<li>Rigging and signalling are separate roles, with one signaller and STOP obeyed from anyone.</li>
<li>Plant hoists are sequenced around the shutdown window.</li>
<li>Weight, radius and site access decide between a service crane and a larger crane.</li>
<li>Cost depends on the crane, the hours, the rigging and the timing.</li>
</ul>

<h2 id="planning-a-hoist-in-saskatoon">Planning a hoist in Saskatoon</h2>
<p>If you know the load, the site and the timing, the hoist can be planned properly from the first pick to the final set. For a lift inside a facility, send us the weight, the dimensions and your shutdown window through our <a href="/industrial-plant-maintenance-saskatoon">plant maintenance lifting page</a>, and ask for a quote.</p>
</div></div></div></section>`;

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
  openGraph: { title, description: desc, images: [og], type: "article" },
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
