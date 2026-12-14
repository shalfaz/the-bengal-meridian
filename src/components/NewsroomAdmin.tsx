"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Plus,
  Search,
  Star,
  Zap,
  Trash2,
  ExternalLink,
  CheckCircle2,
  X,
  Edit3,
  FileText,
  Languages,
  LogOut,
} from "lucide-react";
import type { Article, CategorySlug, HomepagePlacement } from "@/types/news";
import { CATEGORIES, CATEGORY_MAP } from "@/data/categories";
import { AUTHORS } from "@/data/demoNews";
import { formatRelativeTime } from "@/lib/format";
import {
  getHomepagePlacement,
  getHomepagePlacementLabel,
  HOMEPAGE_PLACEMENTS,
} from "@/lib/homepagePlacement";

interface NewsroomAdminProps {
  initialArticles: Article[];
}

const EMPTY_FORM = {
  id: "",
  title: "",
  titleBn: "",
  summaryBn: "",
  contentBn: "",
  homepagePlacement: "category" as HomepagePlacement,
  subtitle: "",
  excerpt: "",
  content: "",
  pullQuote: "",
  keyTakeaways: "",
  category: "national" as CategorySlug,
  authorKey: "tanvir",
  tags: "Bangladesh, Breaking",
  imageUrl:
    "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1400&q=85",
  imageCaption: "",
  isBreaking: false,
  isFeatured: false,
  isSpotlight: false,
  status: "published" as "published" | "draft",
};

