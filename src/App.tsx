import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  FileText,
  GitFork,
  Mail,
  Star,
  X,
} from 'lucide-react';
import { PROFILE, type FeaturedRepo, type StackCategory } from './data/profile';
import rawReadme from '../README.md?raw';

interface GitHubUser {
  public_repos: number;
  followers: number;
  following: number;
  avatar_url: string;
  html_url: string;
  location: string | null;
}

interface GitHubRepoMeta {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  pushed_at: string;
  homepage: string | null;
  html_url: string;
  topics?: string[];
}

const STACK_FILTERS: { id: StackCategory; label: string }[] = [
  { id: 'all', label: `All (${PROFILE.techStack.length})` },
  { id: 'languages', label: 'Languages' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend & Data' },
  { id: 'tooling', label: 'Tooling' },
];

function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default function App() {
  const [viewMode, setViewMode] = useState<'profile' | 'markdown'>('profile');
  const [stackFilter, setStackFilter] = useState<StackCategory>('all');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedReadme, setCopiedReadme] = useState(false);
  const [selectedRepo, setSelectedRepo] = useState<{
    base: FeaturedRepo;
    meta?: GitHubRepoMeta;
  } | null>(null);

  const [ghUser, setGhUser] = useState<GitHubUser | null>(null);
  const [repoMap, setRepoMap] = useState<Record<string, GitHubRepoMeta>>({});
  const [ghLoading, setGhLoading] = useState(true);
  const [ghError, setGhError] = useState(false);
  const [failedStatsImages, setFailedStatsImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let active = true;

    async function loadGitHubData() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PROFILE.username}`),
          fetch(`https://api.github.com/users/${PROFILE.username}/repos?per_page=100&sort=pushed`),
        ]);

        if (!active) return;

        if (userRes.ok) {
          const userData = (await userRes.json()) as GitHubUser;
          setGhUser(userData);
        } else {
          setGhError(true);
        }

        if (reposRes.ok) {
          const reposData = (await reposRes.json()) as GitHubRepoMeta[];
          const mapped: Record<string, GitHubRepoMeta> = {};
          for (const repo of reposData) {
            mapped[repo.name.toLowerCase()] = repo;
          }
          setRepoMap(mapped);
        } else {
          setGhError(true);
        }
      } catch {
        if (active) setGhError(true);
      } finally {
        if (active) setGhLoading(false);
      }
    }

    void loadGitHubData();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!selectedRepo) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setSelectedRepo(null);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedRepo]);

  const filteredStack = useMemo(() => {
    if (stackFilter === 'all') return PROFILE.techStack;
    return PROFILE.techStack.filter((item) => item.category === stackFilter);
  }, [stackFilter]);

  const readmeLineCount = useMemo(() => rawReadme.split('\n').length, []);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }

  async function handleCopyReadme() {
    try {
      await navigator.clipboard.writeText(rawReadme);
      setCopiedReadme(true);
      window.setTimeout(() => setCopiedReadme(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  }

  function handleDownloadReadme() {
    const blob = new Blob([rawReadme], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'README.md';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#09090B]">
      {/* 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-[#FAFAFA]/95 backdrop-blur-sm border-b border-zinc-200">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-zinc-950 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
          >
            {PROFILE.name}
          </a>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-600"
          >
            <a
              href="#about"
              onClick={() => setViewMode('profile')}
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              About
            </a>
            <a
              href="#projects"
              onClick={() => setViewMode('profile')}
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Projects
            </a>
            <a
              href="#stack"
              onClick={() => setViewMode('profile')}
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Tech Stack
            </a>
            <a
              href="#learning"
              onClick={() => setViewMode('profile')}
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Learning
            </a>
            <a
              href="#connect"
              onClick={() => setViewMode('profile')}
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Connect
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              Contact Me
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="max-w-[1200px] mx-auto px-6 py-12 lg:py-16">
        {/* View Switcher & Repository Origin Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-zinc-200">
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-600">
            <span className="font-mono text-zinc-900 font-medium">Kerob-Gebru/Kerob-Gebru</span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE.location}</span>
            <span aria-hidden="true">·</span>
            <span>{PROFILE.availability}</span>
          </div>

          <div
            role="tablist"
            aria-label="Profile presentation mode"
            className="inline-flex items-center gap-1 p-1 bg-zinc-200/70 rounded-lg"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'profile'}
              onClick={() => setViewMode('profile')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'profile'
                  ? 'bg-white text-zinc-950 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
              Profile View
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'markdown'}
              onClick={() => setViewMode('markdown')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'markdown'
                  ? 'bg-white text-zinc-950 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              Upgraded README.md
            </button>
          </div>
        </div>

        {viewMode === 'markdown' ? (
          <section aria-label="Upgraded README.md source" className="pt-10">
            <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b border-zinc-200 bg-zinc-50">
                <div className="flex items-center gap-2 text-sm text-zinc-700">
                  <span className="font-mono font-medium text-zinc-950">README.md</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-xs text-zinc-500 tabular-nums">
                    {readmeLineCount} lines
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="text-xs text-zinc-500">Ready for GitHub</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleDownloadReadme}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-800 bg-white border border-zinc-200 rounded-lg hover:bg-zinc-50 transition-colors whitespace-nowrap shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    Download README.md
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyReadme}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0"
                  >
                    {copiedReadme ? (
                      <>
                        <Check className="w-3.5 h-3.5" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        Copy Markdown
                      </>
                    )}
                  </button>
                </div>
              </div>
              <pre className="p-6 overflow-x-auto text-xs leading-relaxed text-zinc-800 font-mono">
                <code>{rawReadme}</code>
              </pre>
            </div>
          </section>
        ) : (
          <>
            {/* Hero Split */}
            <section className="pt-10 pb-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                <div className="lg:col-span-7 flex flex-col justify-between gap-8">
                  <div className="space-y-5">
                    <p className="text-sm font-medium text-blue-600">
                      {PROFILE.role} · {PROFILE.location}
                    </p>
                    <h1
                      className="font-display font-bold tracking-tight text-zinc-950 leading-[1.08]"
                      style={{
                        fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
                        textWrap: 'balance',
                      }}
                    >
                      {PROFILE.headline}
                    </h1>
                    <p className="text-base leading-relaxed text-zinc-600 max-w-[64ch]">
                      {PROFILE.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={PROFILE.portfolioUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-zinc-950 rounded-lg hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0"
                    >
                      Live 3D Portfolio
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-zinc-800 bg-white border border-zinc-200 rounded-lg hover:bg-zinc-50 transition-colors whitespace-nowrap shrink-0"
                    >
                      GitHub Profile
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-zinc-800 bg-white border border-zinc-200 rounded-lg hover:bg-zinc-50 transition-colors whitespace-nowrap shrink-0"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-4 h-4 text-blue-600" aria-hidden="true" />
                          Email Copied
                        </>
                      ) : (
                        <>
                          <Mail className="w-4 h-4" aria-hidden="true" />
                          Copy Email
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Right Column Summary Card */}
                <aside className="lg:col-span-5 bg-white border border-zinc-200 rounded-xl p-6 lg:p-7 flex flex-col justify-between gap-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="font-display text-base font-semibold text-zinc-950">
                        Developer Overview
                      </h2>
                      <p className="text-xs text-zinc-500 mt-1">
                        Adama Science and Technology University (ASTU)
                      </p>
                    </div>
                    {ghUser?.avatar_url && (
                      <img
                        src={ghUser.avatar_url}
                        alt="Kerob Gebru GitHub avatar"
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 rounded-lg border border-zinc-200 object-cover shrink-0"
                      />
                    )}
                  </div>

                  <dl className="grid grid-cols-1 gap-4 text-sm border-t border-zinc-100 pt-5">
                    <div>
                      <dt className="text-xs font-medium text-zinc-500">Flagship Production App</dt>
                      <dd className="text-zinc-900 mt-1">
                        Coffee Business Manager (Multi-tenant ERP)
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-zinc-500">Core Architecture</dt>
                      <dd className="text-zinc-900 mt-1">
                        Next.js · NestJS · TypeScript · PostgreSQL · Drizzle
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-medium text-zinc-500">Ask Me About</dt>
                      <dd className="text-zinc-700 mt-1">
                        Next.js architecture, NestJS APIs, Drizzle/Prisma modeling, and full-stack product delivery
                      </dd>
                    </div>
                  </dl>
                </aside>
              </div>

              {/* 4-Column Summary Strip below Hero Split */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
                <div className="bg-white border border-zinc-200 rounded-xl p-5">
                  <p className="text-xs text-zinc-500">Location</p>
                  <p className="font-display text-base font-semibold text-zinc-950 mt-1">
                    Addis Ababa, ET
                  </p>
                </div>
                <div className="bg-white border border-zinc-200 rounded-xl p-5">
                  <p className="text-xs text-zinc-500">Core Technologies</p>
                  <p className="font-display text-base font-semibold text-zinc-950 mt-1 tabular-nums">
                    {PROFILE.techStack.length} Stack Tools
                  </p>
                </div>
                <div className="bg-white border border-zinc-200 rounded-xl p-5">
                  <p className="text-xs text-zinc-500">Featured Works</p>
                  <p className="font-display text-base font-semibold text-zinc-950 mt-1 tabular-nums">
                    {PROFILE.featuredProjects.length} Repositories
                  </p>
                </div>
                <div className="bg-white border border-zinc-200 rounded-xl p-5">
                  <p className="text-xs text-zinc-500">GitHub Public Repos</p>
                  <p className="font-display text-base font-semibold text-zinc-950 mt-1 tabular-nums">
                    {ghLoading
                      ? 'Loading...'
                      : ghUser
                        ? `${ghUser.public_repos} Public`
                        : '16 Public'}
                  </p>
                </div>
              </div>
            </section>

            {/* About Me Section */}
            <section id="about" className="py-12 border-t border-zinc-200">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950">
                    About Me
                  </h2>
                  <p className="text-sm text-zinc-600 mt-1">
                    Engineering focus, academic foundation, and current areas of exploration
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {PROFILE.aboutPoints.map((point) => (
                  <article
                    key={point.index}
                    className="bg-white border border-zinc-200 rounded-xl p-6 flex flex-col gap-3"
                  >
                    <div className="text-xs font-mono text-blue-600 font-medium tabular-nums">
                      {point.index}
                    </div>
                    <h3 className="font-display text-base font-semibold text-zinc-950">
                      {point.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-zinc-600">{point.description}</p>
                  </article>
                ))}
              </div>
            </section>

            {/* Featured Projects Section */}
            <section id="projects" className="py-12 border-t border-zinc-200">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950">
                    Featured Projects
                  </h2>
                  <p className="text-sm text-zinc-600 mt-1">
                    Recent repositories and live deployments from github.com/Kerob-Gebru
                  </p>
                </div>
                <a
                  href={`${PROFILE.githubUrl}?tab=repositories`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                >
                  View all repositories
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {PROFILE.featuredProjects.map((project) => {
                  const meta = repoMap[project.name.toLowerCase()];
                  const liveHref = meta?.homepage || project.liveUrl;
                  return (
                    <article
                      key={project.name}
                      className="bg-white border border-zinc-200 rounded-xl p-6 flex flex-col justify-between gap-5 hover:border-zinc-300 transition-colors"
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="text-xs text-zinc-500">{project.stack}</p>
                            <h3 className="font-display text-lg font-semibold text-zinc-950 mt-1 break-words">
                              {project.displayName}
                            </h3>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            {liveHref && (
                              <a
                                href={liveHref}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={`Open live app for ${project.displayName}`}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-blue-600 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-colors whitespace-nowrap shrink-0"
                              >
                                Live
                                <ExternalLink className="w-3 h-3" aria-hidden="true" />
                              </a>
                            )}
                            <a
                              href={meta?.html_url ?? project.url}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`Open ${project.displayName} on GitHub`}
                              className="p-2 text-zinc-500 hover:text-zinc-950 border border-zinc-200 rounded-lg hover:bg-zinc-50 transition-colors shrink-0"
                            >
                              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                            </a>
                          </div>
                        </div>

                        <p className="text-sm leading-relaxed text-zinc-600">
                          {meta?.description || project.summary}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-zinc-100">
                        <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500 tabular-nums">
                          <span>{meta?.language ?? 'Repository'}</span>
                          {meta && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="inline-flex items-center gap-1">
                                <Star className="w-3.5 h-3.5" aria-hidden="true" />
                                {meta.stargazers_count}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="inline-flex items-center gap-1">
                                <GitFork className="w-3.5 h-3.5" aria-hidden="true" />
                                {meta.forks_count}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>Updated {formatDate(meta.pushed_at || meta.updated_at)}</span>
                            </>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedRepo({ base: project, meta })}
                          className="text-xs font-medium text-blue-600 hover:text-blue-700 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                        >
                          Inspect Details
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            {/* Tech Stack Section */}
            <section id="stack" className="py-12 border-t border-zinc-200">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950">
                    Tech Stack
                  </h2>
                  <p className="text-sm text-zinc-600 mt-1">
                    Languages, frontend frameworks, backend/ORMs, and developer tooling
                  </p>
                </div>

                <div
                  role="group"
                  aria-label="Filter tech stack by category"
                  className="inline-flex flex-wrap items-center gap-1 p-1 bg-zinc-200/70 rounded-lg self-start"
                >
                  {STACK_FILTERS.map((filter) => (
                    <button
                      key={filter.id}
                      type="button"
                      onClick={() => setStackFilter(filter.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        stackFilter === filter.id
                          ? 'bg-white text-zinc-950 shadow-xs'
                          : 'text-zinc-600 hover:text-zinc-950'
                      }`}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {filteredStack.map((item) => (
                  <div
                    key={item.name}
                    className="bg-white border border-zinc-200 rounded-xl p-5 flex flex-col justify-between gap-3"
                  >
                    <div>
                      <p className="text-xs text-zinc-500">{item.categoryLabel}</p>
                      <h3 className="font-display text-base font-semibold text-zinc-950 mt-1">
                        {item.name}
                      </h3>
                    </div>
                    <p className="text-xs leading-relaxed text-zinc-600">{item.role}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* GitHub Stats Section */}
            <section className="py-12 border-t border-zinc-200">
              <div className="mb-8">
                <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950">
                  GitHub Analytics
                </h2>
                <p className="text-sm text-zinc-600 mt-1">
                  Contribution cards and top languages configured in the upgraded README.md
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {PROFILE.statsCards.map((card) => {
                  const hasFailed = failedStatsImages[card.id];
                  return (
                    <div
                      key={card.id}
                      className="bg-white border border-zinc-200 rounded-xl p-5 flex flex-col justify-between gap-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-sm font-semibold text-zinc-950">
                          {card.title}
                        </h3>
                        <a
                          href={PROFILE.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs text-zinc-500 hover:text-zinc-950 inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                        >
                          GitHub
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>

                      {!hasFailed ? (
                        <div className="rounded-lg overflow-hidden bg-[#1a1b27] border border-zinc-200">
                          <img
                            src={card.src}
                            alt={card.alt}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedStatsImages((prev) => ({ ...prev, [card.id]: true }))
                            }
                            className="w-full h-auto object-contain"
                          />
                        </div>
                      ) : (
                        <div className="rounded-lg bg-zinc-50 border border-zinc-200 p-5 text-xs text-zinc-600 space-y-2">
                          <p className="font-medium text-zinc-900">
                            External badge host unavailable
                          </p>
                          <p>
                            {ghUser && !ghError
                              ? `Live GitHub profile shows ${ghUser.public_repos} public repositories and ${ghUser.followers} followers.`
                              : `Visit github.com/${PROFILE.username} directly to view live contribution graphs.`}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Currently Learning Section */}
            <section id="learning" className="py-12 border-t border-zinc-200">
              <div className="mb-8">
                <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950">
                  Currently Exploring
                </h2>
                <p className="text-sm text-zinc-600 mt-1">
                  Active exploration areas in AI systems, machine intelligence, and mobile software
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {PROFILE.currentlyLearning.map((topic) => (
                  <div
                    key={topic.title}
                    className="bg-white border border-zinc-200 rounded-xl p-5"
                  >
                    <p className="text-xs text-zinc-500">{topic.domain}</p>
                    <h3 className="font-display text-base font-semibold text-zinc-950 mt-1">
                      {topic.title}
                    </h3>
                  </div>
                ))}
              </div>
            </section>

            {/* Connect Section */}
            <section id="connect" className="py-12 border-t border-zinc-200">
              <div className="bg-white border border-zinc-200 rounded-xl p-8 lg:p-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-5 space-y-3">
                    <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-950">
                      Connect With Me
                    </h2>
                    <p className="text-sm leading-relaxed text-zinc-600">
                      {PROFILE.collaborationNote}
                    </p>
                  </div>

                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {PROFILE.connectLinks.map((link) => (
                      <a
                        key={link.label}
                        href={link.url}
                        target={link.url.startsWith('mailto:') ? undefined : '_blank'}
                        rel={link.url.startsWith('mailto:') ? undefined : 'noreferrer'}
                        className="flex items-center justify-between gap-4 p-4 bg-[#FAFAFA] border border-zinc-200 rounded-lg hover:border-zinc-400 transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="text-xs text-zinc-500">{link.label}</p>
                          <p className="text-sm font-medium text-zinc-950 truncate mt-0.5">
                            {link.handle}
                          </p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-zinc-500 shrink-0" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-zinc-200 bg-white">
        <div className="max-w-[1200px] mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            {PROFILE.name} ·{' '}
            <a
              href={`${PROFILE.githubUrl}/${PROFILE.username}`}
              target="_blank"
              rel="noreferrer"
              className="text-zinc-800 hover:underline underline-offset-4"
            >
              Kerob-Gebru/Kerob-Gebru
            </a>
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setViewMode(viewMode === 'profile' ? 'markdown' : 'profile')}
              className="text-zinc-700 hover:text-zinc-950 hover:underline underline-offset-4"
            >
              {viewMode === 'profile' ? 'View Upgraded README.md' : 'Back to Profile View'}
            </button>
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-zinc-700 hover:text-zinc-950 hover:underline underline-offset-4"
            >
              {PROFILE.email}
            </a>
          </div>
        </div>
      </footer>

      {/* Repository Detail Modal */}
      {selectedRepo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="repo-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4"
          onClick={() => setSelectedRepo(null)}
        >
          <div
            className="w-full max-w-lg bg-white border border-zinc-200 rounded-xl p-6 space-y-5 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs text-zinc-500">{selectedRepo.base.stack}</p>
                <h3
                  id="repo-modal-title"
                  className="font-display text-xl font-bold text-zinc-950 mt-0.5 break-words"
                >
                  {selectedRepo.base.displayName}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSelectedRepo(null)}
                className="p-2 text-zinc-500 hover:text-zinc-950 border border-zinc-200 rounded-lg hover:bg-zinc-50"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <p className="text-sm leading-relaxed text-zinc-600">
              {selectedRepo.meta?.description || selectedRepo.base.summary}
            </p>

            <dl className="grid grid-cols-2 gap-4 py-4 border-y border-zinc-100 text-sm">
              <div>
                <dt className="text-xs text-zinc-500">Primary Language</dt>
                <dd className="font-medium text-zinc-950 mt-0.5">
                  {selectedRepo.meta?.language ?? 'See repository'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-500">Last Pushed</dt>
                <dd className="font-medium text-zinc-950 mt-0.5 tabular-nums">
                  {selectedRepo.meta?.pushed_at || selectedRepo.meta?.updated_at
                    ? formatDate(selectedRepo.meta.pushed_at || selectedRepo.meta.updated_at)
                    : 'GitHub'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-500">Stars</dt>
                <dd className="font-medium text-zinc-950 mt-0.5 tabular-nums">
                  {selectedRepo.meta ? selectedRepo.meta.stargazers_count : '—'}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-zinc-500">Forks</dt>
                <dd className="font-medium text-zinc-950 mt-0.5 tabular-nums">
                  {selectedRepo.meta ? selectedRepo.meta.forks_count : '—'}
                </dd>
              </div>
            </dl>

            <div className="flex items-center justify-end gap-3">
              {(selectedRepo.meta?.homepage || selectedRepo.base.liveUrl) && (
                <a
                  href={selectedRepo.meta?.homepage || selectedRepo.base.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-zinc-800 bg-white border border-zinc-200 rounded-lg hover:bg-zinc-50 whitespace-nowrap shrink-0"
                >
                  Live App
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              <a
                href={selectedRepo.meta?.html_url ?? selectedRepo.base.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 whitespace-nowrap shrink-0"
              >
                Open Repository
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
