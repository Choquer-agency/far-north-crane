import type { Metadata } from "next";
import WebflowPage from "@/components/WebflowPage";

const title = "Crane Services on a Commercial Build: Before, During & After";
const headline =
  "Crane Services on a Commercial Build: What Happens Before, During and After the Lift";
const desc =
  "What crane services involve on a Saskatoon commercial build: site assessment, lift planning, rigging, signals, handover and what site managers should prepare.";
const url = "https://www.farnorthcrane.com/blog/crane-services-commercial-build";
const og =
  "https://uploads-ssl.webflow.com/606398120ed24f73ec185447/6140ed75476eab24ffa5ccd6_open-graph.jpg";
const img1 = "/images/Far-North---Commercial-Jobsites.jpg";
const img2 = "/images/Single-Crane-Lifting.JPG";
const heavyUrl = "https://www.ccohs.ca/oshanswers/safety_haz/working-safety-around-heavy-equipment.html";
const signalsUrl = "https://www.ccohs.ca/oshanswers/safety_haz/materials_handling/signals.html";

const faqs: [string, string][] = [
  [
    "How far in advance should I book crane services for a commercial build?",
    "Book once you know the lift date and the load details. Lead time depends on the size of crane the job needs and the season. Calling early also leaves room for the site assessment and lift plan.",
  ],
  [
    "Who supplies the signaller for a crane lift?",
    "The signaller can come from your crew or from the crane company. Either way, the person must be trained (CCOHS lists Saskatchewan's requirement as sufficiently trained) and agreed on before lift day. Settle it during planning so neither side assumes the other has it covered.",
  ],
  [
    "Does the crane company inspect the crane before it comes to site?",
    "Crane inspection and maintenance should follow the manufacturer's specifications and jurisdictional regulatory requirements, according to CCOHS. Ask the crane company to show you the records. Far North Crane's homepage notes that it does on-site assessments before commercial lifts, which is a good moment to ask.",
  ],
];

const ld = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description: desc,
    mainEntityOfPage: url,
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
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

const faqHtml = faqs.map(([q, a]) => `<h3>${q}</h3><p>${a}</p>`).join("\n");

