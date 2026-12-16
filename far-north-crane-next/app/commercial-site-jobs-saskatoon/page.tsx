import type { Metadata } from "next";
import WebflowPage from "@/components/WebflowPage";

const title = "Crane Construction Company for Saskatoon Commercial Sites";
const headline = "Crane Construction Company for Commercial Site Jobs in Saskatoon";
const desc =
  "Saskatoon crane construction company for steel erection, structure and sign installs, handled start to finish with costs known up-front. Request a quote.";
const url = "https://www.farnorthcrane.com/commercial-site-jobs-saskatoon";
const og =
  "https://uploads-ssl.webflow.com/606398120ed24f73ec185447/6140ed75476eab24ffa5ccd6_open-graph.jpg";
const img1 = "https://www.farnorthcrane.com/images/Far-North---Commercial-Jobsites.jpg";
const img2 = "https://www.farnorthcrane.com/images/Crane-Setup.jpg";

const faqs: [string, string][] = [
  [
    "Do you assess the site before a commercial lift?",
    "Site assessment comes before the lift plan on a commercial job. The visit checks site accessibility, terrain and ground conditions, and the specific lifting requirements of the load. What it finds shapes how and where the crane is set up. Far North Crane performs these on-site assessments at commercial projects, then recommends a plan.",
  ],
  [
    "When will I know what the crane work costs?",
    "Crane work costs depend on the crane type, how long the job runs, the lift capacity needed, the location and any special rigging. Those details differ from site to site, so each quote is built around the job. Far North Crane puts it simply: “We let you know your costs up-front before you commit to finishing large projects with us.”",
  ],
  [
    "Can one crew handle steel erection and in-ground installs on the same job?",
    "Steel erection and in-ground installs can be handled by one crew on the same job. At the Volkswagen dealership in Saskatoon, the 100-ton crane erected the pre-engineered steel structure and also installed the oil change pit into the ground. Keeping both with Far North Crane means one team plans every lift on the site.",
  ],
  [
    "Can sign or overhead installs be done outside normal hours?",
    "Sign and overhead installs can sometimes be done outside normal hours, depending on the job and the site. The Martinsville and Warman overpass signs, for example, were hoisted up to their posts by a 70-ton crane over two night-shifts. If your install needs off-hours work, mention it when you contact Far North Crane.",
  ],
  [
    "Do I need permits for a crane on a commercial site?",
    "Permit requirements for a crane on a commercial site depend on the location and the type of project. Check with your local authorities before the job is booked, since the rules depend on where you're working. Raise any permit questions when you send your project details to Far North Crane, so they're part of the plan from the start.",
  ],
];

const ld = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Commercial site crane work in Saskatoon",
    serviceType: "Commercial crane lifting, rigging and installs",
    description:
      "Crane lifting, rigging and installs on commercial construction sites in Saskatoon, including steel erection, structure installs, and sign and overhead installs, with an on-site assessment and costs given up-front.",
    url,
    provider: { "@type": "Organization", name: "Far North Crane", url: "https://www.farnorthcrane.com/" },
    areaServed: {
      "@type": "City",
      name: "Saskatoon",
      containedInPlace: { "@type": "AdministrativeArea", name: "Saskatchewan" },
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.farnorthcrane.com/" },
      { "@type": "ListItem", position: 2, name: "Commercial Site Jobs", item: url },
    ],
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
];

const faqHtml = faqs.map(([q, a]) => `<h3>${q}</h3><p>${a}</p>`).join("\n");

