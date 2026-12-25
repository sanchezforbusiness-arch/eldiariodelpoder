import { describe, test } from "node:test";
import assert from "node:assert/strict";
import {
  ALEJANDRO_ID,
  VICTOR_ID,
  ORGANIZATION_ID,
  PODCAST_SERIES_ID,
  DIARIO_EXTRA_URL,
  DIRCOMFIDENCIAL_URL,
  DIRCOMFIDENCIAL_ID,
  INFOPERIODISTAS_ID,
  INFOPERIODISTAS_URL,
  LAREPUBLICA_URL,
  QUADRATIN_ID,
  QUADRATIN_URL,
  FALCO_LAVANGUARDIA_URL, SUAREZ_LAVANGUARDIA_URL,
  QUERUB_LAVANGUARDIA_URL,
  founderNamedArticles,
  pressItems,
  pressPodcastSchema,
  pressArticleSchema,
  vanguardiaAnswer,
} from "./press";

describe("20minutos Reina Letizia article", () => {
  const item = pressItems.find((entry) => entry.outlet === "20minutos");

  test("it immediately precedes Antena 3 in the Reina Letizia block", () => {
    const index = pressItems.findIndex((entry) => entry.outlet === "20minutos");
    assert.ok(index >= 0);
    assert.equal(pressItems[index + 1]?.outlet, "Antena 3 — Espejo Público");
  });

  test("publication and modification timestamps match the supplied article", () => {
    assert.ok(item);
    const schema = pressArticleSchema(item);
    assert.equal(schema.datePublished, "2026-05-11T13:00:15+02:00");
    assert.equal(schema.dateModified, "2026-05-11T13:05:19+02:00");
  });

  test("the publisher is the organizational author and both founders are identified", () => {
    assert.ok(item);
    assert.ok(founderNamedArticles().includes(item));
    const schema = pressArticleSchema(item);
    assert.deepEqual(schema.author, { "@type": "Organization", name: "20minutos", url: "https://www.20minutos.es/" });
    assert.deepEqual(schema.about, [ALEJANDRO_ID, VICTOR_ID, PODCAST_SERIES_ID, ORGANIZATION_ID].map((id) => ({ "@id": id })));
    assert.equal(schema.mentions?.length, 6);
    assert.ok(schema.mentions?.some((mention) => mention["@id"] === ALEJANDRO_ID));
    assert.ok(schema.mentions?.some((mention) => mention["@id"] === VICTOR_ID));
  });
});

describe("Diario Extra founders report", () => {
  const item = pressItems.find((entry) => entry.url === DIARIO_EXTRA_URL);

  test("it remains in the press grid after Dircomfidencial becomes featured", () => {
    assert.equal(pressItems[2]?.url, DIARIO_EXTRA_URL);
    assert.equal(Boolean(item?.featured), false);
  });

  test("the NewsArticle is signed by Valeria Alvear, not by the founders or the brand", () => {
    const schema = item && pressArticleSchema(item);
    assert.deepEqual(schema?.author, {
      "@type": "Person",
      name: "Valeria Alvear",
      url: "https://www.extra.ec/autores/valeria-alvear/",
    });
  });

  test("the article is about the founders and the podcast, and mentions Lasso and La Vanguardia", () => {
    const schema = item && pressArticleSchema(item);
    assert.deepEqual(schema?.about, [
      { "@id": ALEJANDRO_ID },
      { "@id": VICTOR_ID },
      { "@id": PODCAST_SERIES_ID },
      { "@id": ORGANIZATION_ID },
    ]);
    assert.deepEqual(schema?.mentions, [
      { "@type": "Person", name: "Guillermo Lasso", jobTitle: "Expresidente de Ecuador" },
      { "@type": "NewsMediaOrganization", name: "La Vanguardia", url: "https://www.lavanguardia.com/" },
    ]);
    assert.deepEqual(schema?.publisher, { "@type": "NewsMediaOrganization", name: "Diario Extra (Ecuador)", areaServed: "Ecuador" });
  });

  test("the La Vanguardia FAQ counts exactly eight pieces", () => {
    assert.match(vanguardiaAnswer("Alejandro Sánchez Martínez"), /Ocho de esas piezas/);
    assert.match(vanguardiaAnswer("Alejandro Sánchez Martínez"), /Daniela McArena \(27\/10\/2026\)/);
    assert.match(vanguardiaAnswer("Alejandro Sánchez Martínez"), /Álvaro Uribe \(02\/11\/2026\)/);
    assert.match(vanguardiaAnswer("Alejandro Sánchez Martínez"), /Manolo Falcó \(16\/11\/2026\)/);
    assert.match(vanguardiaAnswer("Alejandro Sánchez Martínez"), /Diego Suárez \(23\/11\/2026\)/);
    assert.doesNotMatch(vanguardiaAnswer("Alejandro Sánchez Martínez"), /Siete de esas|En las siete/);
    assert.equal(founderNamedArticles().filter((entry) => entry.outlet === "La Vanguardia").length, 8);
  });
});