const rawArticle = `<section class="section"><div class="container"><div class="content-container">
<h1>${headline}</h1>
<div class="p-container">
<p>Crane services on a commercial build come in three stages, and most of the work happens before the crane arrives. Before the lift, the crane company assesses the site and plans the lift. During it, the load is rigged, one signaller directs the operator and the area under the load stays controlled; after it, the crane packs up and hands the area back. For Saskatoon site managers, this guide ends with a checklist of what to have ready before you book.</p>
<img src="${img1}" alt="Mobile crane working on a commercial construction site in Saskatoon, its boom raised above the work area" loading="lazy" style="max-width:100%;height:auto">

<nav aria-label="Table of contents">
<p><strong>Table of contents</strong></p>
<ul>
<li><a href="#before-the-lift-site-assessment-and-lift-planning">Before the lift: site assessment and lift planning</a></li>
<li><a href="#picking-the-right-crane-for-the-job">Picking the right crane for the job</a></li>
<li><a href="#during-the-lift-rigging-signals-and-safety">During the lift: rigging, signals and safety</a></li>
<li><a href="#after-the-lift-clean-up-and-handover">After the lift: clean-up and handover</a></li>
<li><a href="#what-a-site-manager-should-prepare-before-booking-crane-services">What a site manager should prepare before booking crane services</a></li>
<li><a href="#planning-a-commercial-lift-in-saskatoon">Planning a commercial lift in Saskatoon?</a></li>
</ul>
</nav>

<h2>Before the lift: site assessment and lift planning</h2>
<p>A lift is only as good as the plan behind it. That plan starts with someone from the crane company walking the site.</p>
<h3>What the crane company looks at on site</h3>
<p>The first question is access. Can the crane and its support trucks get in, set up and leave again? The next is the ground where the crane will stand, because soft or uneven ground changes where a crane can safely set up.</p>
<p>The assessment also looks up and down. Overhead power lines near the swing path and buried utilities under the setup area both shape the plan. Then come the numbers: each load's weight and dimensions, how far the boom has to reach and how high the load has to lift.</p>
<p>Far North Crane does this on commercial projects, checking site accessibility, terrain conditions and specific lifting requirements before it recommends a plan.</p>
<h3>The written plan for the lift</h3>
<p>According to the Canadian Centre for Occupational Health and Safety (CCOHS), employers must assess the risks, and heavy equipment use <a href="${heavyUrl}" target="_blank" rel="noopener">requires a safe work plan</a>. That plan can cover the work area, information about the lift and a review of utility locates.</p>
<p>A traffic control plan sits alongside it. It shows the site layout, where the crane will be stationed, hazards such as overhead lines, and the access and exit points. It also marks pedestrian walkways, muster points and how the crew will communicate, by hand signals or radio.</p>
<p>Cost comes out of the same planning work. In Far North Crane's words: "We let you know your costs up-front before you commit to finishing large projects with us."</p>

<h2>Picking the right crane for the job</h2>
<p>The crane is chosen to suit the plan, after the assessment. A crane's rated capacity drops as the boom reaches further out. A crane that can pick a load beside its own base may not be able to place that same load across the site.</p>
<p>That is why the crane company asks for three figures:</p>
<ul>
<li><strong>Weight:</strong> the heaviest single load, from the supplier's drawings or spec sheet.</li>
<li><strong>Radius:</strong> the distance from where the crane can set up to where the load lands.</li>
<li><strong>Height:</strong> how high the load has to travel to clear walls, parapets or anything else in its path.</li>
</ul>
<p>Those three numbers decide the size of crane. The <a href="/past-projects">steel erection and overpass sign jobs on our past projects page</a> show how that plays out. A 100-ton crane erected the pre-engineered steel structure and installed the oil change pit at the Volkswagen dealership in Saskatoon. A 70-ton crane hoisted the Martinsville and Warman overpass signs over two night-shifts.</p>
<p>The crane itself should also arrive ready to work. CCOHS says heavy equipment should be maintained and inspected according to the manufacturer's specifications and jurisdictional regulatory requirements. Ask to see those records before lift day.</p>

<h2>During the lift: rigging, signals and safety</h2>
<p>On lift day, the crane sets up in its planned position and the crew rigs the first load. A signaller then directs the operator through each pick, while the area under and around the load stays clear. Far North Crane puts its standard simply: "We move machinery and materials safely and on-time."</p>
<img src="${img2}" alt="Mobile crane lifting a load on a snowy job site, with the boom extended over the work area" loading="lazy" style="max-width:100%;height:auto">
<h3>One signaller, and a stop anyone can call</h3>
<p>CCOHS guidance on <a href="${signalsUrl}" target="_blank" rel="noopener">crane and hoist hand signals</a> says the operator should move loads on signals from one signaller only. The exception is when the signaller cannot see the load or the operator. A STOP signal is different: the operator must obey it no matter who gives it.</p>
<p>A signaller matters most when the operator's view of the load or landing spot is blocked. The same goes when the operator is too far away to judge distance, or when the lift is near power lines. In Saskatchewan, the signaller must be sufficiently trained.</p>
<p>Hand signals do not always work. When distance or weather gets in the way, the employer must provide a radio, telephone or other audible signalling device. Crews also use the phrase "dog everything" to pause all motion, for example when it starts raining or a load does not fit the space planned for it.</p>
<h3>Keeping people clear of the load</h3>
<p>The signaller wears high-visibility apparel, stays in clear view of the operator and does no other job while signalling. They keep people outside the crane's operating area and never direct a load over a person.</p>
<p>Everyone else on site stays out of the swing radius and away from the operator's blind spots. Standard site gear applies: a hard hat, CSA-certified protective footwear and high-visibility clothing.</p>

<h2>After the lift: clean-up and handover</h2>
<p>Once the last pick is set, the rigging comes off and is stowed. The crane is stripped down and leaves by the access route planned at the start. The work zone is cleared, temporary traffic control and exclusion zones come down, and the area goes back to the site team.</p>
<p>Most commercial builds need more than one lift. When the next phase needs another pick or equipment moved, it is simpler if the same company plans both. Far North Crane describes it this way: "We have a track record of delivering on time and within budget, this is because we are able to take on the entire project from start to finish, ensuring fluidity throughout."</p>

<h2>What a site manager should prepare before booking crane services</h2>
<p>A few facts gathered early make the assessment faster and the plan more accurate. Have these ready before you call:</p>
<ol>
<li><strong>Load weights and dimensions.</strong> The supplier's drawings or spec sheets are the easiest source.</li>
<li><strong>Landing spots.</strong> Mark where each load goes and roughly how far it is from a likely crane position.</li>
<li><strong>Access and ground.</strong> Note the route in for the crane and trucks, and the ground where the crane will set up.</li>
<li><strong>Utility locates and overhead lines.</strong> Request locates early and note any lines near the work area.</li>
<li><strong>Signaller.</strong> Decide whether someone on your crew will signal or the crane company supplies one.</li>
<li><strong>Delivery timing.</strong> Schedule material deliveries so trucks and the crane don't wait on each other.</li>
<li><strong>Lift date and fallback.</strong> Pick a date and a backup in case weather stops the lift.</li>
</ol>
<p>With this list in hand, the first conversation about crane services moves straight to the plan.</p>

<h2>Key takeaways</h2>
<ul>
<li>A site assessment and a written lift plan come first.</li>
<li>The crane is chosen from load weight, radius and height.</li>
<li>One trained signaller directs the lift, and anyone can call a stop.</li>
<li>Keep people out of the swing radius and never under a load.</li>
<li>After the lift, the crew hands a clear area back to the site.</li>
<li>Prepare loads, access, locates and timing before you book.</li>
</ul>

<h2>Frequently asked questions</h2>
${faqHtml}

<h2>Planning a commercial lift in Saskatoon?</h2>
<p>Good crane services on a commercial build are mostly planning, and a prepared site makes lift day short and predictable. Far North Crane is a family-owned Saskatoon crane and rigging company led by father and son Kevin and Chad. <a href="/contact">Tell us your load, location and lift date</a> and we'll talk it through.</p>
</div></div></div></section>`;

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

const article = addIds(rawArticle);

function transform(html: string): string {
  const s = html.indexOf('<section class="section is--contact-pattern">');
  const e = html.indexOf('<section class="section is--footer">');
  if (s < 0 || e < 0) return html;
  // The navigation is borrowed from Contact. This article is a different page.
  const navigation = (part: string) => part
    .replaceAll('href="/contact" aria-current="page"', 'href="/contact"')
    .replaceAll(' w--current"', '"');
  return navigation(html.slice(0, s)) + article + navigation(html.slice(e));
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
