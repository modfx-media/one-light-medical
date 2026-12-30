import { cache } from "react";

import { fallbackWithoutCaching } from "@/lib/cms/safe";
import {
  fiveStarReviews,
  googleReviewsMeta,
  isFiveStarReview,
  type GoogleReview,
  type GoogleReviewsMeta,
} from "@/lib/reviews";

const REVIEWS_REVALIDATE_SECONDS = 60 * 60 * 24 * 3;
const PLACES_FIELD_MASK = "id,rating,userRatingCount,googleMapsUri,reviews";
const PLACES_TIMEOUT_MS = 5000;

export type GoogleReviewsPayload = {
  reviews: GoogleReview[];
  meta: GoogleReviewsMeta;
};

type PlacesReview = {
  rating?: number;
  relativePublishTimeDescription?: string;
  text?: { text?: string };
  originalText?: { text?: string };
  authorAttribution?: { displayName?: string };
};

type PlacesDetailsResponse = {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: PlacesReview[];
  error?: { message?: string };
};

function fallbackPayload(): GoogleReviewsPayload {
  return {
    reviews: fiveStarReviews,
    meta: { ...googleReviewsMeta },
  };
}

function mapPlaceReview(review: PlacesReview): GoogleReview | null {
  const quote = (review.text?.text ?? review.originalText?.text ?? "").trim();
  const name = review.authorAttribution?.displayName?.trim() ?? "";

  if (review.rating !== 5 || !quote || !name) return null;

  return {
    quote,
    name,
    rating: 5,
    relativeTime: review.relativePublishTimeDescription,
  };
}

/**
 * Successful Places responses stay in the fetch cache for the existing TTL.
 * A missing key, timeout, non-OK response, or missing rating/count throws so
 * the fallback is never stored as a successful read.
 */
async function fetchGoogleReviews(): Promise<GoogleReviewsPayload> {
  const apiKey = (
    process.env.GOOGLE_PLACES_API_KEY ??
    process.env.GOOGLE_API_KEY ??
    ""
  ).trim();
  const placeId = (
    process.env.GOOGLE_PLACE_ID ??
    googleReviewsMeta.placeId
  ).trim();

  if (!apiKey || !placeId) {
    throw new Error(`Google reviews unavailable: missing ${!apiKey ? "API key" : "Place ID"}.`);
  }

  const response = await fetch(
    `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
    {
      headers: {
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": PLACES_FIELD_MASK,
      },
      signal: AbortSignal.timeout(PLACES_TIMEOUT_MS),
      next: {
        revalidate: REVIEWS_REVALIDATE_SECONDS,
        tags: ["google-reviews"],
      },
    },
  );
  const data = (await response.json()) as PlacesDetailsResponse;

  if (!response.ok || data.error) {
    throw new Error(data.error?.message ?? `Google Places reviews request failed: ${response.status}`);
  }
  if (typeof data.rating !== "number" || typeof data.userRatingCount !== "number") {
    throw new Error("Google Places response missing rating or review count");
  }

  const reviews = (data.reviews ?? [])
    .map(mapPlaceReview)
    .filter((review): review is GoogleReview => review !== null)
    .filter(isFiveStarReview);

  return {
    reviews: reviews.length > 0 ? reviews : fiveStarReviews,
    meta: {
      rating: data.rating,
      reviewCount: data.userRatingCount,
      fiveStarCount: reviews.length > 0 ? reviews.length : fiveStarReviews.length,
      placeId,
      reviewsUrl: data.googleMapsUri ?? googleReviewsMeta.reviewsUrl,
    },
  };
}

export const getDisplayedGoogleReviews = cache(
  async (): Promise<GoogleReviewsPayload> => {
    try {
      return await fetchGoogleReviews();
    } catch (error) {
      console.error("Google Places reviews fetch error:", error);
      return fallbackWithoutCaching(fallbackPayload());
    }
  },
);