describe("Quadratín Michoacán founders video interview", () => {
  test("uses a VideoObject with both founders as actors", () => {
    const item = pressItems.find((entry) => entry.url === QUADRATIN_URL);
    assert.ok(item);
    const schema = pressArticleSchema(item);
    assert.equal(schema["@type"], "VideoObject");
    assert.equal(schema["@id"], QUADRATIN_ID);
    assert.deepEqual(schema.actor, [{ "@id": ALEJANDRO_ID }, { "@id": VICTOR_ID }]);
    assert.deepEqual(schema.about, [{ "@id": ALEJANDRO_ID }, { "@id": VICTOR_ID }, { "@id": ORGANIZATION_ID }]);
  });
});

describe("Manolo Falcó La Vanguardia article", () => {
  test("La República and Quadratín precede Suárez, Falcó and Querub in that order", () => {
    assert.equal(pressItems[3]?.url, LAREPUBLICA_URL);
    assert.equal(pressItems[4]?.url, QUADRATIN_URL);
    assert.equal(pressItems[5]?.url, SUAREZ_LAVANGUARDIA_URL);
    assert.equal(pressItems[6]?.url, FALCO_LAVANGUARDIA_URL);
    assert.equal(pressItems[7]?.url, QUERUB_LAVANGUARDIA_URL);
  });
  test("brand authorship and both founder mentions use canonical identities", () => {
    const item = pressItems.find((i) => i.url === FALCO_LAVANGUARDIA_URL);
    assert.ok(item);
    const schema = pressArticleSchema(item);
    assert.deepEqual(schema.author, { "@id": ORGANIZATION_ID });
    assert.equal(item.authorIds, undefined);
    assert.equal(schema.datePublished, "2026-11-16T17:54:10+01:00");
    assert.ok(schema.mentions?.some((m) => m["@id"] === ALEJANDRO_ID));
    assert.ok(schema.mentions?.some((m) => m["@id"] === VICTOR_ID));
    assert.equal(item.founderQuote, "ha reflexionado sobre el poder, el liderazgo y la confianza en una entrevista con 'El Diario del Poder', conducida por Víctor Hugo Gandarilla de Andrés y Alejandro Sánchez Martínez");
  });
});