export function NewsroomAdmin({ initialArticles }: NewsroomAdminProps) {
  const router = useRouter();
  const [articles, setArticles] = useState<Article[]>(initialArticles);
  const [filterText, setFilterText] = useState("");
  const [filterCategory, setFilterCategory] = useState<CategorySlug | "all">("all");
  const [filterPlacement, setFilterPlacement] = useState<HomepagePlacement | "all">("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [translating, setTranslating] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const filtered = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    return articles.filter((a) => {
      if (filterCategory !== "all" && a.category !== filterCategory) return false;
      if (
        filterPlacement !== "all" &&
        getHomepagePlacement(a, articles) !== filterPlacement
      ) {
        return false;
      }
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.titleBn.toLowerCase().includes(q) ||
        a.author.name.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
      );
    });
  }, [articles, filterText, filterCategory, filterPlacement]);

  const stats = useMemo(
    () => ({
      total: articles.length,
      published: articles.filter((a) => a.status === "published").length,
      breaking: articles.filter((a) => a.isBreaking).length,
      featured: articles.filter((a) => a.isFeatured).length,
    }),
    [articles]
  );

  const openCreateModal = () => {
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEditModal = (article: Article) => {
    setForm({
      id: article.id,
      title: article.title,
      titleBn: article.titleBn,
      summaryBn: article.excerptBn,
      contentBn: article.contentBn.join("\n\n"),
      homepagePlacement: getHomepagePlacement(article, articles),
      subtitle: article.subtitle,
      excerpt: article.excerpt,
      content: article.content.join("\n\n"),
      pullQuote: article.pullQuote ?? "",
      keyTakeaways: article.keyTakeaways.join("\n"),
      category: article.category,
      authorKey: "tanvir",
      tags: article.tags.join(", "),
      imageUrl: article.imageUrl,
      imageCaption: article.imageCaption,
      isBreaking: article.isBreaking,
      isFeatured: article.isFeatured,
      isSpotlight: article.isSpotlight,
      status: article.status,
    });
    setModalOpen(true);
  };

  const handleTranslate = async () => {
    setTranslating(true);
    try {
      const res = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: form.title,
          summary: form.excerpt,
          content: form.content,
        }),
      });
      if (handleUnauthorized(res)) return;
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || "Bangla translation failed.");
        return;
      }

      setForm((current) => ({
        ...current,
        titleBn: data.titleBn,
        summaryBn: data.summaryBn,
        contentBn: data.contentBn.join("\n\n"),
      }));
      showToast("Bangla translation is ready for editorial review.");
    } catch {
      showToast("Unable to reach the translation service. Please try again.");
    } finally {
      setTranslating(false);
    }
  };

  const handleUnauthorized = (response: Response) => {
    if (response.status !== 401) return false;
    window.location.assign("/admin/login");
    return true;
  };

  const updatePlacement = async (
    article: Article,
    homepagePlacement: HomepagePlacement
  ) => {
    const res = await fetch(`/api/articles/${article.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        homepagePlacement,
        ...(homepagePlacement !== "video" && article.category === "video"
          ? { category: "national" }
          : {}),
      }),
    });
    if (handleUnauthorized(res)) return;
    const data = await res.json();
    if (!res.ok || !data.article) {
      showToast(data.error || "Unable to update homepage placement.");
      return;
    }

    setArticles((previous) =>
      previous.map((item) => {
        if (item.id === data.article.id) return data.article;
        if (homepagePlacement === "lead") {
          return {
            ...item,
            isFeatured: false,
            homepagePlacement: undefined,
          };
        }
        return item;
      })
    );
    showToast("Homepage placement updated.");
    router.refresh();
  };

  const handlePlacementChange = (homepagePlacement: HomepagePlacement) => {
    setForm((current) => {
      const next = { ...current, homepagePlacement };
      if (homepagePlacement !== "video" && current.category === "video") {
        next.category = "national";
      }
      if (homepagePlacement === "lead") {
        next.isFeatured = true;
        next.isSpotlight = false;
      } else if (homepagePlacement === "latest") {
        next.isBreaking = true;
        next.isFeatured = false;
        next.isSpotlight = false;
      } else if (homepagePlacement === "spotlight") {
        next.isSpotlight = true;
        next.isFeatured = false;
      } else if (homepagePlacement === "video") {
        next.category = "video";
        next.isFeatured = false;
        next.isSpotlight = false;
      } else {
        next.isFeatured = false;
        next.isSpotlight = false;
      }
      return next;
    });
  };

  const handleLogout = async () => {
    try {
      const response = await fetch("/api/auth/logout", { method: "POST" });
      if (!response.ok) {
        showToast("Unable to complete logout. Please try again.");
        return;
      }
      window.location.assign("/admin/login");
    } catch {
      showToast("Unable to reach the logout service. Please try again.");
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (form.id) {
        const res = await fetch(`/api/articles/${form.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: form.title,
            titleBn: form.titleBn || form.title,
            homepagePlacement: form.homepagePlacement,
            subtitle: form.subtitle,
            excerpt: form.excerpt,
            excerptBn: form.summaryBn || form.excerpt,
            content: form.content
              .split(/\n\n+/)
              .map((p) => p.trim())
              .filter(Boolean),
            contentBn: form.contentBn
              .split(/\n\n+/)
              .map((p) => p.trim())
              .filter(Boolean),
            pullQuote: form.pullQuote || undefined,
            keyTakeaways: form.keyTakeaways
              .split("\n")
              .map((s) => s.trim())
              .filter(Boolean),
            category: form.category,
            tags: form.tags
              .split(",")
              .map((t) => t.trim())
              .filter(Boolean),
            imageUrl: form.imageUrl,
            imageCaption: form.imageCaption || form.title,
            isBreaking: form.isBreaking,
            isFeatured: form.isFeatured,
            isSpotlight: form.isSpotlight,
            status: form.status,
          }),
        });
        if (handleUnauthorized(res)) return;
        const data = await res.json();
        if (res.ok && data.article) {
          setArticles((prev) =>
            prev.map((a) => {
              if (a.id === data.article.id) return data.article;
              if (form.isFeatured) {
                return {
                  ...a,
                  isFeatured: false,
                  homepagePlacement: undefined,
                };
              }
              return a;
            })
          );
          showToast("Article updated and live cache revalidated.");
          setModalOpen(false);
          router.refresh();
        }
      } else {
        const res = await fetch("/api/articles", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...form,
            excerptBn: form.summaryBn,
            contentBn: form.contentBn
              .split(/\n\n+/)
              .map((p) => p.trim())
              .filter(Boolean),
          }),
        });
        if (handleUnauthorized(res)) return;
        const data = await res.json();
        if (res.ok && data.article) {
          setArticles((prev) => {
            const cleaned = form.isFeatured
              ? prev.map((a) => ({ ...a, isFeatured: false }))
              : prev;
            return [data.article, ...cleaned];
          });
          showToast("New article published to The Bengal Meridian.");
          setModalOpen(false);
          router.refresh();
        }
      }
    } finally {
      setSaving(false);
    }
  };

  const toggleFlag = async (
    article: Article,
    field: "isBreaking" | "isFeatured" | "status"
  ) => {
    const nextValue =
      field === "status"
        ? article.status === "published"
          ? "draft"
          : "published"
        : !article[field];

    const res = await fetch(`/api/articles/${article.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        [field]: nextValue,
        ...(field === "isFeatured" && nextValue
          ? { homepagePlacement: "lead" }
          : field === "isBreaking" && nextValue
            ? { homepagePlacement: "latest" }
            : field === "isFeatured" || field === "isBreaking"
              ? { homepagePlacement: "category" }
              : {}),
      }),
    });
    if (handleUnauthorized(res)) return;
    const data = await res.json();
    if (res.ok && data.article) {
      setArticles((prev) =>
        prev.map((a) => {
          if (a.id === data.article.id) return data.article;
          if (field === "isFeatured" && nextValue === true) {
            return {
              ...a,
              isFeatured: false,
              homepagePlacement: undefined,
            };
          }
          return a;
        })
      );
      showToast(`Updated "${article.title.slice(0, 42)}..."`);
      router.refresh();
    }
  };

  const handleDelete = async (article: Article) => {
    const res = await fetch(`/api/articles/${article.id}`, { method: "DELETE" });
    if (handleUnauthorized(res)) return;
    if (res.ok) {
      setArticles((prev) => prev.filter((a) => a.id !== article.id));
      showToast("Article removed from newsroom.");
      router.refresh();
    }
  };

  return (
    <div className="bg-[#F8F9FA] min-h-[75vh] py-10">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E5E7EB]">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C59B27]">
              THE BENGAL MERIDIAN • EDITORIAL DESK
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#0B192C] mt-1">
              Newsroom CMS Dashboard
            </h1>
            <p className="text-sm text-[#6B7280] mt-1">
              Publish dispatches, promote lead stories, and manage live breaking alerts in real time.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={openCreateModal}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#0B192C] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#152A47] transition-colors"
            >
              <Plus className="w-4 h-4 text-[#C59B27]" />
              New Dispatch
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-[#0B192C] text-[#0B192C] text-xs font-bold uppercase tracking-wider hover:bg-[#0B192C] hover:text-white transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>

        {/* Toast Notification */}
        {toast && (
          <div className="mt-4 px-4 py-3 bg-[#0B192C] text-white text-xs font-medium flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#C59B27]" />
            {toast}
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          <div className="bg-white border border-[#E5E7EB] p-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">
              Total Stories
            </p>
            <p className="font-editorial text-3xl font-bold text-[#0B192C] mt-1">
              {stats.total}
            </p>
          </div>
          <div className="bg-white border border-[#E5E7EB] p-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">
              Live Published
            </p>
            <p className="font-editorial text-3xl font-bold text-emerald-700 mt-1">
              {stats.published}
            </p>
          </div>
          <div className="bg-white border border-[#E5E7EB] p-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">
              Breaking Ticker
            </p>
            <p className="font-editorial text-3xl font-bold text-[#DC2626] mt-1">
              {stats.breaking}
            </p>
          </div>
          <div className="bg-white border border-[#E5E7EB] p-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">
              Front-Page Lead
            </p>
            <p className="font-editorial text-3xl font-bold text-[#C59B27] mt-1">
              {stats.featured}
            </p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mt-6 bg-white border border-[#E5E7EB] p-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#6B7280] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder="Filter by headline, reporter, or section..."
              className="w-full pl-9 pr-3 py-2 text-sm border border-[#E5E7EB] focus:outline-none focus:border-[#0B192C]"
            />
          </div>
          <select
            value={filterCategory}
            onChange={(e) =>
              setFilterCategory(e.target.value as CategorySlug | "all")
            }
            className="px-3 py-2 text-sm border border-[#E5E7EB] bg-white text-[#111827] focus:outline-none focus:border-[#0B192C]"
          >
            <option value="all">All Sections</option>
            {CATEGORIES.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.nameEn}
              </option>
            ))}
          </select>
          <select
            value={filterPlacement}
            onChange={(e) =>
              setFilterPlacement(e.target.value as HomepagePlacement | "all")
            }
            aria-label="Filter by homepage placement"
            className="px-3 py-2 text-sm border border-[#E5E7EB] bg-white text-[#111827] focus:outline-none focus:border-[#0B192C]"
          >
            <option value="all">All Placements</option>
            {HOMEPAGE_PLACEMENTS.map((placement) => (
              <option key={placement.value} value={placement.value}>
                {placement.label}
              </option>
            ))}
          </select>
        </div>

        {/* Articles Management Table */}
        <div className="mt-4 bg-white border border-[#E5E7EB] overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E5E7EB] bg-[#F8F9FA] text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">
                <th className="py-3 px-4">Headline & Reporter</th>
                <th className="py-3 px-4">Section</th>
                <th className="py-3 px-4">Homepage Placement</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Flags</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB] text-sm">
              {filtered.map((article) => (
                <tr key={article.id} className="hover:bg-[#F8F9FA]/70">
                  <td className="py-3.5 px-4 max-w-md">
                    <p className="font-editorial font-bold text-[#111827] leading-snug line-clamp-1">
                      {article.title}
                    </p>
                    <p className="text-xs text-[#6B7280] mt-0.5">
                      {article.author.name} ·{" "}
                      {formatRelativeTime(article.publishedAt, "en")}
                    </p>
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#C59B27]">
                      {CATEGORY_MAP[article.category]?.nameEn ?? article.category}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 min-w-[220px]">
                    <span className="inline-block px-2 py-1 mb-1.5 bg-[#F8F9FA] border border-[#E5E7EB] text-[10px] font-bold uppercase tracking-wider text-[#0B192C]">
                      {getHomepagePlacementLabel(
                        getHomepagePlacement(article, articles),
                        CATEGORY_MAP[article.category]?.nameEn ?? article.category
                      )}
                    </span>
                    <select
                      aria-label={`Homepage placement for ${article.title}`}
                      value={getHomepagePlacement(article, articles)}
                      onChange={(event) =>
                        updatePlacement(
                          article,
                          event.target.value as HomepagePlacement
                        )
                      }
                      className="block w-full px-2 py-1.5 border border-[#E5E7EB] bg-white text-xs text-[#374151]"
                    >
                      {HOMEPAGE_PLACEMENTS.map((placement) => (
                        <option key={placement.value} value={placement.value}>
                          {placement.label}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => toggleFlag(article, "status")}
                      className={`px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider border ${
                        article.status === "published"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-amber-50 text-amber-700 border-amber-200"
                      }`}
                    >
                      {article.status}
                    </button>
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => toggleFlag(article, "isBreaking")}
                        className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-bold uppercase border transition-colors ${
                          article.isBreaking
                            ? "bg-[#DC2626] text-white border-[#DC2626]"
                            : "bg-white text-[#6B7280] border-[#E5E7EB] hover:border-[#DC2626]"
                        }`}
                      >
                        <Zap className="w-3 h-3" />
                        Breaking
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleFlag(article, "isFeatured")}
                        className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-bold uppercase border transition-colors ${
                          article.isFeatured
                            ? "bg-[#0B192C] text-[#C59B27] border-[#0B192C]"
                            : "bg-white text-[#6B7280] border-[#E5E7EB] hover:border-[#0B192C]"
                        }`}
                      >
                        <Star className="w-3 h-3" />
                        Lead
                      </button>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <Link
                        href={`/news/${article.slug}`}
                        className="p-1.5 border border-[#E5E7EB] text-[#374151] hover:border-[#0B192C]"
                        title="View live article"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => openEditModal(article)}
                        className="p-1.5 border border-[#E5E7EB] text-[#374151] hover:border-[#0B192C]"
                        title="Edit article"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(article)}
                        className="p-1.5 border border-[#E5E7EB] text-[#DC2626] hover:bg-red-50"
                        title="Delete article"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B192C]/65 p-4 overflow-y-auto"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-2xl bg-white border border-[#E5E7EB] shadow-2xl my-8 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#0B192C] text-white px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#C59B27]" />
                <h2 className="font-editorial text-xl font-bold">
                  {form.id ? "Edit Dispatch" : "Publish New Dispatch"}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="text-white/75 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={handleSave}
              className="p-6 space-y-4 max-h-[78vh] overflow-y-auto"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#374151] mb-1">
                    Headline (English) *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="Enter authoritative broadsheet headline..."
                    className="w-full px-3 py-2 border border-[#E5E7EB] text-sm focus:outline-none focus:border-[#0B192C]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#374151] mb-1">
                    Headline (Bangla — Optional)
                  </label>
                  <input
                    type="text"
                    value={form.titleBn}
                    onChange={(e) =>
                      setForm({ ...form, titleBn: e.target.value })
                    }
                    placeholder="বাংলা শিরোনাম (ঐচ্ছিক)..."
                    className="w-full px-3 py-2 border border-[#E5E7EB] text-sm focus:outline-none focus:border-[#0B192C]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#374151] mb-1">
                    Section
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => {
                      const category = e.target.value as CategorySlug;
                      setForm({
                        ...form,
                        category,
                        homepagePlacement:
                          category === "video"
                            ? "video"
                            : form.homepagePlacement === "video"
                              ? "category"
                              : form.homepagePlacement,
                      });
                    }}
                    className="w-full px-3 py-2 border border-[#E5E7EB] text-sm bg-white"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.nameEn}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#374151] mb-1">
                    Homepage Placement / Section
                  </label>
                  <select
                    value={form.homepagePlacement}
                    onChange={(event) =>
                      handlePlacementChange(
                        event.target.value as HomepagePlacement
                      )
                    }
                    className="w-full px-3 py-2 border border-[#E5E7EB] text-sm bg-white"
                  >
                    {HOMEPAGE_PLACEMENTS.map((placement) => (
                      <option key={placement.value} value={placement.value}>
                        {placement.label}
                      </option>
                    ))}
                  </select>
                </div>
                <p className="sm:col-span-2 -mt-2 text-xs leading-relaxed text-[#6B7280]">
                  Lead Cover Story selects the main front-page lead. Latest Wire / Breaking adds the breaking ticker and keeps the story eligible for the newest-items column. Most Read is ranked automatically by views and cannot be forced into the top five. Spotlight appears in the investigations strip. Category follows the selected section; the homepage has dedicated Business, World, Opinion, Tech and Sports modules, while other categories appear in the latest list and their category archive. Video Reports uses the Video category and appears in the homepage broadcast strip (up to four reports).
                </p>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#374151] mb-1">
                    Correspondent
                  </label>
                  <select
                    value={form.authorKey}
                    onChange={(e) =>
                      setForm({ ...form, authorKey: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-[#E5E7EB] text-sm bg-white"
                  >
                    {Object.entries(AUTHORS).map(([key, author]) => (
                      <option key={key} value={key}>
                        {author.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#374151] mb-1">
                    Sub-headline / Deck *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.subtitle}
                    onChange={(e) =>
                      setForm({ ...form, subtitle: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-[#E5E7EB] text-sm focus:outline-none focus:border-[#0B192C]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#374151] mb-1">
                    Summary Excerpt *
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={form.excerpt}
                    onChange={(e) =>
                      setForm({ ...form, excerpt: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-[#E5E7EB] text-sm focus:outline-none focus:border-[#0B192C]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#374151] mb-1">
                    Full Article Body (Separate paragraphs with blank line) *
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={form.content}
                    onChange={(e) =>
                      setForm({ ...form, content: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-[#E5E7EB] text-sm focus:outline-none focus:border-[#0B192C]"
                  />
                </div>

                <div className="sm:col-span-2 flex items-center justify-between gap-3 border-t border-[#E5E7EB] pt-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#374151]">
                    Bangla Translation
                  </p>
                  <button
                    type="button"
                    onClick={handleTranslate}
                    disabled={translating || !form.title.trim()}
                    className="inline-flex items-center gap-2 px-3 py-2 bg-[#C59B27] text-[#0B192C] text-xs font-bold uppercase tracking-wider hover:bg-[#D8B64E] disabled:opacity-50"
                  >
                    <Languages className="w-4 h-4" />
                    {translating ? "Translating..." : "Translate to Bangla (AI)"}
                  </button>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#374151] mb-1">
                    Headline (Bangla)
                  </label>
                  <input
                    type="text"
                    value={form.titleBn}
                    onChange={(e) => setForm({ ...form, titleBn: e.target.value })}
                    placeholder="বাংলা শিরোনাম..."
                    className="w-full px-3 py-2 border border-[#E5E7EB] text-sm focus:outline-none focus:border-[#0B192C]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#374151] mb-1">
                    Summary (Bangla)
                  </label>
                  <textarea
                    rows={2}
                    value={form.summaryBn}
                    onChange={(e) => setForm({ ...form, summaryBn: e.target.value })}
                    className="w-full px-3 py-2 border border-[#E5E7EB] text-sm focus:outline-none focus:border-[#0B192C]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#374151] mb-1">
                    Full Article Body (Bangla)
                  </label>
                  <textarea
                    rows={5}
                    value={form.contentBn}
                    onChange={(e) => setForm({ ...form, contentBn: e.target.value })}
                    className="w-full px-3 py-2 border border-[#E5E7EB] text-sm focus:outline-none focus:border-[#0B192C]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#374151] mb-1">
                    Hero Image URL (Unsplash / Cloudinary)
                  </label>
                  <input
                    type="url"
                    value={form.imageUrl}
                    onChange={(e) =>
                      setForm({ ...form, imageUrl: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-[#E5E7EB] text-sm focus:outline-none focus:border-[#0B192C]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#374151] mb-1">
                    Tags (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={form.tags}
                    onChange={(e) => setForm({ ...form, tags: e.target.value })}
                    className="w-full px-3 py-2 border border-[#E5E7EB] text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#374151] mb-1">
                    Status
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        status: e.target.value as "published" | "draft",
                      })
                    }
                    className="w-full px-3 py-2 border border-[#E5E7EB] text-sm bg-white"
                  >
                    <option value="published">Published (Live)</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>

                <div className="sm:col-span-2 flex flex-wrap items-center gap-5 pt-2">
                  <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#111827] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.isBreaking}
                      onChange={(e) => {
                        const isBreaking = e.target.checked;
                        setForm({
                          ...form,
                          isBreaking,
                          homepagePlacement: isBreaking
                            ? "latest"
                            : form.homepagePlacement === "latest"
                              ? "category"
                              : form.homepagePlacement,
                        });
                      }}
                    />
                    Breaking News Ticker
                  </label>
                  <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#111827] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.isFeatured}
                      onChange={(e) => {
                        const isFeatured = e.target.checked;
                        setForm({
                          ...form,
                          isFeatured,
                          homepagePlacement: isFeatured
                            ? "lead"
                            : form.homepagePlacement === "lead"
                              ? "category"
                              : form.homepagePlacement,
                        });
                      }}
                    />
                    Promote to Front-Page Lead
                  </label>
                  <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#111827] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.isSpotlight}
                      onChange={(e) => {
                        const isSpotlight = e.target.checked;
                        setForm({
                          ...form,
                          isSpotlight,
                          homepagePlacement: isSpotlight
                            ? "spotlight"
                            : form.homepagePlacement === "spotlight"
                              ? "category"
                              : form.homepagePlacement,
                        });
                      }}
                    />
                    Spotlight Investigation
                  </label>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E5E7EB]">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#374151] border border-[#E5E7EB]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 bg-[#0B192C] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#152A47] disabled:opacity-50"
                >
                  {saving
                    ? "Publishing..."
                    : form.id
                      ? "Save Changes"
                      : "Publish Dispatch"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
