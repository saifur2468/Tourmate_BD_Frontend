"use client";

import { useEffect, useState } from "react";
import {
  FiAlertCircle,
  FiCheckCircle,
  FiEdit2,
  FiMapPin,
  FiPlus,
  FiSave,
  FiStar,
  FiTrash2,
  FiX,
} from "react-icons/fi";
import { API_URL, getAccessToken } from "../../../lib/auth-client";

interface CategoryItem {
  id: string;
  name: string;
  slug: string;
}

interface DestinationItem {
  id: string;
  categoryId: string;
  name: string;
  slug: string;
  division: string;
  district?: string | null;
  description?: string | null;
  imageUrl?: string | null;
  isFeatured: boolean;
  category?: CategoryItem;
  _count?: { packages: number };
}

function getAuthHeaders(): HeadersInit {
  const token = getAccessToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

const DIVISIONS = [
  "Dhaka",
  "Chattogram",
  "Sylhet",
  "Khulna",
  "Rajshahi",
  "Rangpur",
  "Barishal",
  "Mymensingh",
];

export default function ManageDestinationsPage() {
  const [destinations, setDestinations] = useState<DestinationItem[]>([]);
  const [categories, setCategories] = useState<CategoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [newCategoryName, setNewCategoryName] = useState("");
  const [creatingCat, setCreatingCat] = useState(false);

  const [form, setForm] = useState({
    categoryId: "",
    name: "",
    division: "Chattogram",
    district: "",
    description: "",
    imageUrl: "",
    isFeatured: false,
  });

  const [statusMsg, setStatusMsg] = useState<{
    type: "idle" | "success" | "error";
    text: string;
  }>({ type: "idle", text: "" });

  const loadData = async () => {
    setLoading(true);
    try {
      const [destRes, catRes] = await Promise.all([
        fetch(`${API_URL}/destinations`, {
          credentials: "include",
          cache: "no-store",
          headers: getAuthHeaders(),
        }),
        fetch(`${API_URL}/destinations/categories`, {
          credentials: "include",
          cache: "no-store",
          headers: getAuthHeaders(),
        }),
      ]);

      const destJson = await destRes.json();
      const catJson = await catRes.json();

      if (destRes.ok) {
        setDestinations(destJson.data || []);
      }
      if (catRes.ok) {
        const cats: CategoryItem[] = catJson.data || [];
        setCategories(cats);
        if (cats.length > 0) {
          setForm((prev) => ({
            ...prev,
            categoryId: prev.categoryId || cats[0].id,
          }));
        }
      }
    } catch {
      setStatusMsg({
        type: "error",
        text: "Destinations load করতে সার্ভার এরর হয়েছে।",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;
    setCreatingCat(true);
    setStatusMsg({ type: "idle", text: "" });

    try {
      const res = await fetch(`${API_URL}/destinations/categories`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeaders(),
        },
        body: JSON.stringify({ name: newCategoryName.trim() }),
      });
      const json = await res.json();
      if (!res.ok) {
        setStatusMsg({
          type: "error",
          text: json.message || "Category তৈরি করা যায়নি।",
        });
        return;
      }

      const created: CategoryItem = json.data;
      setCategories((prev) =>
        prev.some((c) => c.id === created.id) ? prev : [...prev, created]
      );
      setForm((prev) => ({ ...prev, categoryId: created.id }));
      setNewCategoryName("");
      setStatusMsg({
        type: "success",
        text: `Category "${created.name}" যুক্ত হয়েছে।`,
      });
    } catch {
      setStatusMsg({ type: "error", text: "Category তৈরিতে এরর হয়েছে।" });
    } finally {
      setCreatingCat(false);
    }
  };

  const startEdit = (item: DestinationItem) => {
    setEditingId(item.id);
    setForm({
      categoryId: item.categoryId,
      name: item.name,
      division: item.division,
      district: item.district || "",
      description: item.description || "",
      imageUrl: item.imageUrl || "",
      isFeatured: item.isFeatured,
    });
  };

  const resetForm = () => {
    setEditingId(null);
    setForm({
      categoryId: categories[0]?.id || "",
      name: "",
      division: "Chattogram",
      district: "",
      description: "",
      imageUrl: "",
      isFeatured: false,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg({ type: "idle", text: "" });

    try {
      const url = editingId
        ? `${API_URL}/destinations/${editingId}`
        : `${API_URL}/destinations`;
      const method = editingId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeaders(),
        },
        body: JSON.stringify(form),
      });
      const json = await res.json();

      if (!res.ok) {
        setStatusMsg({
          type: "error",
          text: json.message || "Destination সংরক্ষণ করা যায়নি।",
        });
        return;
      }

      if (editingId) {
        setDestinations((prev) =>
          prev.map((d) => (d.id === editingId ? json.data : d))
        );
        setStatusMsg({ type: "success", text: "Destination আপডেট হয়েছে।" });
      } else {
        setDestinations((prev) => [json.data, ...prev]);
        setStatusMsg({
          type: "success",
          text: "নতুন Destination যুক্ত হয়েছে।",
        });
      }
      resetForm();
    } catch {
      setStatusMsg({ type: "error", text: "Server error while saving." });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    setStatusMsg({ type: "idle", text: "" });
    try {
      const res = await fetch(`${API_URL}/destinations/${id}`, {
        method: "DELETE",
        credentials: "include",
        headers: getAuthHeaders(),
      });
      const json = await res.json();
      if (!res.ok) {
        setStatusMsg({
          type: "error",
          text: json.message || "Delete করা যায়নি।",
        });
        return;
      }
      setDestinations((prev) => prev.filter((d) => d.id !== id));
      setStatusMsg({ type: "success", text: "Destination ডিলিট হয়েছে।" });
    } catch {
      setStatusMsg({ type: "error", text: "Server error while deleting." });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-xl border border-white/10 bg-[#161d1d] p-6">
        <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#00b87c]/30 bg-[#00b87c]/10 px-3 py-1 text-xs font-semibold text-[#00b87c]">
          <FiMapPin className="h-3.5 w-3.5" />
          Manage Destinations
        </span>
        <h2 className="mt-3 text-2xl font-bold text-white">
          Categories & Tour Destinations
        </h2>
        <p className="mt-1 text-sm text-white/65">
          আগে Category তৈরি করুন (না থাকলে), তারপর Destination যুক্ত করলে Create Tour Package-এ সাথে সাথে পাবেন।
        </p>
      </div>

      {statusMsg.type !== "idle" && (
        <div
          className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-xs ${
            statusMsg.type === "success"
              ? "border-[#00b87c]/35 bg-[#00b87c]/10 text-[#6ee7b7]"
              : "border-rose-500/30 bg-rose-500/10 text-rose-300"
          }`}
        >
          {statusMsg.type === "success" ? (
            <FiCheckCircle className="h-4 w-4 shrink-0 text-[#00b87c]" />
          ) : (
            <FiAlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
          )}
          <span>{statusMsg.text}</span>
        </div>
      )}

     
     

      {/* Destination Form */}
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-xl border border-white/10 bg-[#161d1d] p-6"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-white">
            {editingId ? "Edit Destination" : "Add New Destination"}
          </h3>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1 text-xs text-white/70 hover:text-white"
            >
              <FiX className="h-4 w-4" /> Cancel Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-white/75">
              Category
            </label>
            <select
              required
              value={form.categoryId}
              onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-[#121717] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#00b87c]"
            >
              <option value="">Select category</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-white/75">
              Destination Name
            </label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Cox's Bazar"
              className="w-full rounded-xl border border-white/10 bg-[#121717] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#00b87c]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-white/75">
              Division
            </label>
            <select
              required
              value={form.division}
              onChange={(e) => setForm({ ...form, division: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-[#121717] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#00b87c]"
            >
              {DIVISIONS.map((div) => (
                <option key={div} value={div}>
                  {div}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-white/75">
              District (Optional)
            </label>
            <input
              value={form.district}
              onChange={(e) => setForm({ ...form, district: e.target.value })}
              placeholder="Cox's Bazar"
              className="w-full rounded-xl border border-white/10 bg-[#121717] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#00b87c]"
            />
          </div>

          <div className="lg:col-span-2">
            <label className="mb-1.5 block text-xs font-medium text-white/75">
              Image URL (Optional)
            </label>
            <input
              type="url"
              value={form.imageUrl}
              onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
              placeholder="https://images.unsplash.com/..."
              className="w-full rounded-xl border border-white/10 bg-[#121717] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#00b87c]"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-white/75">
            Description
          </label>
          <textarea
            rows={2}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Short overview of this destination..."
            className="w-full rounded-xl border border-white/10 bg-[#121717] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#00b87c]"
          />
        </div>

        <div className="flex items-center justify-between pt-1">
          <label className="flex items-center gap-2 text-xs text-white/75">
            <input
              type="checkbox"
              checked={form.isFeatured}
              onChange={(e) =>
                setForm({ ...form, isFeatured: e.target.checked })
              }
              className="rounded accent-[#00b87c]"
            />
            Featured Destination
          </label>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-[#00b87c] px-5 py-2.5 text-sm font-semibold text-[#0b1010] hover:bg-[#00ca88] disabled:opacity-50"
          >
            <FiSave className="h-4 w-4" />
            <span>{saving ? "Saving..." : editingId ? "Update" : "Save Destination"}</span>
          </button>
        </div>
      </form>

      {/* Destinations Table */}
      <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#161d1d]">
        <table className="w-full min-w-[700px] text-left text-xs">
          <thead className="border-b border-white/10 bg-[#121717] text-[11px] uppercase tracking-wider text-white/60">
            <tr>
              <th className="px-4 py-3.5">Destination</th>
              <th className="px-4 py-3.5">Category</th>
              <th className="px-4 py-3.5">Division / District</th>
              <th className="px-4 py-3.5">Packages</th>
              <th className="px-4 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 text-white/85">
            {loading ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-white/60">
                  Loading destinations...
                </td>
              </tr>
            ) : destinations.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-white/60">
                  কোনো Destination নেই। উপরের ফর্ম থেকে যুক্ত করুন।
                </td>
              </tr>
            ) : (
              destinations.map((d) => (
                <tr key={d.id} className="hover:bg-white/[0.02]">
                  <td className="px-4 py-3.5 font-semibold text-white">
                    <span className="inline-flex items-center gap-1.5">
                      {d.name}
                      {d.isFeatured && (
                        <FiStar className="h-3.5 w-3.5 text-amber-400" />
                      )}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-white/70">
                    {d.category?.name || "—"}
                  </td>
                  <td className="px-4 py-3.5 text-white/70">
                    {d.division}
                    {d.district ? ` • ${d.district}` : ""}
                  </td>
                  <td className="px-4 py-3.5">{d._count?.packages ?? 0}</td>
                  <td className="px-4 py-3.5 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => startEdit(d)}
                        className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white hover:border-[#00b87c]/40 hover:text-[#00b87c]"
                      >
                        <FiEdit2 className="h-3.5 w-3.5" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(d.id)}
                        className="inline-flex items-center gap-1 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-1.5 text-xs text-rose-300 hover:bg-rose-500/20"
                      >
                        <FiTrash2 className="h-3.5 w-3.5" />
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}