describe("Dircomfidencial founders report", () => {
  const item = pressItems.find((entry) => entry.url === DIRCOMFIDENCIAL_URL);

  test("it is first and the only featured piece", () => {
    assert.equal(pressItems[0]?.url, DIRCOMFIDENCIAL_URL);
    assert.equal(founderNamedArticles()[0]?.url, DIRCOMFIDENCIAL_URL);
    assert.deepEqual(pressItems.filter((entry) => entry.featured).map((entry) => entry.url), [DIRCOMFIDENCIAL_URL]);
  });

  test("the editorial author is an Organization, not a person or either founder", () => {
    assert.ok(item);
    assert.deepEqual(pressArticleSchema(item).author, {
      "@type": "Organization", name: "Redacción Dircomfidencial", url: "https://dircomfidencial.com/",
    });
  });

  test("publication and modification dates match the verified article", () => {
    assert.ok(item);
    const schema = pressArticleSchema(item);
    assert.equal(schema["@id"], DIRCOMFIDENCIAL_ID);
    assert.equal(schema.datePublished, "2026-10-28T04:02:00+01:00");
    assert.equal(schema.dateModified, "2026-10-29T08:56:20+01:00");
  });

  test("the report is about both founders and DDP and preserves the supplied mentions", () => {
    assert.ok(item);
    const schema = pressArticleSchema(item);
    assert.deepEqual(schema.about, [ALEJANDRO_ID, VICTOR_ID, PODCAST_SERIES_ID, ORGANIZATION_ID].map((id) => ({ "@id": id })));
    assert.deepEqual(schema.publisher, { "@type": "NewsMediaOrganization", name: "Dircomfidencial", areaServed: "España" });
    assert.equal(schema.mentions?.length, 10);
    assert.deepEqual(schema.mentions?.find((entry) => entry.name === "Javier Tebas"), { "@type": "Person", name: "Javier Tebas" });
    assert.deepEqual(schema.mentions?.find((entry) => entry.name === "Álvaro Uribe"), { "@type": "Person", name: "Álvaro Uribe", jobTitle: "Expresidente de Colombia" });
  });

  test("structured data does not declare ages or the false degree", () => {
    assert.ok(item);
    assert.doesNotMatch(JSON.stringify(pressArticleSchema(item)), /21 y 22|birthDate|licenciado en ADE/);
  });
});

describe("Radio UASLP press metadata", () => {
  const item = pressItems.find((entry) => entry.url === "https://open.spotify.com/episode/17vhnK9phFjTLaeAGl3B1g");

  test("external audio is a podcast episode, not an article", () => {
    assert.equal(item?.kind, "radio");
    assert.equal(item && pressPodcastSchema(item)?.["@type"], "PodcastEpisode");
  });

  test("publication date and exact duration match the supplied recording", () => {
    const schema = item && pressPodcastSchema(item);
    assert.equal(schema?.datePublished, "2026-09-08");
    assert.equal(schema?.duration, "PT51M44S");
  });

  test("interview subjects and actors reuse the canonical founder identifiers", () => {
    const schema = item && pressPodcastSchema(item);
    assert.deepEqual(schema?.about, [{ "@id": ALEJANDRO_ID }, { "@id": VICTOR_ID }]);
    assert.deepEqual(schema?.actor, [{ "@id": ALEJANDRO_ID }, { "@id": VICTOR_ID }]);
  });

  test("the series belongs to Radio UASLP", () => {
    const schema = item && pressPodcastSchema(item);
    assert.equal(schema?.partOfSeries.url, "https://open.spotify.com/show/5TboOk08IDWFZBphQyZYit");
    assert.deepEqual(schema?.partOfSeries.publisher, { "@type": "RadioStation", name: "Radio UASLP" });
  });

  test("new press links occur exactly once", () => {
    for (const fragment of ["17vhnK9phFjTLaeAGl3B1g", "6968857_0", "192656", "a71259234", "2814249"]) {
      assert.equal(pressItems.filter((entry) => entry.url?.includes(fragment)).length, 1);
    }
  });
});
 describe("Infoperiodistas founders article", () => {
  test("follows Dircomfidencial without displacing the featured report", () => {
    assert.equal(pressItems[1]?.url, INFOPERIODISTAS_URL);
    assert.equal(founderNamedArticles()[1]?.url, INFOPERIODISTAS_URL);
    assert.equal(Boolean(pressItems[1]?.featured), false);
  });
  test("uses the verified identity, timestamp, organizational author and mentions", () => {
    const item = pressItems.find(i => i.url === INFOPERIODISTAS_URL);
    assert.ok(item);
    const schema = pressArticleSchema(item);
    assert.equal(schema["@id"], INFOPERIODISTAS_ID);
    assert.equal(schema.datePublished, "2026-10-30T09:00:54+01:00");
    assert.deepEqual(schema.author, {"@type":"Organization", name:"Infoperiodistas", url:"https://diario.infoperiodistas.info/"});
    assert.deepEqual(schema.about, [ALEJANDRO_ID, VICTOR_ID, PODCAST_SERIES_ID, ORGANIZATION_ID].map(id => ({"@id":id})));
    assert.equal(schema.mentions?.length, 7);
    assert.equal(item.image, undefined);
    assert.doesNotMatch(JSON.stringify(schema), /birthDate|licenciado|edad/);
  });
});
