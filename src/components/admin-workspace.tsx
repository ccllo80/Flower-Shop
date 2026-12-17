"use client";

import { useCallback, useEffect, useRef, useState, type DragEvent, type FormEvent } from "react";
import { useLocale } from "@/components/locale-provider";

type Category = {
  id: string;
  name: string;
  slug: string;
  description: string;
  theme_key: string;
  sort_order: number;
  is_active: boolean;
};

type Rank = {
  id: string;
  category_id: string;
  name: string;
  slug: string;
  price_amount: number;
  currency_code: string | null;
  icon_path: string | null;
  short_description: string;
  description: string;
  perks: string[];
  sort_order: number;
  is_active: boolean;
};

const emptyCategory = { name: "", slug: "", description: "", theme_key: "crimson" };
const emptyRank = {
  name: "", slug: "", price_amount: "", currency_code: "", short_description: "",
  description: "", perks: "", icon_path: "",
};

async function readError(response: Response) {
  const body = await response.json().catch(() => ({}));
  return typeof body.error === "string" ? body.error : "Something went wrong.";
}

export function AdminWorkspace() {
  const { locale } = useLocale();
  const text = {
    savedCategory: locale === "ar" ? "تم حفظ التصنيف." : "Category saved.",
    deletedCategory: locale === "ar" ? "تم حذف التصنيف." : "Category deleted.",
    savedRank: locale === "ar" ? "تم حفظ الرتبة." : "Rank saved.",
    deletedRank: locale === "ar" ? "تم حذف الرتبة." : "Rank deleted.",
    eyebrow: locale === "ar" ? "مركز تحكم Flower" : "Flower control room",
    title: locale === "ar" ? "لوحة الإدارة" : "Admin dashboard",
    intro: locale === "ar" ? "إدارة التصنيفات والرتب والأوصاف والأسعار والأيقونات وترتيب العرض." : "Manage categories, ranks, descriptions, prices, icons, and manual display order.",
    loading: locale === "ar" ? "جارٍ تحميل المتجر..." : "Loading your store…",
    categories: locale === "ar" ? "التصنيفات" : "Categories",
    total: locale === "ar" ? "إجمالي" : "total",
    noCategories: locale === "ar" ? "لا توجد تصنيفات بعد. أنشئ أول تصنيف أدناه." : "No categories yet. Create the first one below.",
    editCategory: locale === "ar" ? "تعديل التصنيف" : "Edit category",
    addCategory: locale === "ar" ? "إضافة تصنيف" : "Add category",
    categoryName: locale === "ar" ? "اسم التصنيف" : "Category name",
    categorySlug: locale === "ar" ? "الرابط المختصر (مثال: crimson)" : "URL slug (e.g. crimson)",
    description: locale === "ar" ? "الوصف" : "Description",
    themeKey: locale === "ar" ? "مفتاح اللون" : "Theme key",
    saving: locale === "ar" ? "جارٍ الحفظ..." : "Saving…",
    saveCategory: locale === "ar" ? "حفظ التصنيف" : "Save category",
    cancel: locale === "ar" ? "إلغاء" : "Cancel",
    ranks: locale === "ar" ? "الرتب" : "Ranks",
    selectCategory: locale === "ar" ? "اختر تصنيفاً" : "Select a category",
    noRanks: locale === "ar" ? "لا توجد رتب في هذا التصنيف بعد." : "No ranks in this category yet.",
    selectFirst: locale === "ar" ? "أنشئ تصنيفاً أو اختر تصنيفاً أولاً." : "Create or select a category first.",
    editRank: locale === "ar" ? "تعديل الرتبة" : "Edit rank",
    addRank: locale === "ar" ? "إضافة رتبة" : "Add rank",
    rankName: locale === "ar" ? "اسم الرتبة" : "Rank name",
    rankSlug: locale === "ar" ? "الرابط المختصر" : "URL slug",
    price: locale === "ar" ? "السعر" : "Price amount",
    currency: locale === "ar" ? "رمز العملة (اختياري)" : "Currency code (optional)",
    shortDescription: locale === "ar" ? "وصف مختصر" : "Short description",
    fullDescription: locale === "ar" ? "الوصف الكامل" : "Full description",
    perks: locale === "ar" ? "المميزات والصلاحيات (ميزة في كل سطر)" : "Perks / permissions (one per line)",
    icon: locale === "ar" ? "أيقونة الرتبة (PNG أو JPG أو WebP · حد 5 MB)" : "Rank icon (PNG, JPG, WebP · max 5 MB)",
    currentIcon: locale === "ar" ? "الأيقونة الحالية" : "Current icon",
    saveRank: locale === "ar" ? "حفظ الرتبة" : "Save rank",
    edit: locale === "ar" ? "تعديل" : "Edit",
    delete: locale === "ar" ? "حذف" : "Delete",
  };

  const [categories, setCategories] = useState<Category[]>([]);
  const [ranks, setRanks] = useState<Rank[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState("");
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);
  const [editingRankId, setEditingRankId] = useState<string | null>(null);
  const [categoryForm, setCategoryForm] = useState(emptyCategory);
  const [rankForm, setRankForm] = useState(emptyRank);
  const [iconFile, setIconFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const categoryDragIndex = useRef<number | null>(null);
  const rankDragIndex = useRef<number | null>(null);

  const loadCategories = useCallback(async () => {
    const response = await fetch("/api/admin/categories", { cache: "no-store" });
    if (!response.ok) throw new Error(await readError(response));
    const result = await response.json() as { categories: Category[] };
    setCategories(result.categories);
    if (result.categories.length === 0) setRanks([]);
    setSelectedCategoryId((current) =>
      current && result.categories.some((category) => category.id === current)
        ? current
        : result.categories[0]?.id ?? ""
    );
  }, []);

  const loadRanks = useCallback(async (categoryId: string) => {
    if (!categoryId) {
      setRanks([]);
      return;
    }
    const response = await fetch(`/api/admin/ranks?category_id=${encodeURIComponent(categoryId)}`, { cache: "no-store" });
    if (!response.ok) throw new Error(await readError(response));
    const result = await response.json() as { ranks: Rank[] };
    setRanks(result.ranks);
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/categories", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error(await readError(response));
        return response.json() as Promise<{ categories: Category[] }>;
      })
      .then((result) => {
        if (!active) return;
        setCategories(result.categories);
        if (result.categories.length === 0) setRanks([]);
        setSelectedCategoryId(result.categories[0]?.id ?? "");
      })
      .catch((cause: unknown) => {
        if (active) setError(cause instanceof Error ? cause.message : "Unable to load categories.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    let active = true;
    if (!selectedCategoryId) return () => { active = false; };
    fetch(`/api/admin/ranks?category_id=${encodeURIComponent(selectedCategoryId)}`, { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error(await readError(response));
        return response.json() as Promise<{ ranks: Rank[] }>;
      })
      .then((result) => { if (active) setRanks(result.ranks); })
      .catch((cause: unknown) => { if (active) setError(cause instanceof Error ? cause.message : "Unable to load ranks."); });
    return () => { active = false; };
  }, [selectedCategoryId]);

  async function saveCategory(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const endpoint = editingCategoryId ? `/api/admin/categories/${editingCategoryId}` : "/api/admin/categories";
      const response = await fetch(endpoint, {
        method: editingCategoryId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(categoryForm),
      });
      if (!response.ok) throw new Error(await readError(response));
      const result = await response.json() as { category: Category };
      await loadCategories();
      setSelectedCategoryId(result.category.id);
      setEditingCategoryId(null);
      setCategoryForm(emptyCategory);
      setNotice(text.savedCategory);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to save category.");
    } finally {
      setSaving(false);
    }
  }

  function startCategoryEdit(category: Category) {
    setEditingCategoryId(category.id);
    setCategoryForm({
      name: category.name,
      slug: category.slug,
      description: category.description,
      theme_key: category.theme_key,
    });
    setSelectedCategoryId(category.id);
  }

  async function deleteCategory(category: Category) {
    if (!window.confirm(locale === "ar" ? `حذف «${category.name}» وجميع الرتب الموجودة داخله؟` : `Delete “${category.name}” and all ranks inside it?`)) return;
    setError("");
    try {
      const response = await fetch(`/api/admin/categories/${category.id}`, { method: "DELETE" });
      if (!response.ok) throw new Error(await readError(response));
      if (editingCategoryId === category.id) {
        setEditingCategoryId(null);
        setCategoryForm(emptyCategory);
      }
      await loadCategories();
      setNotice(text.deletedCategory);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to delete category.");
    }
  }

  async function saveRank(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedCategoryId) return;
    setSaving(true);
    setError("");
    setNotice("");
    try {
      let iconPath = rankForm.icon_path || null;
      if (iconFile) {
        const formData = new FormData();
        formData.set("file", iconFile);
        const upload = await fetch("/api/admin/ranks/upload", { method: "POST", body: formData });
        if (!upload.ok) throw new Error(await readError(upload));
        const uploaded = await upload.json() as { path: string };
        iconPath = uploaded.path;
      }

      const payload = {
        category_id: selectedCategoryId,
        name: rankForm.name,
        slug: rankForm.slug,
        price_amount: Number(rankForm.price_amount),
        currency_code: rankForm.currency_code.trim().toUpperCase() || null,
        short_description: rankForm.short_description,
        description: rankForm.description,
        perks: rankForm.perks.split("\n").map((item) => item.trim()).filter(Boolean),
        icon_path: iconPath,
      };
      const endpoint = editingRankId ? `/api/admin/ranks/${editingRankId}` : "/api/admin/ranks";
      const response = await fetch(endpoint, {
        method: editingRankId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error(await readError(response));
      await loadRanks(selectedCategoryId);
      setEditingRankId(null);
      setRankForm(emptyRank);
      setIconFile(null);
      setNotice(text.savedRank);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to save rank.");
    } finally {
      setSaving(false);
    }
  }

  function startRankEdit(rank: Rank) {
    setEditingRankId(rank.id);
    setRankForm({
      name: rank.name,
      slug: rank.slug,
      price_amount: String(rank.price_amount),
      currency_code: rank.currency_code ?? "",
      short_description: rank.short_description,
      description: rank.description,
      perks: rank.perks.join("\n"),
      icon_path: rank.icon_path ?? "",
    });
    setIconFile(null);
  }

  async function deleteRank(rank: Rank) {
    if (!window.confirm(locale === "ar" ? `حذف «${rank.name}»؟` : `Delete “${rank.name}”?`)) return;
    setError("");
    try {
      const response = await fetch(`/api/admin/ranks/${rank.id}`, { method: "DELETE" });
      if (!response.ok) throw new Error(await readError(response));
      await loadRanks(selectedCategoryId);
      if (editingRankId === rank.id) {
        setEditingRankId(null);
        setRankForm(emptyRank);
      }
      setNotice(text.deletedRank);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to delete rank.");
    }
  }

  async function saveCategoryOrder(next: Category[]) {
    setCategories(next);
    const response = await fetch("/api/admin/categories/reorder", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ids: next.map((item) => item.id) }),
    });
    if (!response.ok) {
      setError(await readError(response));
      await loadCategories();
    }
  }

  async function saveRankOrder(next: Rank[]) {
    setRanks(next);
    const response = await fetch("/api/admin/ranks/reorder", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ category_id: selectedCategoryId, ids: next.map((item) => item.id) }),
    });
    if (!response.ok) {
      setError(await readError(response));
      await loadRanks(selectedCategoryId);
    }
  }

  function moveItem<T>(items: T[], from: number, to: number) {
    if (to < 0 || to >= items.length || from === to) return items;
    const next = [...items];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    return next;
  }

  function handleCategoryDrop(event: DragEvent<HTMLDivElement>, targetIndex: number) {
    event.preventDefault();
    if (categoryDragIndex.current === null) return;
    const next = moveItem(categories, categoryDragIndex.current, targetIndex);
    categoryDragIndex.current = null;
    void saveCategoryOrder(next);
  }

  function handleRankDrop(event: DragEvent<HTMLDivElement>, targetIndex: number) {
    event.preventDefault();
    if (rankDragIndex.current === null) return;
    const next = moveItem(ranks, rankDragIndex.current, targetIndex);
    rankDragIndex.current = null;
    void saveRankOrder(next);
  }

  return (
    <div className="mx-auto max-w-6xl">
      <p className="eyebrow">{text.eyebrow}</p>
      <h1 className="mt-5 font-serif text-5xl text-[#f0e7e7] md:text-7xl">{text.title}</h1>
      <p className="mt-6 max-w-2xl text-sm leading-8 text-[#a99a9d]">
        {text.intro}
      </p>

      {error && <p role="alert" className="mt-8 border border-[#9b2948]/40 bg-[#6f122d]/15 px-5 py-3 text-sm text-[#e3a7b5]">{error}</p>}
      {notice && <p role="status" className="mt-8 border border-[#c9ad82]/20 bg-[#c9ad82]/[0.05] px-5 py-3 text-sm text-[#c9ad82]">{notice}</p>}
      {loading ? <p className="mt-12 text-sm text-[#9b8b8f]">{text.loading}</p> : (
        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <section>
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-serif text-2xl text-[#eadfdf]">{text.categories}</h2>
              <span className="text-xs text-[#817377]">{categories.length} {text.total}</span>
            </div>

            <div className="space-y-2">
              {categories.map((category, index) => (
                <div
                  key={category.id}
                  draggable
                  onDragStart={() => { categoryDragIndex.current = index; }}
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={(event) => handleCategoryDrop(event, index)}
                  onClick={() => setSelectedCategoryId(category.id)}
                  className={`flex cursor-grab items-center gap-3 border px-4 py-3 transition-colors ${selectedCategoryId === category.id ? "border-[#c9ad82]/45 bg-[#c9ad82]/[0.07]" : "border-white/[0.07] bg-[#110d0f]/70 hover:border-white/15"}`}
                >
                  <span className="text-xs text-[#7f6c72]" aria-hidden="true">⠿</span>
                  <div className="flex flex-col gap-1">
                    <button type="button" aria-label={locale === "ar" ? "نقل التصنيف إلى الأعلى" : "Move category up"} disabled={index === 0} className="text-[0.62rem] text-[#9b8b8f] hover:text-[#c9ad82] disabled:opacity-25" onClick={(event) => { event.stopPropagation(); void saveCategoryOrder(moveItem(categories, index, index - 1)); }}>↑</button>
                    <button type="button" aria-label={locale === "ar" ? "نقل التصنيف إلى الأسفل" : "Move category down"} disabled={index === categories.length - 1} className="text-[0.62rem] text-[#9b8b8f] hover:text-[#c9ad82] disabled:opacity-25" onClick={(event) => { event.stopPropagation(); void saveCategoryOrder(moveItem(categories, index, index + 1)); }}>↓</button>
                  </div>
                  <button type="button" className="min-w-0 flex-1 text-left" onClick={(event) => { event.stopPropagation(); setSelectedCategoryId(category.id); }}>
                    <span className="block truncate text-sm text-[#e7dadd]">{category.name}</span>
                    <span className="mt-1 block truncate text-[0.68rem] text-[#85777b]">{category.slug}</span>
                  </button>
                  <button type="button" className="text-xs text-[#c9ad82] hover:text-white" onClick={(event) => { event.stopPropagation(); startCategoryEdit(category); }}>{text.edit}</button>
                  <button type="button" className="text-xs text-[#b97888] hover:text-white" onClick={(event) => { event.stopPropagation(); void deleteCategory(category); }}>{text.delete}</button>
                </div>
              ))}
              {categories.length === 0 && <p className="border border-dashed border-white/10 px-5 py-8 text-sm text-[#85777b]">{text.noCategories}</p>}
            </div>

            <form onSubmit={saveCategory} className="mt-7 space-y-4 border border-[#c9ad82]/15 bg-[#110d0f]/70 p-5">
              <h3 className="font-serif text-xl text-[#eadfdf]">{editingCategoryId ? text.editCategory : text.addCategory}</h3>
              <Field label={text.categoryName} value={categoryForm.name} onChange={(value) => setCategoryForm((form) => ({ ...form, name: value }))} required />
              <Field label={text.categorySlug} value={categoryForm.slug} onChange={(value) => setCategoryForm((form) => ({ ...form, slug: value.toLowerCase().replace(/\s+/g, "-") }))} required />
              <Field label={text.description} value={categoryForm.description} onChange={(value) => setCategoryForm((form) => ({ ...form, description: value }))} multiline />
              <Field label={text.themeKey} value={categoryForm.theme_key} onChange={(value) => setCategoryForm((form) => ({ ...form, theme_key: value }))} />
              <div className="flex gap-3">
                <button disabled={saving} className="gold-outline px-5 py-3 text-xs tracking-widest uppercase disabled:opacity-50">{saving ? text.saving : text.saveCategory}</button>
                {editingCategoryId && <button type="button" className="px-4 py-3 text-xs text-[#9b8b8f]" onClick={() => { setEditingCategoryId(null); setCategoryForm(emptyCategory); }}>{text.cancel}</button>}
              </div>
            </form>
          </section>

          <section>
            <div className="mb-5 flex items-center justify-between gap-4">
              <h2 className="font-serif text-2xl text-[#eadfdf]">{text.ranks}</h2>
              <span className="truncate text-xs text-[#817377]">{categories.find((item) => item.id === selectedCategoryId)?.name ?? text.selectCategory}</span>
            </div>

            <div className="space-y-2">
              {ranks.map((rank, index) => (
                <div
                  key={rank.id}
                  draggable
                  onDragStart={() => { rankDragIndex.current = index; }}
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={(event) => handleRankDrop(event, index)}
                  className="flex items-center gap-3 border border-white/[0.07] bg-[#110d0f]/70 px-4 py-3"
                >
                  <span className="text-xs text-[#7f6c72]" aria-hidden="true">⠿</span>
                  <div className="flex flex-col gap-1">
                    <button type="button" aria-label={locale === "ar" ? "نقل الرتبة إلى الأعلى" : "Move rank up"} disabled={index === 0} className="text-[0.62rem] text-[#9b8b8f] hover:text-[#c9ad82] disabled:opacity-25" onClick={() => void saveRankOrder(moveItem(ranks, index, index - 1))}>↑</button>
                    <button type="button" aria-label={locale === "ar" ? "نقل الرتبة إلى الأسفل" : "Move rank down"} disabled={index === ranks.length - 1} className="text-[0.62rem] text-[#9b8b8f] hover:text-[#c9ad82] disabled:opacity-25" onClick={() => void saveRankOrder(moveItem(ranks, index, index + 1))}>↓</button>
                  </div>
                  {rank.icon_path ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={`/api/rank-icons?path=${encodeURIComponent(rank.icon_path)}`} alt="" className="h-9 w-9 rounded object-contain" />
                  ) : <span className="h-9 w-9 border border-white/10" />}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm text-[#e7dadd]">{rank.name}</p>
                    <p className="mt-1 text-[0.68rem] text-[#85777b]" dir="ltr">{new Intl.NumberFormat(locale === "ar" ? "ar-IQ" : "en-US").format(rank.price_amount)} {rank.currency_code ?? ""}</p>
                  </div>
                  <button type="button" className="text-xs text-[#c9ad82] hover:text-white" onClick={() => startRankEdit(rank)}>{text.edit}</button>
                  <button type="button" className="text-xs text-[#b97888] hover:text-white" onClick={() => void deleteRank(rank)}>{text.delete}</button>
                </div>
              ))}
              {selectedCategoryId && ranks.length === 0 && <p className="border border-dashed border-white/10 px-5 py-8 text-sm text-[#85777b]">{text.noRanks}</p>}
              {!selectedCategoryId && <p className="border border-dashed border-white/10 px-5 py-8 text-sm text-[#85777b]">{text.selectFirst}</p>}
            </div>

            <form onSubmit={saveRank} className="mt-7 space-y-4 border border-[#c9ad82]/15 bg-[#110d0f]/70 p-5">
              <h3 className="font-serif text-xl text-[#eadfdf]">{editingRankId ? text.editRank : text.addRank}</h3>
              <Field label={text.rankName} value={rankForm.name} onChange={(value) => setRankForm((form) => ({ ...form, name: value }))} required />
              <Field label={text.rankSlug} value={rankForm.slug} onChange={(value) => setRankForm((form) => ({ ...form, slug: value.toLowerCase().replace(/\s+/g, "-") }))} required />
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label={text.price} type="number" value={rankForm.price_amount} onChange={(value) => setRankForm((form) => ({ ...form, price_amount: value }))} required />
                <Field label={text.currency} value={rankForm.currency_code} onChange={(value) => setRankForm((form) => ({ ...form, currency_code: value.toUpperCase().slice(0, 3) }))} />
              </div>
              <Field label={text.shortDescription} value={rankForm.short_description} onChange={(value) => setRankForm((form) => ({ ...form, short_description: value }))} />
              <Field label={text.fullDescription} value={rankForm.description} onChange={(value) => setRankForm((form) => ({ ...form, description: value }))} multiline />
              <Field label={text.perks} value={rankForm.perks} onChange={(value) => setRankForm((form) => ({ ...form, perks: value }))} multiline />
              <label className="block text-xs tracking-wide text-[#b8a7ac]">
                {text.icon}
                <input type="file" accept="image/png,image/jpeg,image/webp" onChange={(event) => setIconFile(event.target.files?.[0] ?? null)} className="mt-2 block w-full text-xs text-[#9b8b8f] file:mr-3 file:border file:border-[#c9ad82]/30 file:bg-transparent file:px-3 file:py-2 file:text-[#c9ad82]" />
              </label>
              {rankForm.icon_path && <p className="text-[0.68rem] text-[#817377]">{text.currentIcon}: {rankForm.icon_path}</p>}
              <div className="flex gap-3">
                <button disabled={saving || !selectedCategoryId} className="gold-outline px-5 py-3 text-xs tracking-widest uppercase disabled:opacity-50">{saving ? text.saving : text.saveRank}</button>
                {editingRankId && <button type="button" className="px-4 py-3 text-xs text-[#9b8b8f]" onClick={() => { setEditingRankId(null); setRankForm(emptyRank); setIconFile(null); }}>{text.cancel}</button>}
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  required = false,
  multiline = false,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  multiline?: boolean;
  type?: string;
}) {
  const className = "mt-2 w-full border border-white/10 bg-[#090708] px-3 py-3 text-sm text-[#e7dadd] outline-none transition-colors placeholder:text-[#675b5e] focus:border-[#c9ad82]/50";
  return (
    <label className="block text-xs tracking-wide text-[#b8a7ac]">
      {label}
      {multiline ? (
        <textarea required={required} value={value} onChange={(event) => onChange(event.target.value)} rows={3} className={className + " resize-y"} />
      ) : (
        <input required={required} type={type} min={type === "number" ? "0" : undefined} step={type === "number" ? "0.01" : undefined} value={value} onChange={(event) => onChange(event.target.value)} className={className} />
      )}
    </label>
  );
}
