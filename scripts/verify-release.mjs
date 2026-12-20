// Verify a built Pi Pita server in isolation or the release on each public domain.
// Public probes carry no operator credentials. The local child gets no DB or merchant env.
import { spawn } from "node:child_process";
import { once } from "node:events";
import { createServer } from "node:net";
import { setTimeout as sleep } from "node:timers/promises";

const [mode, expected, extra] = process.argv.slice(2);
if (
  !["--local", "--public"].includes(mode) ||
  !/^[a-f0-9]{40}$/i.test(expected ?? "") ||
  extra !== undefined
) {
  throw new Error("Usage: node scripts/verify-release.mjs (--local|--public) <full SHA>");
}

async function verify(url, label) {
  const response = await fetch(url, {
    redirect: "manual",
    headers: { Accept: "application/json", "Cache-Control": "no-cache" },
    signal: AbortSignal.timeout(10000),
  });
  if (
    response.status !== 200 ||
    !/^application\/json(?:\s*;|$)/i.test(response.headers.get("content-type") ?? "")
  ) {
    throw new Error(`${label}: expected JSON over HTTP 200, received HTTP ${response.status}`);
  }
  const health = await response.json();
  if (health?.status !== "ok" || health?.service !== "pipita") {
    throw new Error(`${label}: invalid Pi Pita health response`);
  }
  if (typeof health.commit !== "string" || health.commit.toLowerCase() !== expected.toLowerCase()) {
    throw new Error(`${label}: missing or different commit`);
  }
  console.log(`${label}: Pi Pita ${expected} verified`);
}

async function readLocalHtml(origin, hostname, path) {
  const response = await fetch(new URL(path, origin), {
    redirect: "manual",
    headers: { Accept: "text/html", "X-Forwarded-Host": hostname },
    signal: AbortSignal.timeout(10000),
  });
  if (
    response.status !== 200 ||
    !/^text\/html(?:\s*;|$)/i.test(response.headers.get("content-type") ?? "")
  ) {
    throw new Error(hostname + ": expected HTML over HTTP 200 for " + path);
  }
  return response.text();
}

async function verifyAbout(origin, hostname, title, organization, organizationUrl) {
  const html = await readLocalHtml(origin, hostname, "/about");
  const expectedOrganization = JSON.stringify({
    "@type": "Organization",
    name: organization,
    url: organizationUrl,
  });
  if (!html.includes("<title>" + title + "</title>") || !html.includes(expectedOrganization)) {
    throw new Error(hostname + ": About page returned the wrong storefront identity");
  }
  if (hostname === "pipita.ca" && !html.includes('aria-label="Pi Pita"')) {
    throw new Error(hostname + ": Pi Pita About content is missing");
  }
  console.log(hostname + ": compiled About identity verified");
}

async function verifyConnect(origin) {
  const pita = await readLocalHtml(origin, "pipita.ca", "/connect");
  const content = pita.match(/<article aria-label="Pi Pita"[^>]*>([\s\S]*?)<\/article>/)?.[1];
  if (
    !pita.includes("<title>Trouver Pi Pita en ligne</title>") ||
    !content?.includes('href="tel:+14509994999"') ||
    !content.includes("pi-pita-ndg") ||
    !content.includes("www.tiktok.com/@pipita.ca") ||
    /ppp|doordash|skipthedishes/i.test(content)
  ) {
    throw new Error("Pi Pita Connect: incorrect public links or brand");
  }

  const ppp = await readLocalHtml(origin, "pppmtl.com", "/connect");
  if (!ppp.includes("<title>Find PPP Pizzeria Online | NDG Montréal</title>")) {
    throw new Error("PPP Connect: original title missing");
  }
  console.log("Pi Pita and PPP: compiled Connect routes verified");
}