const article = `<section class="section"><div class="container"><div class="content-container">
<h1>${headline}</h1>
<div class="p-container">
<img src="${img1}" alt="Far North Crane mobile crane working on a commercial site in Saskatoon" style="max-width:100%;height:auto">
<p>Far North Crane is a family-owned crane construction company that lifts, rigs and installs on commercial sites in Saskatoon. We can take your job from start to finish, from the first site visit to the final lift.</p>
<p>This page covers the commercial work we handle: steel erection and structure installs, sign and overhead installs, the site assessment that comes before any lift, how we set costs up-front, and how we run the whole project. You'll also see two jobs we've done near Saskatoon.</p>
<p><a href="/contact">Request a quote</a> and tell us about your site.</p>

<h2>Why Saskatoon contractors call Far North Crane</h2>
<p>Choosing a crane construction company for a commercial build comes down to who runs it, what it has lifted and how it prices the work. Here's where we stand on each.</p>
<ul>
<li><strong>Family-owned and owner-led.</strong> Far North Crane is run by a father-son duo, Kevin &amp; Chad.</li>
<li><strong>30-year expertise.</strong> Kevin &amp; Chad bring 30 years of expertise in all aspects of the crane and rigging industry.</li>
<li><strong>70-ton and 100-ton cranes with local work behind them.</strong> Our 70-ton crane hoisted the Martinsville and Warman overpass signs, and our 100-ton crane worked the Volkswagen dealership in Saskatoon.</li>
<li><strong>Clear costs.</strong> “We let you know your costs up-front before you commit to finishing large projects with us.”</li>
</ul>

<h2>What our commercial site crane work includes</h2>
<p>Our commercial site work falls into two main kinds of lift: raising structure and raising signs. Both need the right crane, careful rigging and a plan for the ground the crane sits on.</p>
<h3>Steel erection and structure installs</h3>
<p>We erect pre-engineered steel structures and structural steel on commercial builds. At the Volkswagen dealership in Saskatoon, our 100-ton crane erected the pre-engineered steel structure. On the same job, it also installed the oil change pit into the ground.</p>
<p>Other commercial lifting we take on includes concrete and gravel pouring, statue hoisting and hoisting materials up to rooftop units. If a load has to go up, over or down into place on your site, ask us about it.</p>
<h3>Sign and overhead installs</h3>
<p>Sign work means lifting a heavy panel and setting it precisely, often high above a road or a building. We hoist billboards beside highways and signs mounted up on buildings. For the Martinsville and Warman overpass signs, our 70-ton crane hoisted the new signs up to their posts over two night-shifts.</p>
<h3>Who this service is for</h3>
<p>This work suits general contractors, site superintendents, developers and business owners with a commercial build or install in Saskatoon. If you need crane service for a commercial site as part of a bigger construction schedule, this is the place to start.</p>

<h2>How a commercial crane job runs, from site assessment to final lift</h2>
<p>Our commercial jobs follow five steps. Here's what happens between your first message and the final lift.</p>
<h3>1. Talk through the job</h3>
<p>It starts when you contact us with the project. Tell us what needs lifting, where the site is and when the work has to happen. The more detail you share, the sooner we can plan the lift.</p>
<h3>2. Site assessment</h3>
<img src="${img2}" alt="Far North Crane crew setting up a crane before a commercial lift" loading="lazy" style="max-width:100%;height:auto">
<p>On commercial projects, we do an on-site assessment before anything is lifted. We evaluate site accessibility, terrain conditions and the specific lifting requirements, then recommend a plan.</p>
<p>Those checks line up with general Canadian safety guidance. The <a href="https://www.ccohs.ca/oshanswers/safety_haz/materials_handling/crane_op.html" target="_blank" rel="noopener">Canadian Centre for Occupational Health and Safety's guidance on crane operation</a> lists what should happen before a load moves. Plan and lay out the job site and the lift, and check the ground for stability. Keep clear of overhead power lines, and confirm the load stays within the crane's rated capacity using its load rating chart.</p>
<h3>3. Up-front costs</h3>
<p>Cost depends on the crane type, how long the job runs, the lift capacity needed, the location and any special rigging. Those details change from site to site, so your quote is built around your job. “We let you know your costs up-front before you commit to finishing large projects with us.”</p>
<h3>4. Lift planning and the work itself</h3>
<p>Our team of expert riggers plan and design each big move so you don't have to worry about the logistics. On the day, the crane is set up and the load is rigged and lifted to the agreed plan. We move machinery and materials safely and on-time.</p>
<h3>5. Start-to-finish handling</h3>
<p>You don't have to hand the job between companies partway through. “We have a track record of delivering on time and within budget, this is because we are able to take on the entire project from start to finish, ensuring fluidity throughout.”</p>

<h2>What sets Far North apart on a commercial site</h2>
<p>Here are the specifics behind the way we work.</p>
<p><strong>One team for the whole job.</strong> On the Volkswagen dealership, the same crane and crew handled the steel erection above ground and the oil change pit below it. You deal with one company instead of coordinating two.</p>
<p><strong>Costs before commitment.</strong> You know what the crane work will cost before you commit, as set out in step 3 above.</p>
<p><strong>Off-hours work when the job calls for it.</strong> The overpass signs were hoisted over two night-shifts. That was one past job, so ask whether night work suits yours.</p>
<p><strong>Owner-led.</strong> Kevin &amp; Chad lead the business and bring 30-year expertise to every commercial lift.</p>
<p><strong>Help if you're new to cranes.</strong> If our clients are new to using our heavy lift equipment we are happy to walk you through every step of the process.</p>
<p>Not every job needs a managed lift. If you only need a crane with an operator rather than a full site job, our <a href="/residential-and-commercial-crane-rentals-saskatoon">commercial crane rentals in Saskatoon</a> are the simpler route.</p>

<h2>Commercial jobs we've done around Saskatoon</h2>
<p>Two jobs show the range of our commercial work, from building structure to highway signage.</p>
<h3>Volkswagen dealership, Saskatoon (100-ton crane)</h3>
<p>Our 100-ton crane erected the pre-engineered steel structure for the Volkswagen dealership in Saskatoon. It also installed the oil change pit into the ground. The project brought logistical challenges, and our team handled them.</p>
<h3>Martinsville and Warman overpass signs (70-ton crane)</h3>
<p>Our 70-ton crane hoisted the new Martinsville and Warman overpass signs up to their posts. The work was done over two night-shifts.</p>
<p>Want more detail? You can <a href="/past-projects">see the full write-ups of our past crane projects</a>, including both of these jobs.</p>

<h2>Commercial crane job FAQs</h2>
${faqHtml}

<h2>Get a quote for your commercial site job</h2>
<p>If you're looking for a crane construction company for a commercial build in Saskatoon, start with the details. Tell us the lift, the site and the timing. We'll give you costs up-front, before you commit to the job.</p>
<p><a href="/contact">Request a quote</a> through our contact form, and we'll start planning your lift.</p>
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
  openGraph: { title, description: desc, images: [og], type: "website" },
  twitter: { card: "summary_large_image", title, description: desc, images: [og] },
};

export default function Page() {
  return (
    <>
      {ld.map((j, i) => (
        <script
          key={`svc-ld-${i}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(j) }}
        />
      ))}
      <WebflowPage file="contact.html" transform={transform} />
    </>
  );
}
