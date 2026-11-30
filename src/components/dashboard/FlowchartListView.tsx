import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  PlusCircle,
  FolderKanban,
  Workflow,
  Copy,
  Trash2,
  Download,
  Layers,
  History,
  Plus,
  Clock,
  MoreVertical,
  ExternalLink,
  Sun,
  Moon,
} from 'lucide-react';
import type { FlowchartProject } from '../../types/project';
import { compileFlowToSchema } from '../../utils/schemaCompiler';
import type { ThemeMode, ResolvedTheme } from '../../hooks/useTheme';

interface FlowchartListViewProps {
  projects: FlowchartProject[];
  activeProjectId: string;
  onOpenProject: (id: string) => void;
  onCreateNew: () => void;
  onDuplicateProject: (id: string) => void;
  onDeleteProject: (id: string) => void;
  onOpenVersionHistory?: (project: FlowchartProject) => void;
  isServerConnected?: boolean;
  onNavigateToStudio?: () => void;
  onNavigateToGroups?: () => void;
  activeProjectTitle?: string;
  theme?: ThemeMode;
  resolvedTheme?: ResolvedTheme;
  onCycleTheme?: () => void;
}

export const FlowchartListView: React.FC<FlowchartListViewProps> = ({
  projects,
  activeProjectId,
  onOpenProject,
  onCreateNew,
  onDuplicateProject,
  onDeleteProject,
  onOpenVersionHistory,
  isServerConnected = false,
  onNavigateToStudio,
  onNavigateToGroups,
  activeProjectTitle,
  theme,
  resolvedTheme,
  onCycleTheme,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  // Close the card menu on any outside click.
  useEffect(() => {
    if (!openMenuId) return;
    const close = () => setOpenMenuId(null);
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, [openMenuId]);

  // Filtered projects
  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchQuery =
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (p.titleBn && p.titleBn.toLowerCase().includes(searchQuery.toLowerCase())) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchStatus =
        statusFilter === 'all' || p.status === statusFilter;

      return matchQuery && matchStatus;
    });
  }, [projects, searchQuery, statusFilter]);

  // Aggregate statistics
  const stats = useMemo(() => {
    const total = projects.length;
    const published = projects.filter((p) => p.status === 'published').length;
    const totalNodes = projects.reduce((acc, p) => acc + p.nodes.length, 0);
    const totalQuestions = projects.reduce(
      (acc, p) => acc + p.nodes.filter((n) => n.type === 'question').length,
      0
    );
    return { total, published, totalNodes, totalQuestions };
  }, [projects]);

  // Export JSON helper
  const handleQuickExport = (e: React.MouseEvent, p: FlowchartProject) => {
    e.stopPropagation();
    const schema = compileFlowToSchema(p.nodes, p.edges, p.groupMeta);
    const jsonStr = JSON.stringify(schema, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${p.title.toLowerCase().replace(/[^a-z0-9]/g, '_')}_schema.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Stable per-survey accent so tiles are easy to tell apart at a glance.
  const accentFor = (id: string) => {
    const palette = ['#10b981', '#0ea5e9', '#6366f1', '#f59e0b', '#ec4899', '#14b8a6'];
    let h = 0;
    for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    return palette[h % palette.length];
  };

  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return Number.isNaN(date.getTime())
      ? '—'
      : date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const runMenuAction = (e: React.MouseEvent, action: () => void) => {
    e.stopPropagation();
    setOpenMenuId(null);
    action();
  };

  return (
    <div className="flowchart-dashboard-container">
      {/* Dashboard Header Banner */}
      <div className="dashboard-header-banner">
        <div className="dashboard-title-area">
          <div className="dashboard-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
              <FolderKanban size={16} className="text-emerald" />
              <span>ADMIN WORKSPACE</span>
            </span>
            <span style={{ opacity: 0.4 }}>•</span>
            {isServerConnected ? (
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  color: '#10b981',
                  fontWeight: 600,
                  fontSize: '11px',
                }}
              >
                <span
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    backgroundColor: '#10b981',
                    boxShadow: '0 0 6px rgba(16, 185, 129, 0.6)',
                  }}
                />
                NestJS Backend Connected
              </span>
            ) : (
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  color: '#f59e0b',
                  fontWeight: 600,
                  fontSize: '11px',
                }}
              >
                <span
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    backgroundColor: '#f59e0b',
                  }}
                />
                Local Mode (NestJS Offline)
              </span>
            )}
          </div>
          <h1 className="dashboard-main-title">Survey Forms Directory</h1>
          <p className="dashboard-subtitle">
            Manage, duplicate, and design dynamic KYC forms for facilitator mobile apps.
          </p>
        </div>

        <div className="dashboard-header-actions" style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          {/* Top Navigation Tabs */}
          <div className="dashboard-nav-tabs" style={{ display: 'inline-flex', alignItems: 'center', background: 'var(--bg-surface-elevated, #1e293b)', padding: '3px', borderRadius: '8px', border: '1px solid var(--border-default, #334155)' }}>
            <button
              type="button"
              className="dashboard-nav-tab is-active"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 12px',
                borderRadius: '6px',
                border: 'none',
                background: 'var(--bg-surface, #0f172a)',
                color: 'var(--text-primary, #f8fafc)',
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'default',
              }}
            >
              <FolderKanban size={14} className="text-emerald" />
              <span>Forms</span>
            </button>
            {onNavigateToGroups && (
              <button
                type="button"
                className="dashboard-nav-tab"
                onClick={onNavigateToGroups}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 12px',
                  borderRadius: '6px',
                  border: 'none',
                  background: 'transparent',
                  color: 'var(--text-secondary, #94a3b8)',
                  fontSize: '12px',
                  fontWeight: 500,
                  cursor: 'pointer',
                  transition: 'all 0.15s ease',
                }}
              >
                <Layers size={14} />
                <span>Question Groups</span>
              </button>
            )}
          </div>

          {onNavigateToStudio && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onNavigateToStudio}
              title={`Open Form Studio (${activeProjectTitle || 'Current Project'})`}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              <Workflow size={15} />
              <span>Form Studio →</span>
            </button>
          )}

          {onCycleTheme && (
            <button
              type="button"
              className="header-icon-btn"
              onClick={onCycleTheme}
              title={`Theme: ${(theme || 'system').toUpperCase()} (${resolvedTheme === 'light' ? 'Light' : 'Dark'})`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                border: '1px solid var(--border-default, #334155)',
                background: 'var(--bg-surface-elevated, #1e293b)',
                color: 'var(--text-primary, #f8fafc)',
                cursor: 'pointer',
              }}
            >
              {resolvedTheme === 'light' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          )}

          <button
            className="btn btn-primary create-hero-btn"
            onClick={onCreateNew}
          >
            <PlusCircle size={18} />
            <span>Create New Form</span>
          </button>
        </div>
      </div>

      {/* KPI Stats Bar */}
      <div className="dashboard-stats-grid">
        <div className="stat-card">
          <div className="stat-value">{stats.total}</div>
          <div className="stat-label">Total Forms</div>
        </div>
        <div className="stat-card">
          <div className="stat-value text-emerald">{stats.published}</div>
          <div className="stat-label">Published / Live</div>
        </div>
        <div className="stat-card">
          <div className="stat-value text-cyan">{stats.totalQuestions}</div>
          <div className="stat-label">Mapped Questions</div>
        </div>
        <div className="stat-card">
          <div className="stat-value text-amber">{stats.totalNodes}</div>
          <div className="stat-label">Flow Logic Nodes</div>
        </div>
      </div>

      {/* Controls Bar: Search & Status Filters */}
      <div className="dashboard-filter-bar">
        <div className="search-input-wrap">
          <Search size={16} className="search-icon" />
          <input
            type="text"
            className="dashboard-search-input"
            placeholder="Search forms by name, Bengali title, or keyword..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button
              className="clear-search-btn"
              onClick={() => setSearchQuery('')}
            >
              ×
            </button>
          )}
        </div>

        <div className="filter-pill-group">
          <button
            className={`filter-pill ${statusFilter === 'all' ? 'is-active' : ''}`}
            onClick={() => setStatusFilter('all')}
          >
            All ({projects.length})
          </button>
          <button
            className={`filter-pill ${statusFilter === 'published' ? 'is-active' : ''
              }`}
            onClick={() => setStatusFilter('published')}
          >
            Published ({projects.filter((p) => p.status === 'published').length})
          </button>
          <button
            className={`filter-pill ${statusFilter === 'draft' ? 'is-active' : ''
              }`}
            onClick={() => setStatusFilter('draft')}
          >
            Drafts ({projects.filter((p) => p.status === 'draft').length})
          </button>
        </div>
      </div>

      {/* Survey tiles: each cover is a tiny canvas sketch in the survey's accent colour */}
      <div className="survey-tile-grid">
        {projects.length === 0 && (
          <button className="survey-tile survey-tile-create" onClick={onCreateNew}>
            <div className="survey-tile-cover">
              <span className="survey-tile-create-icon">
                <Plus size={28} />
              </span>
            </div>
            <div className="survey-tile-body">
              <div className="survey-tile-title">Create new survey</div>
              <div className="survey-tile-sub">Start from a blank form</div>
            </div>
          </button>
        )}

        {filteredProjects.map((p) => {
          const questionCount = p.nodes.filter((n) => n.type === 'question').length;
          const groupCount = p.groupMeta?.totalGroups || 1;

          return (
            <div
              key={p.id}
              role="button"
              tabIndex={0}
              className={`survey-tile ${p.id === activeProjectId ? 'is-active' : ''}`}
              style={{ '--tile-accent': accentFor(p.id) } as React.CSSProperties}
              onClick={() => onOpenProject(p.id)}
              onKeyDown={(e) => e.key === 'Enter' && onOpenProject(p.id)}
            >
              <div className="survey-tile-cover">
                <svg className="survey-tile-sketch" viewBox="0 0 120 72" aria-hidden="true">
                  <path d="M60 18v10M60 44l-24 8M60 44l24 8" />
                  <rect x="44" y="6" width="32" height="12" rx="6" />
                  <path className="is-decision" d="M60 28l10 8-10 8-10-8z" />
                  <rect x="20" y="52" width="32" height="12" rx="3" />
                  <rect x="68" y="52" width="32" height="12" rx="3" />
                </svg>
                <span className={`survey-tile-status status-${p.status}`}>
                  {p.status === 'published' ? 'Published' : 'Draft'}
                </span>
                <span className="survey-tile-version">v{p.currentVersion || '0.1.0'}</span>
                <div className="survey-tile-chips">
                  <span>
                    {questionCount} {questionCount === 1 ? 'question' : 'questions'}
                  </span>
                  <span>
                    {groupCount} {groupCount === 1 ? 'group' : 'groups'}
                  </span>
                </div>
              </div>

              <div className="survey-tile-body">
                <div className="survey-tile-title" title={p.title}>
                  {p.title}
                </div>
                <div className="survey-tile-sub">{p.titleBn || p.description || '\u00a0'}</div>
                <div className="survey-tile-meta">
                  <Clock size={13} />
                  <span>Edited {formatDate(p.updatedAt)}</span>
                  <button
                    className="survey-tile-menu-btn"
                    aria-label={`More actions for ${p.title}`}
                    aria-expanded={openMenuId === p.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      setOpenMenuId(openMenuId === p.id ? null : p.id);
                    }}
                  >
                    <MoreVertical size={16} />
                  </button>
                </div>
              </div>

              {openMenuId === p.id && (
                <div className="survey-tile-menu" role="menu" onClick={(e) => e.stopPropagation()}>
                  <button role="menuitem" onClick={(e) => runMenuAction(e, () => onOpenProject(p.id))}>
                    <ExternalLink size={14} /> Open
                  </button>
                  {onOpenVersionHistory && (
                    <button role="menuitem" onClick={(e) => runMenuAction(e, () => onOpenVersionHistory(p))}>
                      <History size={14} /> Version history
                    </button>
                  )}
                  <button role="menuitem" onClick={(e) => runMenuAction(e, () => handleQuickExport(e, p))}>
                    <Download size={14} /> Export JSON
                  </button>
                  <button role="menuitem" onClick={(e) => runMenuAction(e, () => onDuplicateProject(p.id))}>
                    <Copy size={14} /> Make a copy
                  </button>
                  <button
                    role="menuitem"
                    className="is-danger"
                    onClick={(e) =>
                      runMenuAction(e, () => {
                        if (window.confirm(`Are you sure you want to delete "${p.title}"?`)) onDeleteProject(p.id);
                      })
                    }
                  >
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              )}
            </div>
          );
        })}

        {projects.length > 0 && filteredProjects.length === 0 && (
          <div className="no-flowcharts-empty">
            <h3>No surveys match your search</h3>
          </div>
        )}
      </div>
    </div>
  );
};