async function verifyTrack(origin) {
  const pita = await readLocalHtml(origin, "pipita.ca", "/track");
  const section = pita.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1];
  if (
    !pita.includes("<title>Track your order | Pi Pita</title>") ||
    !section?.includes(">Pi Pita Direct</button>") ||
    !section.includes(">Uber Eats</button>") ||
    section.includes(">DoorDash</button>") ||
    section.includes(">Skip</button>")
  ) {
    throw new Error("Pi Pita Track: incorrect available tracking options");
  }

  const ppp = await readLocalHtml(origin, "pppmtl.com", "/track");
  const sharedSection = ppp.match(/<main[^>]*>([\s\S]*?)<\/main>/)?.[1];
  if (
    !sharedSection?.includes(">PPP Direct</button>") ||
    !sharedSection.includes(">DoorDash</button>")
  ) {
    throw new Error("PPP Track: existing choices missing");
  }
  console.log("Pi Pita and PPP: compiled Track routes verified");
}

async function verifyMenu(origin) {
  const pita = await readLocalHtml(origin, "pipita.ca", "/menu");
  const ppp = await readLocalHtml(origin, "pppmtl.com", "/menu");
  const pitaHeading =
    /<h1[^>]*>(The full Pi Pita menu|Le menu Pi Pita complet|El menú completo de Pi Pita)<\/h1>/;
  const pppHeading =
    /<h1[^>]*>(The full PPP menu|Le menu PPP complet|El menú completo de PPP)<\/h1>/;
  if (
    !pita.includes("<title>Full Menu — Pi Pita NDG | Shawarma, Shish Taouk, Pitas</title>") ||
    !pitaHeading.test(pita) ||
    !ppp.includes("<title>Full Menu — PPP Pizzeria NDG | Chicken, Pizza, Poutine</title>") ||
    !pppHeading.test(ppp)
  ) {
    throw new Error("Menu: compiled route returned another storefront's identity");
  }
  const heldPhotos = [
    "F2GA9J2HCS7K6",
    "AAY56YXMZ1S3E",
    "B3R76CK0PVCJP",
    "6Y93X2BBAFSY8",
    "JDE3K8K9ETDB2",
    "CC2JG7EYN9QTG",
  ];
  const photoSource = (id) => 'src="/menu/clover/' + id + '-1200.webp"';
  if (heldPhotos.some((id) => pita.includes(photoSource(id)) || !ppp.includes(photoSource(id)))) {
    throw new Error("Menu: Pi Pita withheld photos must be hidden only on Pi Pita");
  }
  if (!pita.includes('src="/menu/clover/')) {
    throw new Error("Menu: Pi Pita must still show its other approved Clover photos");
  }
  console.log("Pi Pita and PPP: compiled menu identity and withheld photos verified");
}

async function verifyLocations(origin) {
  const index = await readLocalHtml(origin, "pipita.ca", "/locations");
  const ndg = await readLocalHtml(origin, "pipita.ca", "/locations/ndg");
  const stLeonard = await readLocalHtml(origin, "pipita.ca", "/locations/saint-leonard");
  const parent = await readLocalHtml(origin, "pppmtl.com", "/locations");
  const hidden = await fetch(new URL("/locations/montreal-nord", origin), {
    redirect: "manual",
    headers: { Accept: "text/html", "X-Forwarded-Host": "pipita.ca" },
    signal: AbortSignal.timeout(10000),
  });
  if (
    !index.includes("<title>Pi Pita Locations | Montréal &amp; Area</title>") ||
    !ndg.includes("6280 Av. Somerled") ||
    !ndg.includes("H3X 2B6") ||
    !stLeonard.includes("5839 Rue Jean-Talon E") ||
    !stLeonard.includes("H1S 1M4") ||
    !stLeonard.includes("Mo-Su 11:00-23:00") ||
    !parent.includes("<title>PPP Pizzeria Locations | Montréal &amp; Area</title>") ||
    hidden.status !== 404
  ) {
    throw new Error("Locations: expected Pi Pita and PPP location boundaries");
  }
  console.log("Pi Pita and PPP: compiled location directory and signed address facts verified");
}

