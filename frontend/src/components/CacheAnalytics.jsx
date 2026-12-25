
import { useCallback, useEffect, useState } from "react";
import {
  Activity,
  Database,
  Gauge,
  RefreshCw,
  TrendingUp,
  Zap,
} from "lucide-react";

import { getCacheStats } from "../services/cacheService";

export default function CacheAnalytics({ expanded = false }) {
  const [stats, setStats] = useState({
    totalRequests: 0,
    cacheHits: 0,
    cacheMisses: 0,
    cacheEvictions: 0,
    hitRatio: 0,
  });

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const loadStats = useCallback(async (manual = false) => {
    try {
      if (manual) setRefreshing(true);

      const data = await getCacheStats();

      setStats({
        totalRequests: data.totalRequests ?? 0,
        cacheHits: data.cacheHits ?? 0,
        cacheMisses: data.cacheMisses ?? 0,
        cacheEvictions: data.cacheEvictions ?? 0,
        hitRatio: data.hitRatio ?? 0,
      });

      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load cache statistics. Check the backend."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadStats();

    const interval = setInterval(() => {
      loadStats();
    }, 3000);

    return () => clearInterval(interval);
  }, [loadStats]);

  const cards = [
    {
      title: "Total Requests",
      value: stats.totalRequests,
      icon: Activity,
      color: "text-blue-600",
      bg: "bg-blue-50",
      description: "Total cache lookups",
    },
    {
      title: "Cache Hits",
      value: stats.cacheHits,
      icon: Zap,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      description: "Served from Redis",
    },
    {
      title: "Cache Misses",
      value: stats.cacheMisses,
      icon: Database,
      color: "text-amber-600",
      bg: "bg-amber-50",
      description: "Fetched from repository",
    },
    {
      title: "Cache Evictions",
      value: stats.cacheEvictions,
      icon: RefreshCw,
      color: "text-purple-600",
      bg: "bg-purple-50",
      description: "Entries removed",
    },
  ];

  if (loading) {
    return (
      <section className="w-full min-w-0 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <RefreshCw size={18} className="animate-spin text-indigo-600" />
          <p className="text-sm text-slate-500">
            Loading Redis cache analytics...
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full min-w-0 space-y-6">

      {/* HEADER */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold tracking-tight text-slate-900">
              Redis Cache Analytics
            </h2>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Live
            </span>
          </div>

          <p className="mt-1 text-sm text-slate-500">
            Monitor cache performance and Redis activity.
          </p>
        </div>

        <button
          onClick={() => loadStats(true)}
          disabled={refreshing}
          className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-50 sm:self-auto"
        >
          <RefreshCw
            size={16}
            className={refreshing ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {/* ERROR */}
      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          {error}
        </div>
      )}

      {/* METRIC CARDS */}
      <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-500">
                    {card.title}
                  </p>

                  <h3 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
                    {card.value.toLocaleString("en-IN")}
                  </h3>

                  <p className="mt-2 text-xs text-slate-400">
                    {card.description}
                  </p>
                </div>

                <div className={`shrink-0 rounded-xl p-3 ${card.bg}`}>
                  <Icon className={card.color} size={22} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* HIT RATIO */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Cache Hit Ratio
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Percentage of product lookups served directly from Redis.
            </p>
          </div>

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50">
            <Gauge className="text-emerald-600" size={23} />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-3">
          <span className="text-4xl font-bold tracking-tight text-emerald-600">
            {stats.hitRatio.toFixed(2)}%
          </span>

          <span className="text-sm text-slate-500">
            {stats.cacheHits} hits out of {stats.totalRequests} requests
          </span>
        </div>

        <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all duration-700"
            style={{
              width: `${Math.min(100, Math.max(0, stats.hitRatio))}%`,
            }}
          />
        </div>

        <div className="mt-3 flex justify-between text-xs text-slate-400">
          <span>0%</span>
          <span>100%</span>
        </div>
      </div>

      {/* EXPANDED DETAILS */}
      {expanded && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-blue-50 p-3">
                <TrendingUp className="text-blue-600" size={22} />
              </div>

              <div>
                <h3 className="font-bold text-slate-900">
                  Cache Performance
                </h3>

                <p className="text-sm text-slate-500">
                  Request statistics
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Total requests</span>
                <span className="font-bold text-slate-900">
                  {stats.totalRequests}
                </span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Successful cache hits</span>
                <span className="font-bold text-emerald-600">
                  {stats.cacheHits}
                </span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Cache misses</span>
                <span className="font-bold text-amber-600">
                  {stats.cacheMisses}
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-purple-50 p-3">
                <Database className="text-purple-600" size={22} />
              </div>

              <div>
                <h3 className="font-bold text-slate-900">
                  Cache Activity
                </h3>

                <p className="text-sm text-slate-500">
                  Redis cache operations
                </p>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-sm text-slate-500">
                Cached entries removed
              </p>

              <p className="mt-2 text-4xl font-bold text-slate-900">
                {stats.cacheEvictions}
              </p>

              <p className="mt-2 text-xs text-slate-400">
                Includes product entries removed during updates and deletions.
              </p>
            </div>
          </div>
        </div>
      )}

      <p className="text-xs text-slate-400">
        Automatically refreshed every 3 seconds. Metrics reset when the
        backend restarts.
      </p>
    </section>
  );
}
