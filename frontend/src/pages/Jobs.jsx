import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  ChevronRight,
  GraduationCap,
  Home,
  IndianRupee,
  MapPin,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import axios from "axios";

const API =
  import.meta.env.VITE_API_URL ||
  (window.location.hostname === "localhost"
    ? "http://localhost:5000"
    : window.location.origin);

const emptyFilters = {
  datePosted: "",
  location: "",
  experience: "",
  workMode: "",
  workType: "",
  workShift: "",
  department: "",
  companyType: "",
  salaryRange: "",
  roleCategory: "",
  education: "",
  sort: "",
};

const slugify = (value = "") =>
  String(value)
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/\+/g, "plus")
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

const normalizeSlugValue = (value = "") =>
  String(value).replace(/-/g, " ").trim();

const filterUrlKeys = {
  dateposted: "datePosted",
  location: "location",
  experience: "experience",
  workmode: "workMode",
  worktype: "workType",
  workshift: "workShift",
  department: "department",
  companytype: "companyType",
  salaryrange: "salaryRange",
  rolecategory: "roleCategory",
  education: "education",
  sort: "sort",
};

function Jobs() {
  const navigate = useNavigate();
  const { "*": filterSlug } = useParams();

  const getFiltersFromSlug = () => {
    const nextFilters = { ...emptyFilters };
    let nextSearch = "";

    if (!filterSlug) {
      return { nextFilters, nextSearch };
    }

    const segments = filterSlug.split("/").filter(Boolean);

    segments.forEach((segment) => {
      const firstDashIndex = segment.indexOf("-");
      if (firstDashIndex === -1) return;

      const rawKey = segment.slice(0, firstDashIndex);
      const rawValue = segment.slice(firstDashIndex + 1);

      if (rawKey === "search") {
        nextSearch = normalizeSlugValue(rawValue);
        return;
      }

      const filterKey = filterUrlKeys[rawKey];

      if (filterKey) {
        nextFilters[filterKey] =
          filterKey === "salaryRange" ? rawValue : normalizeSlugValue(rawValue);
      }
    });

    return { nextFilters, nextSearch };
  };

  const initialSlugData = getFiltersFromSlug();

  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState(initialSlugData.nextSearch);
  const [filters, setFilters] = useState(initialSlugData.nextFilters);
  const [showFilters, setShowFilters] = useState(false);
  const [filterSearch, setFilterSearch] = useState({});

  const fetchJobs = async () => {
    try {
      const params = new URLSearchParams();

      if (search.trim()) params.append("search", search.trim());
      // if (filters.location) params.append("location", filters.location);
      // if (filters.department) params.append("department", filters.department);
      // if (filters.workMode) params.append("workMode", filters.workMode);
      // if (filters.workType) params.append("workType", filters.workType);
      // if (filters.workShift) params.append("workShift", filters.workShift);
      // if (filters.experience) params.append("experience", filters.experience);
      // if (filters.salaryRange) params.append("salaryRange", filters.salaryRange);
      // if (filters.companyType)
      //   params.append("companyType", filters.companyType);
      if (filters.sort) params.append("sort", filters.sort);

      const res = await axios.get(`${API}/api/jobs?${params.toString()}`);
      setJobs(res.data?.data || []);
    } catch (error) {
      console.error("Fetch jobs error:", error);
      setJobs([]);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [filters]);

  useEffect(() => {
    const { nextFilters, nextSearch } = getFiltersFromSlug();
    setFilters(nextFilters);
    setSearch(nextSearch);
  }, [filterSlug]);

  const handleSearch = (e) => {
    e.preventDefault();
    updateUrlParams(filters, search);
    fetchJobs();
  };

  const updateUrlParams = (nextFilters, nextSearch = search) => {
    const parts = [];

    if (nextSearch.trim()) {
      parts.push(`search-${slugify(nextSearch)}`);
    }

    Object.entries(nextFilters).forEach(([key, value]) => {
      if (value) {
        parts.push(`${slugify(key)}-${slugify(value)}`);
      }
    });

    const finalUrl = parts.length ? `/jobs/filter/${parts.join("/")}` : "/jobs";

    navigate(finalUrl, { replace: true });
  };

  const updateFilter = (key, value) => {
    setFilters((prev) => {
      const nextFilters = {
        ...prev,
        [key]: prev[key] === value ? "" : value,
      };

      updateUrlParams(nextFilters);

      return nextFilters;
    });
  };

  const clearFilters = () => {
    setFilters(emptyFilters);
    setFilterSearch({});
    setShowFilters(false);
    navigate("/jobs", { replace: true });
  };

  const getDynamicOptions = (key, staticItems = []) => {
    const staticValues = staticItems.map(([value]) => value).filter(Boolean);

    const dynamicValues = jobs
      .map((job) => job?.[key])
      .filter(Boolean)
      .map((value) => String(value).trim())
      .filter(Boolean);

    const merged = [...staticValues, ...dynamicValues];

    return [...new Set(merged)].map((value) => [value, value]);
  };

  const filteredJobs = useMemo(() => {
    const sameValue = (jobValue, filterValue) => {
      if (!filterValue) return true;
      return slugify(jobValue || "") === slugify(filterValue);
    };

    const includesValue = (jobValue, filterValue) => {
      if (!filterValue) return true;
      return slugify(jobValue || "").includes(slugify(filterValue));
    };
    return jobs.filter((job) => {
      if (filters.salaryRange) {
        const salaryValue = Number(job.maxSalary || job.minSalary || 0);

        if (filters.salaryRange === "0-15000" && salaryValue > 15000) {
          return false;
        }

        if (
          filters.salaryRange === "15000-30000" &&
          (salaryValue < 15000 || salaryValue > 30000)
        ) {
          return false;
        }

        if (
          filters.salaryRange === "30000-50000" &&
          (salaryValue < 30000 || salaryValue > 50000)
        ) {
          return false;
        }

        if (filters.salaryRange === "50000+" && salaryValue < 50000) {
          return false;
        }
      }
      if (!includesValue(job.location, filters.location)) return false;
      if (!sameValue(job.experience, filters.experience)) return false;
      if (!sameValue(job.workMode, filters.workMode)) return false;
      if (!sameValue(job.workType, filters.workType)) return false;
      if (!sameValue(job.workShift, filters.workShift)) return false;
      if (!sameValue(job.department, filters.department)) return false;
      if (!sameValue(job.companyType, filters.companyType)) return false;
      if (!sameValue(job.roleCategory, filters.roleCategory)) return false;

      if (
        filters.education &&
        !includesValue(job.education, filters.education)
      ) {
        return false;
      }

      return true;
    });
  }, [jobs, filters]);

  const filterGroups = [
    {
      title: "Date posted",
      key: "datePosted",
      items: [
        ["", "All"],
        ["Today", "Today"],
        ["Last 3 days", "Last 3 days"],
        ["Last 7 days", "Last 7 days"],
      ],
    },
    {
      title: "Location",
      key: "location",
      items: getDynamicOptions("location", [
        ["Delhi NCR", "Delhi NCR"],
        ["Jaipur, Rajasthan", "Jaipur, Rajasthan"],
        ["Gurugram, Haryana", "Gurugram, Haryana"],
        ["Noida, Uttar Pradesh", "Noida, Uttar Pradesh"],
        ["Mumbai, Maharashtra", "Mumbai, Maharashtra"],
        ["Bengaluru, Karnataka", "Bengaluru, Karnataka"],
        ["Remote", "Remote"],
      ]),
    },
    {
      title: "Salary",
      key: "salaryRange",
      items: [
        ["0-15000", "Up to ₹15,000"],
        ["15000-30000", "₹15,000 - ₹30,000"],
        ["30000-50000", "₹30,000 - ₹50,000"],
        ["50000+", "₹50,000+"],
      ],
    },
    {
      title: "Experience",
      key: "experience",
      items: getDynamicOptions("experience", [
        ["Freshers only", "Freshers only"],
        ["0-1 Years", "0-1 Years"],
        ["1-3 Years", "1-3 Years"],
        ["3-5 Years", "3-5 Years"],
        ["5+ Years", "5+ Years"],
      ]),
    },
    {
      title: "Work Mode",
      key: "workMode",
      items: getDynamicOptions("workMode", [
        ["Work from office", "Work from office"],
        ["Work from home", "Work from home"],
        ["Work from field", "Work from field"],
        ["Hybrid", "Hybrid"],
        ["Remote", "Remote"],
      ]),
    },
    {
      title: "Work Type",
      key: "workType",
      items: getDynamicOptions("workType", [
        ["Full Time", "Full Time"],
        ["Part Time", "Part Time"],
        ["Internship", "Internship"],
        ["Contract", "Contract"],
      ]),
    },
    {
      title: "Work Shift",
      key: "workShift",
      items: getDynamicOptions("workShift", [
        ["Day shift", "Day shift"],
        ["Night shift", "Night shift"],
        ["Rotational shift", "Rotational shift"],
      ]),
    },
    {
      title: "Department",
      key: "department",
      items: getDynamicOptions("department", [
        ["Sales", "Sales"],
        ["Marketing", "Marketing"],
        ["IT", "IT"],
        ["HR", "HR"],
        ["Finance", "Finance"],
        ["Healthcare", "Healthcare"],
        ["Education", "Education"],
        ["Back Office", "Back Office"],
      ]),
    },
    {
      title: "Role Category",
      key: "roleCategory",
      items: getDynamicOptions("roleCategory", [
        ["Field Sales", "Field Sales"],
        ["Inside Sales", "Inside Sales"],
        ["Customer Support", "Customer Support"],
        ["Business Development", "Business Development"],
        ["Digital Marketing", "Digital Marketing"],
        ["Software Development", "Software Development"],
      ]),
    },
    {
      title: "Company Type",
      key: "companyType",
      items: getDynamicOptions("companyType", [
        ["Company", "Company"],
        ["Startup", "Startup"],
        ["MNC", "MNC"],
        ["Corporate", "Corporate"],
        ["Consultant", "Consultant"],
      ]),
    },
    {
      title: "Education",
      key: "education",
      items: getDynamicOptions("education", [
        ["10th", "10th Pass"],
        ["12th", "12th Pass"],
        ["Graduate", "Graduate"],
        ["Post Graduate", "Post Graduate"],
        ["B.Tech", "B.Tech / B.E."],
        ["MBA", "MBA / PGDM"],
      ]),
    },
    {
      title: "Sort By",
      key: "sort",
      items: [
        ["", "Relevant"],
        ["salaryHigh", "Salary - High to Low"],
        ["salaryLow", "Salary - Low to High"],
        ["old", "Old to New"],
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-slate-950">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-6 md:py-8">
        <section className="mb-6 rounded-[30px] bg-gradient-to-r from-[#071c35] via-[#075f73] to-[#15976b] p-5 text-white shadow-xl md:p-8">
          <div className="grid gap-6 lg:grid-cols-[1fr_430px] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-xs font-extrabold md:text-sm">
                <BriefcaseBusiness size={16} />
                Latest Job Opportunities
              </span>

              <h1 className="mt-4 text-3xl font-black leading-tight md:text-5xl">
                Find jobs that match your skills
              </h1>

              <p className="mt-3 max-w-2xl text-sm font-medium leading-7 text-white/85 md:text-base">
                Browse verified job openings, check salary, experience, work
                mode and apply easily with your CV.
              </p>
            </div>

            <form
              onSubmit={handleSearch}
              className="rounded-3xl bg-white p-3 shadow-lg"
            >
              <div className="flex items-center gap-2">
                <Search className="ml-2 shrink-0 text-slate-400" size={20} />

                <input
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);

                    if (!e.target.value.trim()) {
                      updateUrlParams(filters, "");
                    }
                  }}
                  placeholder="Search job title, company, location..."
                  className="h-12 w-full min-w-0 bg-transparent text-sm font-semibold text-slate-700 outline-none"
                />

                <button className="shrink-0 rounded-2xl bg-[#071c35] px-5 py-3 text-sm font-extrabold text-white">
                  Search
                </button>
              </div>
            </form>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-[305px_1fr]">
          <aside className="hidden h-fit rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200 lg:sticky lg:top-24 lg:block">
            <FiltersContent
              filterGroups={filterGroups}
              filters={filters}
              updateFilter={updateFilter}
              clearFilters={clearFilters}
              filterSearch={filterSearch}
              setFilterSearch={setFilterSearch}
            />
          </aside>

          <section>
            <div className="lg:hidden">
              <button
                type="button"
                onClick={() => setShowFilters(true)}
                className="mb-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#071c35] px-5 py-4 text-sm font-extrabold text-white shadow-lg"
              >
                <SlidersHorizontal size={18} />
                Filters
              </button>
            </div>

            <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-2xl font-black text-[#071c35]">
                  {filteredJobs.length} Jobs Found
                </h2>
                <p className="mt-1 text-sm font-medium text-slate-500">
                  Click any job card to view full details and apply.
                </p>
              </div>

              <Link
                to="/"
                className="hidden text-sm font-extrabold text-[#0b7c73] hover:text-[#071c35] sm:inline-flex"
              >
                Back to Home
              </Link>
            </div>

            <div className="space-y-4">
              {filteredJobs.map((job) => (
                <JobCard key={job._id} job={job} />
              ))}

              {filteredJobs.length === 0 && (
                <div className="rounded-3xl bg-white p-12 text-center shadow-sm ring-1 ring-slate-200">
                  <p className="font-bold text-slate-500">No jobs found.</p>
                </div>
              )}
            </div>
          </section>
        </div>
      </main>

      {showFilters && (
        <div className="fixed inset-0 z-50 bg-black/50 lg:hidden">
          <div className="ml-auto h-full w-[88%] max-w-sm overflow-y-auto bg-white p-5 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-black text-[#071c35]">Filters</h2>

              <button
                type="button"
                onClick={() => setShowFilters(false)}
                className="grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-slate-700"
              >
                <X size={20} />
              </button>
            </div>

            <FiltersContent
              filterGroups={filterGroups}
              filters={filters}
              updateFilter={updateFilter}
              clearFilters={clearFilters}
              filterSearch={filterSearch}
              setFilterSearch={setFilterSearch}
            />

            <button
              type="button"
              onClick={() => setShowFilters(false)}
              className="mt-4 w-full rounded-2xl bg-gradient-to-r from-[#005b96] to-[#15976b] px-5 py-4 text-sm font-extrabold text-white"
            >
              Apply Filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function FiltersContent({
  filterGroups,
  filters,
  updateFilter,
  clearFilters,
  filterSearch,
  setFilterSearch,
}) {
  const searchableFilterKeys = [
    "location",
    "experience",
    "workMode",
    "workType",
    "workShift",
    "department",
    "roleCategory",
    "companyType",
    "education",
  ];

  return (
    <>
      <div className="mb-4 flex items-center gap-2">
        <SlidersHorizontal size={19} className="text-[#071c35]" />
        <h2 className="text-lg font-black text-[#071c35]">Filters</h2>
      </div>

      <div className="space-y-5">
        {filterGroups.map((group) => {
          const isSearchable = searchableFilterKeys.includes(group.key);
          const searchValue = filterSearch[group.key] || "";

          const visibleItems = isSearchable
            ? group.items.filter(([, label]) =>
                label.toLowerCase().includes(searchValue.toLowerCase()),
              )
            : group.items;

          return (
            <div
              key={`${group.title}-${group.key}`}
              className="border-b border-slate-100 pb-5 last:border-0"
            >
              <div className="mb-3 flex items-center justify-between gap-3">
                <h3 className="shrink-0 text-sm font-extrabold text-slate-900">
                  {group.title}
                </h3>

                {isSearchable && (
                  <input
                    type="text"
                    value={searchValue}
                    onChange={(e) =>
                      setFilterSearch((prev) => ({
                        ...prev,
                        [group.key]: e.target.value,
                      }))
                    }
                    placeholder="Search..."
                    className="h-8 w-28 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-700 outline-none focus:border-[#0b7c73]"
                  />
                )}
              </div>

              <div className="max-h-52 space-y-3 overflow-y-auto pr-1">
                {visibleItems.map(([value, label]) => (
                  <label
                    key={`${group.key}-${label}`}
                    className="flex cursor-pointer items-center gap-3 text-sm font-medium text-slate-600"
                  >
                    <input
                      type="radio"
                      name={group.key}
                      checked={
                        value === ""
                          ? filters[group.key] === ""
                          : slugify(filters[group.key]) === slugify(value)
                      }
                      onChange={() => updateFilter(group.key, value)}
                      className="h-4 w-4 accent-[#0b7c73]"
                    />
                    <span>{label}</span>
                  </label>
                ))}

                {visibleItems.length === 0 && (
                  <p className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-bold text-slate-400">
                    No option found
                  </p>
                )}
              </div>
            </div>
          );
        })}

        <button
          type="button"
          onClick={clearFilters}
          className="w-full rounded-2xl bg-slate-100 px-4 py-3 text-sm font-extrabold text-[#071c35]"
        >
          Clear Filters
        </button>
      </div>
    </>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[82px] max-w-7xl items-center justify-between px-5">
        <Link to="/" className="flex flex-col">
          <img
            src="/multiclout-logo.png"
            alt="Multiclout"
            className="h-11 w-auto object-contain"
          />
        </Link>

        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-3 text-sm font-extrabold text-[#071c35] sm:px-5"
          >
            <Home size={17} />
            Home
          </Link>

          <Link
            to="/blogs"
            className="hidden rounded-full bg-[#071c35] px-5 py-3 text-sm font-extrabold text-white sm:inline-flex"
          >
            Blogs
          </Link>
        </div>
      </div>
    </header>
  );
}

function JobCard({ job }) {
  return (
    <Link
      to={`/jobs/${job.slug}`}
      className="group block rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="flex gap-4">
        <img
          src={
            job.companyLogo
              ? `${API}${job.companyLogo}`
              : "https://placehold.co/90x90?text=Job"
          }
          alt={job.companyName}
          className="h-14 w-14 shrink-0 rounded-2xl object-cover ring-1 ring-slate-200"
        />

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="line-clamp-2 text-lg font-black text-[#071c35] group-hover:text-[#0b7c73] md:text-xl">
                {job.title}
              </h3>

              <p className="mt-1 truncate text-sm font-semibold text-slate-500">
                {job.companyName}
              </p>
            </div>

            <ChevronRight className="shrink-0 text-[#0b7c73]" />
          </div>

          <div className="mt-4 grid gap-2 text-sm font-semibold text-slate-600 md:grid-cols-3">
            <span className="inline-flex items-center gap-2">
              <MapPin size={16} className="text-[#0b7c73]" />
              {job.location}
            </span>

            <span className="inline-flex items-center gap-2">
              <IndianRupee size={16} className="text-[#0b7c73]" />
              {job.salary || "Not disclosed"}
            </span>

            <span className="inline-flex items-center gap-2">
              <CalendarDays size={16} className="text-[#0b7c73]" />
              {job.datePosted || "Today"}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <Badge>{job.workMode}</Badge>
            <Badge>{job.workType}</Badge>
            <Badge>{job.experience}</Badge>
            {job.department && <Badge>{job.department}</Badge>}
          </div>
        </div>
      </div>
    </Link>
  );
}

function Badge({ children }) {
  return (
    <span className="rounded-xl bg-slate-100 px-3 py-2 text-xs font-extrabold text-slate-600">
      {children}
    </span>
  );
}

export default Jobs;