async function verifyFaq(origin) {
  const pita = await readLocalHtml(origin, "pipita.ca", "/faq");
  const ppp = await readLocalHtml(origin, "pppmtl.com", "/faq");
  const pitaLocationQuestion =
    /Where are Pi Pita locations\?|Où se trouvent les emplacements Pi Pita\?/;
  if (
    !pita.includes("<title>FAQ | Pi Pita</title>") ||
    !pitaLocationQuestion.test(pita) ||
    !ppp.includes("<title>FAQ | PPP Pizzeria Montréal</title>") ||
    pitaLocationQuestion.test(ppp)
  ) {
    throw new Error("FAQ: compiled route returned another storefront's questions");
  }
  console.log("Pi Pita and PPP: compiled FAQs retain their own storefront facts");
}

async function verifyOrder(origin) {
  const pita = await readLocalHtml(origin, "pipita.ca", "/order");
  const ppp = await readLocalHtml(origin, "pppmtl.com", "/order");
  if (
    !pita.includes("<title>Order Online | Pi Pita NDG — Pickup &amp; Delivery</title>") ||
    !ppp.includes("<title>Order Online | PPP Pizzeria NDG — Pickup &amp; Delivery</title>")
  ) {
    throw new Error("Order pages: storefront identity mismatch");
  }
  console.log("Pi Pita and PPP: compiled Order identity verified without submitting an order");
}

async function verifyContacts(origin) {
  const pages = [
    ["/contact", "Contact | Pi Pita", "Contact | PPP Pizzeria Montréal"],
    ["/phone-order", "Order by phone | Pi Pita", "Order by phone | PPP Pizzeria Montréal"],
  ];
  for (const [path, pitaTitle, pppTitle] of pages) {
    const pita = await readLocalHtml(origin, "pipita.ca", path);
    const ppp = await readLocalHtml(origin, "pppmtl.com", path);
    if (
      !pita.includes("<title>" + pitaTitle + "</title>") ||
      !pita.includes("6280 Av. Somerled") ||
      !pita.includes("5839 Rue Jean-Talon E") ||
      !pita.includes('href="tel:+14509994999"') ||
      !ppp.includes("<title>" + pppTitle + "</title>")
    ) {
      throw new Error(path + ": compiled contact facts belong to the wrong storefront");
    }
  }

  const contact = await readLocalHtml(origin, "pipita.ca", "/contact");
  if (!contact.includes('href="mailto:on2go.ca@gmail.com"')) {
    throw new Error("Pi Pita contact: approved temporary contact is missing");
  }
  console.log("Pi Pita and PPP: compiled contact routes verified without calling or sending");
}

async function verifyHelp(origin) {
  const pages = [
    ["/help", "Pi Pita Help Centre | Orders, Contact &amp; Locations", "PPP Pizzeria Help Centre"],
    ["/support", "Support | Pi Pita", "Support | PPP Pizzeria Montréal"],
  ];
  for (const [path, title, sharedTitle] of pages) {
    const pita = await readLocalHtml(origin, "pipita.ca", path);
    const ppp = await readLocalHtml(origin, "pppmtl.com", path);
    const main = pita.match(/<main(?:\s[^>]*)?>[\s\S]*?<\/main>/)?.[0] ?? "";
    if (
      !pita.includes("<title>" + title + "</title>") ||
      (pita.match(/<main(?:\s|>)/g) ?? []).length !== 1 ||
      !ppp.includes("<title>" + sharedTitle) ||
      !["/track", "/contact", "/faq", "/locations"].every((link) =>
        main.includes('href="' + link + '"'),
      ) ||
      /PPP Pizzeria|ppp-pizzeria|<form\b/.test(main)
    ) {
      throw new Error(path + ": compiled help directs customers to another storefront");
    }
  }
  console.log("Pi Pita and PPP: compiled Help and Support destinations use their own storefront");
}

