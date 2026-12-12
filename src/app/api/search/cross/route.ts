import { NextRequest, NextResponse } from "next/server";
import { INDUSTRY_CATEGORIES, ESTONIAN_COUNTIES, getCategoryById, getSubcategoryById } from "@/data/industries";

const PLACES_API_KEY = process.env.GOOGLE_PLACES_API_KEY!;
const FIELD_MASK = [
  "places.id",
  "places.displayName",
  "places.formattedAddress",
  "places.shortFormattedAddress",
  "places.nationalPhoneNumber",
  "places.internationalPhoneNumber",
  "places.websiteUri",
  "places.rating",
  "places.userRatingCount",
  "places.types",
  "places.primaryType",
  "places.primaryTypeDisplayName",
  "places.businessStatus",
  "places.pureServiceAreaBusiness",
  "places.regularOpeningHours",
  "places.photos",
  "places.editorialSummary",
  "places.googleMapsUri",
  "places.location",
  "places.reviews",
].join(",");

interface PlaceResult {
  id: string;
  [key: string]: unknown;
}

async function searchPlaces(textQuery: string, includedType?: string): Promise<PlaceResult[]> {
  try {
    const body: Record<string, unknown> = { textQuery, languageCode: "et", pageSize: 20 };
    if (includedType) body.includedType = includedType;

    const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": PLACES_API_KEY,
        "X-Goog-FieldMask": FIELD_MASK,
      },
      body: JSON.stringify(body),
    });
    if (!res.ok) return [];
    const data = await res.json();
    return data.places || [];
  } catch {
    return [];
  }
}

function dedup(results: PromiseSettledResult<PlaceResult[]>[]): PlaceResult[] {
  const seen = new Set<string>();
  const merged: PlaceResult[] = [];
  for (const r of results) {
    if (r.status !== "fulfilled") continue;
    for (const place of r.value) {
      if (!seen.has(place.id)) {
        seen.add(place.id);
        merged.push(place);
      }
    }
  }
  return merged;
}

// GET /api/search/cross?mode=all-categories&city=Tallinn
// GET /api/search/cross?mode=all-locations&subcategory=car_repair
// GET /api/search/cross?mode=all-locations&category=automotive
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const mode = searchParams.get("mode");
  const city = searchParams.get("city") || "";
  const categoryId = searchParams.get("category") || "";
  const subcategoryId = searchParams.get("subcategory") || "";

  // Mode 1: All categories in one location — broad category search terms, no includedType
  if (mode === "all-categories" && city) {
    const queries = INDUSTRY_CATEGORIES.map((cat) => ({
      query: `${cat.searchTermEt} ${city}`,
    }));
    const results = await Promise.allSettled(
      queries.map((q) => searchPlaces(q.query))
    );
    return NextResponse.json({ places: dedup(results) });
  }

  // Mode 2: Category or subcategory across all counties
  if (mode === "all-locations") {
    if (subcategoryId) {
      const sub = getSubcategoryById(subcategoryId);
      if (!sub) {
        return NextResponse.json({ error: "Unknown subcategory" }, { status: 400 });
      }
      const queries = ESTONIAN_COUNTIES.map((c) => ({
        query: `${sub.searchTermEt} ${c.searchName}`,
        type: sub.id,
      }));
      const results = await Promise.allSettled(
        queries.map((q) => searchPlaces(q.query, q.type))
      );
      return NextResponse.json({ places: dedup(results) });
    }

    if (categoryId) {
      const category = getCategoryById(categoryId);
      if (!category) {
        return NextResponse.json({ error: "Unknown category" }, { status: 400 });
      }
      // Broad category search across all counties
      const queries = ESTONIAN_COUNTIES.map((c) => ({
        query: `${category.searchTermEt} ${c.searchName}`,
      }));
      const results = await Promise.allSettled(
        queries.map((q) => searchPlaces(q.query))
      );
      return NextResponse.json({ places: dedup(results) });
    }

    return NextResponse.json({ error: "subcategory or category required for all-locations" }, { status: 400 });
  }

  return NextResponse.json({ error: "mode must be all-categories or all-locations" }, { status: 400 });
}
