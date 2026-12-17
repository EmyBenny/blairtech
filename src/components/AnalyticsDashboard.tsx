import React, { useMemo, useState } from 'react';
import { ArrowUpDown, Download, Search, Check } from 'lucide-react';
import {
  ANALYTICS_SERIES,
  CONTENT_LEDGER,
  PLATFORM_STATS,
  PlatformKey,
  TimeframeKey,
} from '../data/portfolioData';

type SortField = 'impressions' | 'engagementRate' | 'saves' | 'linkClicks';

const TIMEFRAMES: TimeframeKey[] = ['30D', '90D', '1Y'];
const PLATFORMS: PlatformKey[] = ['All', 'Instagram', 'TikTok', 'YouTube', 'X & LinkedIn'];

export const AnalyticsDashboard: React.FC = () => {
  const [timeframe, setTimeframe] = useState<TimeframeKey>('90D');
  const [platform, setPlatform] = useState<PlatformKey>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortField>('impressions');
  const [sortAsc, setSortAsc] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [exportedCsv, setExportedCsv] = useState(false);

  const series = ANALYTICS_SERIES[timeframe];

  // Scale series cleanly when filtering to a single platform
  const platformMultiplier = useMemo(() => {
    if (platform === 'All') return 1;
    const found = PLATFORM_STATS.find((p) => p.platform === platform);
    return found ? found.shareOfTraffic / 100 : 0.25;
  }, [platform]);

  const chartPoints = useMemo(() => {
    const reachData = series.reach.map((val) => Math.round(val * platformMultiplier));
    const maxReach = Math.max(...reachData, 100);
    const width = 640;
    const height = 220;
    const padX = 28;
    const padY = 24;

    return reachData.map((val, index) => {
      const x =
        reachData.length === 1
          ? width / 2
          : padX + (index / (reachData.length - 1)) * (width - padX * 2);
      const y = height - padY - (val / maxReach) * (height - padY * 2);
      return {
        x,
        y,
        label: series.labels[index],
        reachK: val,
        engagement: series.engagement[index],
        conversions: Math.round(series.conversions[index] * platformMultiplier),
      };
    });
  }, [series, platformMultiplier]);

  const linePath = useMemo(() => {
    if (chartPoints.length === 0) return '';
    return chartPoints
      .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
      .join(' ');
  }, [chartPoints]);

  const areaPath = useMemo(() => {
    if (chartPoints.length === 0) return '';
    const first = chartPoints[0];
    const last = chartPoints[chartPoints.length - 1];
    return `${linePath} L ${last.x.toFixed(1)} 196 L ${first.x.toFixed(1)} 196 Z`;
  }, [linePath, chartPoints]);

  const filteredLedger = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CONTENT_LEDGER.filter((row) => {
      const matchesPlatform = platform === 'All' || row.platform === platform;
      const matchesQuery =
        q.length === 0 ||
        row.title.toLowerCase().includes(q) ||
        row.format.toLowerCase().includes(q) ||
        row.platform.toLowerCase().includes(q);
      return matchesPlatform && matchesQuery;
    }).sort((a, b) => {
      const diff = a[sortBy] - b[sortBy];
      return sortAsc ? diff : -diff;
    });
  }, [platform, searchQuery, sortBy, sortAsc]);

  const handleSort = (field: SortField) => {
    if (sortBy === field) {
      setSortAsc((prev) => !prev);
    } else {
      setSortBy(field);
      setSortAsc(false);
    }
  };

  const handleExportCsv = () => {
    const header = ['Title', 'Platform', 'Format', 'Published', 'Impressions', 'Engagement %', 'Saves', 'Link Clicks'];
    const rows = filteredLedger.map((r) => [
      `"${r.title.replace(/"/g, '""')}"`,
      r.platform,
      r.format,
      r.published,
      r.impressions,
      r.engagementRate,
      r.saves,
      r.linkClicks,
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `blair-tech-social-analytics-${timeframe.toLowerCase()}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setExportedCsv(true);
    setTimeout(() => setExportedCsv(false), 2500);
  };

  const activePoint = hoveredIdx !== null ? chartPoints[hoveredIdx] : chartPoints[chartPoints.length - 1];

  return (
    <section aria-labelledby="analytics-heading" className="space-y-10">
      {/* Header + Toolbar */}
      <div className="flex flex-col gap-6 border-b border-zinc-200 pb-8 lg:flex-row lg:items-end lg:justify-between dark:border-zinc-800">
        <div>
          <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
            Social Media Performance & Creator Telemetry
          </p>
          <h2
            id="analytics-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl dark:text-zinc-50 text-balance"
          >
            Audience Growth & Campaign Attribution
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Live cross-channel analytics tracking organic video retention, creator partnerships, and
            measurable web click-through conversion across four primary platforms.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {/* Timeframe Switcher */}
          <div
            role="group"
            aria-label="Analytics timeframe"
            className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 bg-zinc-100 p-1 dark:border-zinc-800 dark:bg-zinc-900"
          >
            {TIMEFRAMES.map((tf) => {
              const active = timeframe === tf;
              return (
                <button
                  key={tf}
                  type="button"
                  onClick={() => setTimeframe(tf)}
                  className={`min-h-[34px] rounded-lg px-3 py-1 font-mono text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-zinc-50'
                      : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50'
                  }`}
                >
                  {tf}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {exportedCsv ? (
              <>
                <Check className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                <span>CSV Exported</span>
              </>
            ) : (
              <>
                <Download className="h-3.5 w-3.5" />
                <span>Export CSV</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Platform Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter analytics by platform"
          className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-zinc-200 bg-zinc-100 p-1 dark:border-zinc-800 dark:bg-zinc-900"
        >
          {PLATFORMS.map((p) => {
            const active = platform === p;
            return (
              <button
                key={p}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setPlatform(p)}
                className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-zinc-950 shadow-xs dark:bg-zinc-800 dark:text-zinc-50'
                    : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50'
                }`}
              >
                {p}
              </button>
            );
          })}
        </div>

        <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
          Scope: {platform === 'All' ? 'All 4 Channels' : platform} · Window: {timeframe}
        </p>
      </div>

      {/* 4-Column KPI Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: 'Total Impressions',
            value: series.summary.totalReach,
            delta: series.summary.reachDelta,
          },
          {
            label: 'Avg. Engagement Rate',
            value: series.summary.avgEngagement,
            delta: series.summary.engagementDelta,
          },
          {
            label: 'Net Follower Growth',
            value: series.summary.netFollowers,
            delta: series.summary.followersDelta,
          },
          {
            label: 'Attributed Link Clicks',
            value: series.summary.attributedClicks,
            delta: series.summary.clicksDelta,
          },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/60"
          >
            <p className="text-xs text-zinc-500 dark:text-zinc-400">{kpi.label}</p>
            <p className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 tabular-nums dark:text-zinc-50">
              {kpi.value}
            </p>
            <p className="mt-1.5 font-mono text-xs text-blue-600 tabular-nums dark:text-blue-400">
              {kpi.delta}
            </p>
          </div>
        ))}
      </div>

      {/* Chart + Channel Breakdown Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Interactive Reach Curve */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 lg:col-span-2 dark:border-zinc-800 dark:bg-zinc-900/60">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
                Organic Reach & Engagement Velocity
              </h3>
              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                Hover over any interval to inspect reach (thousands) and engagement rate.
              </p>
            </div>
            {activePoint && (
              <div className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-right dark:border-zinc-800 dark:bg-zinc-950">
                <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  {activePoint.label} Snapshot
                </p>
                <p className="font-mono text-sm font-semibold text-zinc-950 tabular-nums dark:text-zinc-50">
                  {activePoint.reachK.toLocaleString()}K reach · {activePoint.engagement}% eng
                </p>
              </div>
            )}
          </div>

          <div className="mt-6 w-full overflow-hidden">
            <svg
              viewBox="0 0 640 220"
              className="h-56 w-full overflow-visible"
              role="img"
              aria-label="Organic reach trend chart"
            >
              <defs>
                <linearGradient id="reachGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563eb" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#2563eb" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Subtle Horizontal Grid Lines */}
              {[44, 95, 145, 196].map((yPos) => (
                <line
                  key={yPos}
                  x1="28"
                  y1={yPos}
                  x2="612"
                  y2={yPos}
                  className="stroke-zinc-200 dark:stroke-zinc-800"
                  strokeDasharray="3 3"
                  strokeWidth="1"
                />
              ))}

              {/* Area Fill */}
              <path d={areaPath} fill="url(#reachGradient)" />

              {/* Line Stroke */}
              <path
                d={linePath}
                fill="none"
                className="stroke-blue-600 dark:stroke-blue-400"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Interactive Data Points */}
              {chartPoints.map((pt, idx) => {
                const isActive =
                  hoveredIdx === idx || (hoveredIdx === null && idx === chartPoints.length - 1);
                return (
                  <g key={pt.label}>
                    <text
                      x={pt.x}
                      y={214}
                      textAnchor="middle"
                      className="fill-zinc-500 font-mono text-[11px] dark:fill-zinc-400"
                    >
                      {pt.label}
                    </text>

                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isActive ? 6 : 4}
                      className={
                        isActive
                          ? 'fill-blue-600 stroke-white stroke-2 dark:fill-blue-400 dark:stroke-zinc-950'
                          : 'fill-white stroke-blue-600 stroke-2 dark:fill-zinc-950 dark:stroke-blue-400'
                      }
                    />

                    {/* Generous invisible hit area for mouse/focus interaction */}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={22}
                      fill="transparent"
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                      onClick={() => setHoveredIdx(idx)}
                    />
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Channel Distribution */}
        <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/60">
          <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
            Channel Share & Followers
          </h3>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            Click any platform to isolate its metrics.
          </p>

          <div className="mt-6 space-y-5">
            {PLATFORM_STATS.map((item) => {
              const isSelected = platform === item.platform;
              return (
                <button
                  key={item.platform}
                  type="button"
                  onClick={() =>
                    setPlatform((prev) => (prev === item.platform ? 'All' : item.platform))
                  }
                  className={`block w-full rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-blue-600 bg-blue-600/5 dark:border-blue-400 dark:bg-blue-400/10'
                      : 'border-zinc-200 hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                      {item.platform}
                    </span>
                    <span className="font-mono text-xs font-medium text-zinc-900 tabular-nums dark:text-zinc-100">
                      {item.followers}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="font-mono">{item.handle}</span>
                    <span className="font-mono text-blue-600 tabular-nums dark:text-blue-400">
                      {item.growthPct} · {item.engagementRate} eng
                    </span>
                  </div>
                  <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                    <div
                      className="h-full rounded-full bg-zinc-950 dark:bg-zinc-100"
                      style={{ width: `${item.shareOfTraffic}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Top Performing Content Ledger Table */}
      <div className="rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/60">
        <div className="flex flex-col gap-4 border-b border-zinc-200 p-6 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800">
          <div>
            <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50">
              Top Performing Content Ledger
            </h3>
            <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
              Click column headers to sort by impressions, engagement, saves, or link clicks.
            </p>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search posts or format..."
              aria-label="Search content ledger"
              className="w-full rounded-lg border border-zinc-200 bg-zinc-50 py-2 pl-9 pr-3 text-xs text-zinc-950 placeholder:text-zinc-400 focus:border-blue-600 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-blue-400"
            />
          </div>
        </div>

        {filteredLedger.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
            <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
              No posts match “{searchQuery}”
            </p>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              Clear the search query or switch back to All Platforms to view the full ledger.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setPlatform('All');
              }}
              className="mt-4 rounded-lg border border-zinc-200 px-4 py-2 text-xs font-medium text-zinc-900 hover:bg-zinc-100 dark:border-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-200 text-xs font-medium text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                  <th className="px-6 py-3.5">Content Piece</th>
                  <th className="px-4 py-3.5">Platform · Format</th>
                  <th className="px-4 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => handleSort('impressions')}
                      className="inline-flex items-center gap-1 hover:text-zinc-950 dark:hover:text-zinc-50 cursor-pointer"
                    >
                      <span>Impressions</span>
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-4 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => handleSort('engagementRate')}
                      className="inline-flex items-center gap-1 hover:text-zinc-950 dark:hover:text-zinc-50 cursor-pointer"
                    >
                      <span>Eng. Rate</span>
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-4 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => handleSort('saves')}
                      className="inline-flex items-center gap-1 hover:text-zinc-950 dark:hover:text-zinc-50 cursor-pointer"
                    >
                      <span>Saves</span>
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-6 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => handleSort('linkClicks')}
                      className="inline-flex items-center gap-1 hover:text-zinc-950 dark:hover:text-zinc-50 cursor-pointer"
                    >
                      <span>Link Clicks</span>
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
                {filteredLedger.map((row) => (
                  <tr
                    key={row.id}
                    className="transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-900"
                  >
                    <td className="px-6 py-3.5 font-medium text-zinc-950 dark:text-zinc-100">
                      <div>{row.title}</div>
                      <div className="mt-0.5 font-mono text-[11px] font-normal text-zinc-500 dark:text-zinc-400">
                        {row.published}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-zinc-600 dark:text-zinc-400 whitespace-nowrap">
                      {row.platform} · {row.format}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono text-xs text-zinc-900 tabular-nums dark:text-zinc-100">
                      {row.impressions.toLocaleString()}
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono text-xs font-medium text-blue-600 tabular-nums dark:text-blue-400">
                      {row.engagementRate.toFixed(1)}%
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono text-xs text-zinc-700 tabular-nums dark:text-zinc-300">
                      {row.saves.toLocaleString()}
                    </td>
                    <td className="px-6 py-3.5 text-right font-mono text-xs text-zinc-900 tabular-nums dark:text-zinc-100">
                      {row.linkClicks.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};