async function verifyOrderHelp(origin) {
  const pita = await readLocalHtml(origin, "pipita.ca", "/support/order");
  const ppp = await readLocalHtml(origin, "pppmtl.com", "/support/order");
  const pitaMain = pita.match(/<main(?:\s[^>]*)?>[\s\S]*?<\/main>/)?.[0] ?? "";
  const pppMain = ppp.match(/<main(?:\s[^>]*)?>[\s\S]*?<\/main>/)?.[0] ?? "";
  const checks = {
    "Pi Pita title": pita.includes("<title>Order help | Pi Pita</title>"),
    "Pi Pita direct lookup":
      pitaMain.includes("Pi Pita Direct") && !pitaMain.includes("PPP Direct"),
    "Pi Pita phone": pitaMain.includes('href="tel:+14509994999"'),
    "PPP title": ppp.includes("<title>Order help | PPP Pizzeria Montréal</title>"),
    "PPP direct lookup": pppMain.includes("PPP Direct"),
  };
  const failed = Object.keys(checks).filter((check) => !checks[check]);
  if (failed.length > 0) {
    throw new Error("/support/order: storefront checks failed: " + failed.join(", "));
  }
  console.log("Pi Pita and PPP: order support labels and contacts verified without lookup");
}

async function verifyOnlinePresence(origin) {
  const pita = await readLocalHtml(origin, "pipita.ca", "/around-the-web");
  const ppp = await readLocalHtml(origin, "pppmtl.com", "/around-the-web");
  const contact = await readLocalHtml(origin, "pipita.ca", "/connect");
  const pitaMain = pita.match(/<main(?:\s[^>]*)?>[\s\S]*?<\/main>/)?.[0] ?? "";
  const knownDestinations = ["pi-pita-ndg/", "tiktok.com/@pipita.ca", "maps/place/Pi+Pita"];
  if (
    !pita.includes("<title>Around the Web | Pi Pita</title>") ||
    !ppp.includes("<title>Talking About PPP") ||
    !knownDestinations.every((part) => pitaMain.includes(part) && contact.includes(part)) ||
    !pitaMain.includes('href="/contact"') ||
    /ppp-pizzeria|ppp_pizzeria|pppmtl\.com1|montréal-nord/i.test(pitaMain)
  ) {
    throw new Error("/around-the-web: compiled destinations do not match the storefront");
  }
  console.log("Pi Pita and PPP: compiled online profiles belong to their own storefronts");
}

async function verifySitemaps(origin) {
  const piPitaPaths = [
    "/about",
    "/locations",
    "/locations/ndg",
    "/locations/saint-leonard",
    "/connect",
    "/around-the-web",
    "/contact",
    "/faq",
    "/help",
    "/support",
    "/track",
    "/phone-order",
  ];
  for (const hostname of ["pipita.ca", "www.pipita.ca", "pppmtl.com"]) {
    const response = await fetch(new URL("/sitemap.xml", origin), {
      redirect: "manual",
      headers: { Accept: "application/xml", "X-Forwarded-Host": hostname },
      signal: AbortSignal.timeout(10000),
    });
    if (
      response.status !== 200 ||
      !/^application\/xml(?:\s*;|$)/i.test(response.headers.get("content-type") ?? "")
    ) {
      throw new Error(hostname + ": expected sitemap XML over HTTP 200");
    }
    const xml = await response.text();
    const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]));
    const paths = new Set(urls.map(({ pathname }) => pathname));
    const canonicalHost = hostname === "www.pipita.ca" ? "pipita.ca" : hostname;
    if (
      !piPitaPaths.every((path) => paths.has(path)) ||
      urls.length !== paths.size ||
      urls.some((url) => url.host !== canonicalHost || url.protocol !== "https:") ||
      (canonicalHost === "pipita.ca" && paths.has("/locations/montreal-nord"))
    ) {
      throw new Error(hostname + ": compiled sitemap exposes missing or incorrect brand paths");
    }
  }
  console.log("Pi Pita apex, www and PPP: compiled sitemaps use their own canonical public routes");
}

