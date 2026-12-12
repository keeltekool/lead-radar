"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { INDUSTRY_CATEGORIES, ESTONIAN_COUNTIES, ESTONIAN_CITIES, getCategoryById, getLocationById } from "@/data/industries";

export interface SearchParams {
  query: string;
  location: string;
  crossMode?: "all-categories" | "all-locations" | null;
  categoryId?: string;
  subcategoryId?: string;
  cityName?: string;
}

interface SearchFiltersProps {
  onSearch: (filters: SearchParams) => void;
  isLoading: boolean;
  initialCategory?: string;
  initialSubcategory?: string;
  initialCity?: string;
  initialFreeText?: string;
  onFilterChange?: (category: string, subcategory: string, city: string, freeText: string) => void;
}

const selectClasses =
  "flex h-10 w-full rounded-lg border border-teal-200 bg-white px-3 py-2.5 text-sm text-slate-800 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/30 disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-slate-100";

const inputClasses =
  "flex h-10 w-full rounded-lg border border-teal-200 bg-white px-3 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/30 disabled:cursor-not-allowed disabled:opacity-50";

const labelClasses = "block text-xs font-semibold text-slate-600 uppercase tracking-wide mb-1.5";

export default function SearchFilters({ onSearch, isLoading, initialCategory = "", initialSubcategory = "", initialCity = "", initialFreeText = "", onFilterChange }: SearchFiltersProps) {
  const t = useTranslations("filters");
  const locale = useLocale();

  const [category, setCategory] = useState(initialCategory);
  const [subcategory, setSubcategory] = useState(initialSubcategory);
  const [city, setCity] = useState(initialCity);
  const [freeText, setFreeText] = useState(initialFreeText);

  const selectedCategory = getCategoryById(category);
  const subcategories = selectedCategory?.subcategories ?? [];

  const updateCategory = (v: string) => {
    setCategory(v);
    setSubcategory("");
    onFilterChange?.(v, "", city, freeText);
  };
  const updateSubcategory = (v: string) => {
    setSubcategory(v);
    onFilterChange?.(category, v, city, freeText);
  };
  const updateCity = (v: string) => {
    setCity(v);
    onFilterChange?.(category, subcategory, v, freeText);
  };
  const updateFreeText = (v: string) => {
    setFreeText(v);
    onFilterChange?.(category, subcategory, city, v);
  };

  const handleSearch = () => {
    const selectedLocation = getLocationById(city);
    const sub = subcategories.find(s => s.id === subcategory);

    // Cross-search: no category + location → all categories in that location
    if (!category && city && !freeText.trim()) {
      onSearch({
        query: "",
        location: selectedLocation?.searchName || "",
        crossMode: "all-categories",
        cityName: selectedLocation?.name || "",
      });
      return;
    }

    // Cross-search: category/subcategory + no location → across all locations
    if ((category || subcategory) && !city && !freeText.trim()) {
      onSearch({
        query: "",
        location: "",
        crossMode: "all-locations",
        categoryId: category,
        subcategoryId: sub?.id,
      });
      return;
    }

    // Normal search — use category-level search term as the broad query
    let query = "";
    if (freeText.trim()) {
      query = freeText.trim();
    } else if (selectedCategory) {
      query = locale === "et" ? selectedCategory.searchTermEt : selectedCategory.searchTermEn;
    }

    const location = selectedLocation?.searchName || "";

    if (!query && !location) return;

    onSearch({
      query,
      location,
      crossMode: null,
      categoryId: category,
      subcategoryId: sub?.id,  // passed as includedType filter (optional)
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-card">
      <div className="p-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {/* Category */}
          <div>
            <label className={labelClasses}>{t("category")}</label>
            <select
              value={category}
              onChange={(e) => updateCategory(e.target.value)}
              className={selectClasses}
            >
              <option value="">{t("categoryAll")}</option>
              {INDUSTRY_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {locale === "et" ? cat.labelEt : cat.labelEn}
                </option>
              ))}
            </select>
          </div>

          {/* Subcategory */}
          <div>
            <label className={labelClasses}>{t("subcategory")}</label>
            <select
              value={subcategory}
              onChange={(e) => updateSubcategory(e.target.value)}
              disabled={!category}
              className={selectClasses}
            >
              <option value="">{category ? t("subcategoryAll") : t("subcategorySelect")}</option>
              {subcategories.map((sub) => (
                <option key={sub.id} value={sub.id}>
                  {locale === "et" ? sub.labelEt : sub.labelEn}
                </option>
              ))}
            </select>
          </div>

          {/* Location */}
          <div>
            <label className={labelClasses}>{t("location")}</label>
            <select
              value={city}
              onChange={(e) => updateCity(e.target.value)}
              className={selectClasses}
            >
              <option value="">{t("locationAll")}</option>
              <optgroup label={t("counties")}>
                {ESTONIAN_COUNTIES.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </optgroup>
              <optgroup label={t("cities")}>
                {ESTONIAN_CITIES.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </optgroup>
            </select>
          </div>

          {/* Free search */}
          <div className="xl:col-span-2">
            <label className={labelClasses}>{t("freeSearch")}</label>
            <input
              type="text"
              value={freeText}
              onChange={(e) => updateFreeText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={t("freeSearchPlaceholder")}
              className={inputClasses}
            />
          </div>

          {/* Search button */}
          <div className="flex items-end">
            <button
              onClick={handleSearch}
              disabled={isLoading}
              className="h-10 w-full rounded-lg bg-teal-950 px-6 text-sm font-semibold text-white transition-colors hover:bg-teal-900 active:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? t("searching") : t("search")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
