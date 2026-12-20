import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { APPLE_PODCASTS_URL, AUDIO_PLATFORMS_ES, IVOOX_URL, PODCAST_PLATFORM_URLS, SPOTIFY_URL } from "./platforms";
import { podcastSeriesSchema } from "./podcastSeries";
import { countryList } from "./countries";
import { countryPageData } from "./countryPage";
import { guideFaq } from "./leadershipGuide";

describe("Podcast listening platforms", () => {
  test("Apple Podcasts follows Spotify in the series identities, without duplicates", () => {
    assert.deepEqual(podcastSeriesSchema.sameAs.slice(0, 2), [SPOTIFY_URL, APPLE_PODCASTS_URL]);
    assert.equal(new Set(podcastSeriesSchema.sameAs).size, podcastSeriesSchema.sameAs.length);
    assert.equal(APPLE_PODCASTS_URL, "https://podcasts.apple.com/es/podcast/el-diario-del-poder-podcast/id1896816112");
  });
  test("iVoox is absent from links and texts while it has no address", () => {
    assert.equal(IVOOX_URL, null);
    assert.deepEqual(PODCAST_PLATFORM_URLS, [SPOTIFY_URL, APPLE_PODCASTS_URL]);
    assert.equal(AUDIO_PLATFORMS_ES, "Spotify, Apple Podcasts");
    const texts = JSON.stringify([podcastSeriesSchema, guideFaq, countryList.map((country) => countryPageData(country).faq)]);
    assert.ok(!/ivoox/i.test(texts));
  });
});