async function verifyBusinessEnquiries(origin) {
  const pages = [
    ["/careers", "Careers at Pi Pita", "Careers at PPP Pizzeria"],
    ["/franchise", "Franchise enquiries | Pi Pita", "Franchise With PPP Pizzeria"],
  ];
  for (const [path, title, sharedTitle] of pages) {
    const pita = await readLocalHtml(origin, "pipita.ca", path);
    const ppp = await readLocalHtml(origin, "pppmtl.com", path);
    const main = pita.match(/<main(?:\s[^>]*)?>[\s\S]*?<\/main>/)?.[0] ?? "";
    if (
      !pita.includes("<title>" + title + "</title>") ||
      !ppp.includes("<title>" + sharedTitle) ||
      !main.includes('href="/contact"') ||
      (path === "/franchise" && !main.includes('href="/locations"')) ||
      /PPP Pizzeria|<form\b|mailto:/i.test(main)
    ) {
      throw new Error(path + ": compiled enquiries have incorrect storefront destinations");
    }
  }
  console.log("Pi Pita and PPP: compiled careers and franchise contacts use their own storefront");
}

if (mode === "--public") {
  const urls = new Set(["https://pipita.ca/healthz", "https://www.pipita.ca/healthz"]);
  const additional = process.env.PIPITA_HEALTHCHECK_URL?.trim();
  if (additional) {
    const url = new URL(additional);
    if (url.protocol !== "https:" || url.username || url.password) {
      throw new Error("Additional health check must use HTTPS without credentials");
    }
    urls.add(url.href);
  }
  const checks = await Promise.allSettled(
    [...urls].map((url) => verify(url, new URL(url).hostname)),
  );
  for (const result of checks) {
    if (result.status === "rejected") {
      console.error(result.reason.message);
      process.exitCode = 1;
    }
  }
} else {
  const host = "127.0.0.1";
  const socket = createServer();
  socket.listen(0, host);
  await once(socket, "listening");
  const port = String(socket.address().port);
  await new Promise((resolve) => socket.close(resolve));
  const child = spawn(process.execPath, [".output/server/index.mjs"], {
    env: { HOST: host, PORT: port, NODE_ENV: "production" },
    stdio: "inherit",
  });
  const exit = once(child, "exit");
  try {
    for (let i = 0; ; i++) {
      if (child.exitCode !== null || child.signalCode)
        throw new Error("Nitro exited during startup");
      try {
        await verify(`http://${host}:${port}/healthz`, "local build");
        break;
      } catch (error) {
        if (i >= 99 || error.cause?.code !== "ECONNREFUSED") throw error;
        await sleep(150);
      }
    }
    const origin = "http://" + host + ":" + port;
    await verifyAbout(origin, "pipita.ca", "À propos | Pi Pita", "Pi Pita", "https://pipita.ca");
    await verifyAbout(
      origin,
      "pppmtl.com",
      "Our Story | PPP Pizzeria Montreal",
      "PPP Pizzeria",
      "https://pppmtl.com",
    );
    await verifyConnect(origin);
    await verifyTrack(origin);
    await verifyMenu(origin);
    await verifyLocations(origin);
    await verifyFaq(origin);
    await verifyOrder(origin);
    await verifyContacts(origin);
    await verifyHelp(origin);
    await verifyOrderHelp(origin);
    await verifyOnlinePresence(origin);
    await verifySitemaps(origin);
    await verifyBusinessEnquiries(origin);
  } finally {
    child.kill("SIGTERM");
    const stop = setTimeout(() => child.kill("SIGKILL"), 3000);
    await exit;
    clearTimeout(stop);
  }
}
