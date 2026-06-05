import { useEffect, useMemo, useState } from "react";
import { Building2, Edit, ImagePlus, Search, Trash2, X } from "lucide-react";
import axios from "axios";
import AdminLayout from "../components/AdminLayout";

const API = import.meta.env.VITE_API_URL || "http://jobs.multiclout.com";

function CompanyLogosAdmin() {
  const [logos, setLogos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingLogo, setEditingLogo] = useState(null);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    name: "",
    category: "",
    order: "",
    logo: null,
  });

  const fetchLogos = async () => {
    const token = localStorage.getItem("jobfair_admin_token");

    const res = await axios.get(`${API}/api/company-logos/admin`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    setLogos(res.data.data || []);
  };

  useEffect(() => {
    fetchLogos();
  }, []);

  const filteredLogos = useMemo(() => {
    const value = search.toLowerCase().trim();

    if (!value) return logos;

    return logos.filter((item) => {
      return (
        item.name?.toLowerCase().includes(value) ||
        item.category?.toLowerCase().includes(value)
      );
    });
  }, [logos, search]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const resetForm = () => {
    setEditingLogo(null);
    setForm({
      name: "",
      category: "",
      order: "",
      logo: null,
    });
  };

  const startEdit = (item) => {
    setEditingLogo(item);
    setForm({
      name: item.name || "",
      category: item.category || "",
      order: item.order || "",
      logo: null,
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const token = localStorage.getItem("jobfair_admin_token");

      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("category", form.category);
      formData.append("order", form.order);

      if (form.logo) {
        formData.append("logo", form.logo);
      }

      if (editingLogo) {
        await axios.put(`${API}/api/company-logos/${editingLogo._id}`, formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } else {
        await axios.post(`${API}/api/company-logos`, formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }

      resetForm();
      fetchLogos();
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const deleteLogo = async (id) => {
    const confirmDelete = window.confirm("Delete this company logo?");
    if (!confirmDelete) return;

    const token = localStorage.getItem("jobfair_admin_token");

    await axios.delete(`${API}/api/company-logos/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (editingLogo?._id === id) {
      resetForm();
    }

    fetchLogos();
  };

  return (
    <AdminLayout
      title="Company Logos"
      subtitle="Manage hiring partner company logos"
    >
      <section className="grid gap-6 lg:grid-cols-[420px_1fr]">
        <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#071c35] text-white">
                <ImagePlus size={22} />
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-[#071c35]">
                  {editingLogo ? "Edit Company" : "Add Company"}
                </h2>
                <p className="text-sm font-medium text-slate-500">
                  {editingLogo
                    ? "Update name, category, order or logo"
                    : "Upload logo for homepage"}
                </p>
              </div>
            </div>

            {editingLogo && (
              <button
                type="button"
                onClick={resetForm}
                className="grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"
              >
                <X size={18} />
              </button>
            )}
          </div>

          {editingLogo && (
            <div className="mb-4 rounded-2xl bg-blue-50 px-4 py-3 text-sm font-bold text-blue-700">
              Editing: {editingLogo.name}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block text-sm font-semibold text-slate-800">
              Company Name *
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Example: Cipla, Sun Pharma"
                required
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-medium outline-none focus:border-[#15976b] focus:bg-white focus:ring-4 focus:ring-emerald-100"
              />
            </label>

            <label className="block text-sm font-semibold text-slate-800">
              Category
              <input
                type="text"
                name="category"
                value={form.category}
                onChange={handleChange}
                placeholder="Example: Pharma, Marketing"
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-medium outline-none focus:border-[#15976b] focus:bg-white focus:ring-4 focus:ring-emerald-100"
              />
            </label>

            <label className="block text-sm font-semibold text-slate-800">
              Order
              <input
                type="number"
                name="order"
                value={form.order}
                onChange={handleChange}
                placeholder="Example: 1"
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-medium outline-none focus:border-[#15976b] focus:bg-white focus:ring-4 focus:ring-emerald-100"
              />
            </label>

            <label className="block text-sm font-semibold text-slate-800">
              Company Logo {editingLogo ? "(optional)" : "*"}
              <input
                type="file"
                name="logo"
                onChange={handleChange}
                accept=".jpg,.jpeg,.png,.webp,.svg"
                required={!editingLogo}
                className="mt-2 w-full rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-sm font-medium file:mr-4 file:rounded-xl file:border-0 file:bg-[#071c35] file:px-4 file:py-2 file:font-bold file:text-white"
              />
            </label>

            {(form.logo || editingLogo?.logo) && (
              <div className="rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200">
                <p className="mb-3 text-xs font-bold text-slate-500">
                  Preview
                </p>

                <img
                  src={
                    form.logo
                      ? URL.createObjectURL(form.logo)
                      : `${API}${editingLogo.logo}`
                  }
                  alt="Preview"
                  className="h-20 max-w-full object-contain"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="min-h-14 w-full rounded-2xl bg-gradient-to-r from-[#005b96] to-[#15976b] font-bold text-white transition hover:opacity-95 disabled:opacity-70"
            >
              {loading
                ? editingLogo
                  ? "Updating..."
                  : "Uploading..."
                : editingLogo
                ? "Update Company Logo"
                : "Add Company Logo"}
            </button>

            {editingLogo && (
              <button
                type="button"
                onClick={resetForm}
                className="min-h-12 w-full rounded-2xl bg-slate-100 font-bold text-slate-600 transition hover:bg-slate-200"
              >
                Cancel Edit
              </button>
            )}
          </form>
        </div>

        <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <div className="mb-5 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-[#071c35]">
                Uploaded Logos
              </h2>
              <p className="text-sm font-medium text-slate-500">
                Showing {filteredLogos.length} of {logos.length}
              </p>
            </div>

            <div className="flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 xl:max-w-md">
              <Search size={18} className="text-slate-400" />
              <input
                type="text"
                placeholder="Search company or category..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-transparent text-sm font-medium outline-none"
              />
            </div>
          </div>

          {logos.length === 0 ? (
            <div className="rounded-3xl bg-slate-50 p-10 text-center ring-1 ring-slate-200">
              <Building2 className="mx-auto text-slate-400" size={42} />
              <h3 className="mt-3 text-lg font-bold text-slate-700">
                No logos added yet
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Add company logos to show them on homepage.
              </p>
            </div>
          ) : filteredLogos.length === 0 ? (
            <div className="rounded-3xl bg-slate-50 p-10 text-center ring-1 ring-slate-200">
              <Search className="mx-auto text-slate-400" size={42} />
              <h3 className="mt-3 text-lg font-bold text-slate-700">
                No matching company found
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Try a different company name or category.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filteredLogos.map((item) => (
                <div
                  key={item._id}
                  className="rounded-3xl border border-slate-200 bg-[#f8fbfd] p-4 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-24 items-center justify-center rounded-2xl bg-white p-3 ring-1 ring-slate-200">
                    <img
                      src={`${API}${item.logo}`}
                      alt={item.name}
                      className="h-16 w-full object-contain mix-blend-multiply"
                    />
                  </div>

                  <h3 className="mt-4 font-bold text-[#071c35]">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-slate-500">
                    {item.category || "No category"} · Order {item.order || 0}
                  </p>

                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <button
                      onClick={() => startEdit(item)}
                      className="inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-50 px-4 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-600 hover:text-white"
                    >
                      <Edit size={16} />
                      Edit
                    </button>

                    <button
                      onClick={() => deleteLogo(item._id)}
                      className="inline-flex items-center justify-center gap-2 rounded-2xl bg-red-50 px-4 py-3 text-sm font-bold text-red-600 transition hover:bg-red-600 hover:text-white"
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </AdminLayout>
  );
}

export default CompanyLogosAdmin;