import React from 'react';
import type { Node, Edge } from '@xyflow/react';
import {
  Type,
  AlignLeft,
  Hash,
  Phone,
  ListFilter,
  Radio,
  CheckSquare,
  Calendar,
  Image,
  Eye,
  Sliders,
  Trash2,
  Copy,
  CheckCircle,
  ArrowRight,
  HelpCircle,
  Edit3,
  Lock,
  FastForward,
  CheckCircle2,
  Ban,
  Sparkles,
  EyeOff,
  PanelRightClose,
  Tag,
  ChevronDown,
  ChevronUp,
  Layers,
  BookmarkPlus,
  Plus,
} from 'lucide-react';
import type {
  AnswerType,
  ValidationType,
  GroupJumpNodeData,
  DecisionNodeData,
  DecisionRule,
} from '../../types/survey';
import {
  normalizeDecisionRules,
  adaptQuestionDataForAnswerType,
} from '../../types/survey';
import type { ReusableQuestionGroup } from '../../types/group';
import type { FlowchartProject } from '../../types/project';
import type { GroupMeta } from '../../utils/schemaCompiler';
import { isNodeInContainer } from '../../utils/flowValidator';

export interface InputTypeItem {
  type: AnswerType;
  title: string;
  titleBn: string;
  badge: string;
  icon: React.ReactNode;
  color: string;
  description: string;
  defaultOptions?: string;
}

export const INPUT_TYPE_VIEWS: InputTypeItem[] = [
  {
    type: 'string',
    title: 'Text / String Input',
    titleBn: 'সাধারণ টেক্সট ইনপুট',
    badge: 'string',
    icon: <Type size={16} />,
    color: '#0284c7',
    description: 'Single-line text for names, IDs, or short text',
  },
  {
    type: 'text',
    title: 'Long Text Area',
    titleBn: 'বড় টেক্সট / বিবরণ',
    badge: 'text',
    icon: <AlignLeft size={16} />,
    color: '#0369a1',
    description: 'Multi-line comments, farm address, remarks',
  },
  {
    type: 'integer',
    title: 'Integer Number',
    titleBn: 'পূর্ণসংখ্যা ইনপুট',
    badge: 'integer',
    icon: <Hash size={16} />,
    color: '#7c3aed',
    description: 'Whole numbers (land size, loan amount in BDT)',
  },
  {
    type: 'float',
    title: 'Decimal / Float',
    titleBn: 'দশমিক সংখ্যা',
    badge: 'float',
    icon: <Hash size={16} />,
    color: '#8b5cf6',
    description: 'Decimals (interest percentage, acres)',
  },
  {
    type: 'phone',
    title: 'Bangladeshi Phone',
    titleBn: 'বাংলাদেশী মোবাইল নম্বর',
    badge: 'phone',
    icon: <Phone size={16} />,
    color: '#059669',
    description: '11-digit mobile validated with Bangladeshi regex',
  },
  {
    type: 'dropdown',
    title: 'Dropdown Spinner',
    titleBn: 'ড্রপডাউন অপশন মেনু',
    badge: 'dropdown',
    icon: <ListFilter size={16} />,
    color: '#ea580c',
    description: 'Single selection dropdown modal/spinner',
    defaultOptions: 'অপশন ১, অপশন ২, অপশন ৩',
  },
  {
    type: 'select_one',
    title: 'Radio Chips (Select One)',
    titleBn: 'রেডিও বাটন চিপস',
    badge: 'select_one',
    icon: <Radio size={16} />,
    color: '#d97706',
    description: 'Single-choice pill buttons with instant tap',
    defaultOptions: 'হ্যাঁ (Yes), না (No)',
  },
  {
    type: 'select_multiple',
    title: 'Multi-Select Checkboxes',
    titleBn: 'একাধিক নির্বাচন চিপস',
    badge: 'select_multiple',
    icon: <CheckSquare size={16} />,
    color: '#2563eb',
    description: 'Multiple selection chips (e.g. crop types)',
    defaultOptions: 'ধান, গম, আলু, ভুট্টা, সবজি',
  },
  {
    type: 'calendar',
    title: 'Calendar Date Picker',
    titleBn: 'ক্যালেন্ডার তারিখ',
    badge: 'calendar',
    icon: <Calendar size={16} />,
    color: '#db2777',
    description: 'DatePickerDialog for birthdays or sowing dates',
  },
  {
    type: 'image',
    title: 'Photo Upload + GPS',
    titleBn: 'ছবি আপলোড ও লোকেশন',
    badge: 'image',
    icon: <Image size={16} />,
    color: '#10b981',
    description: 'Camera image with WebP compression & GPS check',
  },
  {
    type: 'read_only',
    title: 'Read Only Note',
    titleBn: 'শুধুমাত্র পড়ার নোট',
    badge: 'read_only',
    icon: <Eye size={16} />,
    color: '#64748b',
    description: 'Non-editable contextual prompt or verified info',
  },
];

interface InputTypeViewsPanelProps {
  isOpen?: boolean;
  width?: number;
  isResizing?: boolean;
  onToggleCollapse?: () => void;
  selectedNode: Node | null;
  selectedEdge: Edge | null;
  nodes?: Node[];
  edges: Edge[];
  groups?: ReusableQuestionGroup[];
  groupMeta: GroupMeta;
  activeProject?: FlowchartProject | null;
  onUpdateProject?: (updates: Partial<FlowchartProject>) => void;
  onUpdateNodeData: (nodeId: string, newData: any) => void;
  onUpdateEdgeData: (edgeId: string, newData: any) => void;
  onUpdateGroupMeta: (newMeta: Partial<GroupMeta>) => void;
  onDeleteNode: (nodeId: string) => void;
  onDuplicateNode: (nodeId: string) => void;
  onAddNestedQuestion?: (parentNodeId: string, optionValue: string) => void;
  onAddQuestion?: (
    answerType: AnswerType,
    name: string,
    nameBn: string,
    options?: string
  ) => void;
  onAddEdge?: (edge: Edge) => void;
  onDeleteEdge?: (edgeId: string) => void;
  onFocusNode?: (nodeId: string) => void;
  onSaveGroupToLibrary?: (node: Node) => void;
}

export const InputTypeViewsPanel: React.FC<InputTypeViewsPanelProps> = ({
  isOpen = true,
  width,
  isResizing,
  onToggleCollapse,
  selectedNode,
  selectedEdge,
  nodes = [],
  groups = [],
  groupMeta,
  activeProject,
  onUpdateProject,
  onUpdateNodeData,
  onUpdateEdgeData,
  onUpdateGroupMeta,
  onDeleteNode,
  onDuplicateNode,
  onDeleteEdge,
  onSaveGroupToLibrary,
}) => {
  return (
    <aside
      className={`sidebar right-sidebar input-types-sidebar ${!isOpen ? 'is-collapsed' : ''} ${isResizing ? 'is-resizing' : ''
        }`}
      style={isOpen && width ? { width: `${width}px`, minWidth: `${width}px` } : undefined}
    >
      {/* Sidebar Header: Pure Inspector */}
      <div className="sidebar-header">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 6px' }}>
            <Sliders size={15} style={{ color: 'var(--primary-color, #10b981)' }} />
            <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '0.2px' }}>
              {selectedNode
                ? selectedNode.type === 'question'
                  ? 'Question Inspector'
                  : selectedNode.type === 'groupContainer' || selectedNode.type === 'groupFrame'
                    ? 'Question Group Inspector'
                    : selectedNode.type === 'decision'
                      ? 'Decision Inspector'
                      : selectedNode.type === 'groupJump'
                        ? 'Jump Inspector'
                        : 'Node Inspector'
                : selectedEdge
                  ? 'Rule Link Inspector'
                  : 'Survey Settings'}
            </span>
          </div>

          {onToggleCollapse && (
            <button
              type="button"
              className="sidebar-collapse-btn"
              onClick={onToggleCollapse}
              title="Collapse Inspector (Ctrl+J)"
              style={{ marginLeft: 'auto' }}
            >
              <PanelRightClose size={15} />
            </button>
          )}
        </div>
      </div>

      {/* Property Inspector Content */}
      <div className="inspector-content">
        {/* If Edge Selected */}
        {selectedEdge && (() => {
          const edgeData = (selectedEdge.data as any) || {};

          return (
            <div className="edge-inspector-block">
              <div className="flex-between">
                <span className="text-secondary font-mono text-xs">
                  Link: {selectedEdge.source} ➔ {selectedEdge.target}
                </span>
                {onDeleteEdge && (
                  <button
                    className="icon-action-btn text-danger"
                    onClick={() => onDeleteEdge(selectedEdge.id)}
                    title="Delete Link"
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>

              {/* Connection Endpoints */}
              <div className="edge-connection-badge">
                <div className="edge-endpoint-desc">
                  <span className="edge-node-badge">{selectedEdge.source}</span>
                  <span className="edge-handle-tag">
                    {selectedEdge.sourceHandle || 'source'}
                  </span>
                </div>
                <ArrowRight size={14} className="text-muted" />
                <div className="edge-endpoint-desc">
                  <span className="edge-node-badge">{selectedEdge.target}</span>
                  <span className="edge-handle-tag">
                    {selectedEdge.targetHandle || 'target'}
                  </span>
                </div>
              </div>

              {/* Flexible Entry Side for Cross-Group Connectors */}
              {Boolean(edgeData.isCrossGroup) && (
                <div className="form-group" style={{ marginTop: 8 }}>
                  <div className="flex-between" style={{ marginBottom: 4 }}>
                    <label className="form-label" style={{ fontSize: 10, margin: 0 }}>
                      Target Entry Port (Flexible Side)
                    </label>
                    <span style={{ fontSize: 9, color: 'var(--text-muted)' }}>
                      Port: {selectedEdge.targetHandle || 'Auto'}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: 4 }}>
                    {(['auto', 'left', 'top', 'right', 'bottom'] as const).map((side) => {
                      const isCur =
                        edgeData.targetEntrySide === side ||
                        (!edgeData.targetEntrySide && side === 'auto');
                      return (
                        <button
                          key={side}
                          type="button"
                          className={`cross-group-pill-opt ${isCur ? 'is-selected' : ''}`}
                          style={{ flex: 1, textAlign: 'center', padding: '3px 0', textTransform: 'capitalize' }}
                          onClick={() => {
                            let nextHandle: string | undefined = undefined;
                            if (side === 'left') nextHandle = 'in-left';
                            else if (side === 'right') nextHandle = 'in-right';
                            else if (side === 'bottom') nextHandle = 'in-bottom';
                            else if (side === 'top') nextHandle = 'in';

                            onUpdateEdgeData(selectedEdge.id, {
                              ...edgeData,
                              targetHandle: nextHandle,
                              targetEntrySide: side,
                              centerX: undefined,
                              centerY: undefined,
                            });
                          }}
                        >
                          {side}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="edge-reconnect-hint">
                💡 <strong>Tip:</strong> Drag line endpoints on canvas to re-anchor to any of the 8 ports.
              </div>

              {/* Routing Geometry Selector */}
              <div className="form-group" style={{ marginTop: 8 }}>
                <label className="form-label" style={{ fontSize: 10, margin: '0 0 4px 0' }}>
                  Routing Geometry
                </label>
                <div style={{ display: 'flex', gap: 4 }}>
                  {(['smoothstep', 'bezier', 'straight'] as const).map((rType) => {
                    const isCur =
                      edgeData.routingType === rType ||
                      (!edgeData.routingType && rType === 'smoothstep');
                    const rLabel =
                      rType === 'smoothstep' ? 'Step' : rType === 'bezier' ? 'Curve' : 'Straight';
                    return (
                      <button
                        key={rType}
                        type="button"
                        className={`cross-group-pill-opt ${isCur ? 'is-selected' : ''}`}
                        style={{ flex: 1, textAlign: 'center', padding: '3px 0' }}
                        onClick={() => {
                          onUpdateEdgeData(selectedEdge.id, {
                            ...edgeData,
                            routingType: rType,
                            centerX: undefined,
                            centerY: undefined,
                          });
                        }}
                      >
                        {rLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Validation Rule Type</label>
                <select
                  className="form-select"
                  value={edgeData.validationType || 'match'}
                  onChange={(e) => {
                    const newType = e.target.value as ValidationType;
                    const triggerVal = edgeData.triggerValue || '';
                    let label = 'Depends On';
                    if (newType === 'match') label = `IF == "${triggerVal}"`;
                    else if (newType === 'greater') label = `IF > ${triggerVal}`;
                    else if (newType === 'less') label = `IF < ${triggerVal}`;
                    onUpdateEdgeData(selectedEdge.id, {
                      ...edgeData,
                      validationType: newType,
                      triggerValue: triggerVal,
                      label,
                    });
                  }}
                >
                  <option value="match">Match Value (equals string)</option>
                  <option value="greater">Greater Than (&gt; number)</option>
                  <option value="less">Less Than (&lt; number)</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Target Answer Value</label>
                <input
                  type="text"
                  className="form-input"
                  value={edgeData.triggerValue ?? ''}
                  onChange={(e) => {
                    const val = e.target.value;
                    const valType = edgeData.validationType || 'match';
                    let label = 'Depends On';
                    if (valType === 'match') label = `IF == "${val}"`;
                    else if (valType === 'greater') label = `IF > ${val}`;
                    else if (valType === 'less') label = `IF < ${val}`;
                    onUpdateEdgeData(selectedEdge.id, {
                      ...edgeData,
                      triggerValue: val,
                      label,
                    });
                  }}
                  placeholder="e.g. হ্যাঁ (Yes) or 50000"
                />
              </div>

              <div className="rule-preview-card">
                <div className="preview-title">Generated Logic:</div>
                <div className="preview-rule-code">
                  {edgeData.validationType === 'match'
                    ? `validation: { "${edgeData.triggerValue}": true }`
                    : `validation: ${edgeData.triggerValue} (${edgeData.validationType})`}
                </div>
              </div>
            </div>
          );
        })()}

        {/* If Question Node Selected */}
        {selectedNode && selectedNode.type === 'question' && (
          <div className="node-inspector-block">
            <div className="flex-between">
              <div>
                <span className="text-secondary font-mono text-xs">
                  ID: {(selectedNode.data as any).question_id}
                </span>
              </div>
              <div className="inspector-actions">
                <button
                  className="icon-action-btn"
                  onClick={() => onDuplicateNode(selectedNode.id)}
                  title="Duplicate"
                >
                  <Copy size={14} />
                </button>
                <button
                  className="icon-action-btn text-danger"
                  onClick={() => onDeleteNode(selectedNode.id)}
                  title="Delete"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>

            {/* Question ID & Group Display Order */}
            <div className="form-row-2">
              <div className="form-group flex-1">
                <label className="form-label">Question ID</label>
                <input
                  type="number"
                  className="form-input"
                  value={(selectedNode.data as any).question_id}
                  onChange={(e) =>
                    onUpdateNodeData(selectedNode.id, {
                      ...selectedNode.data,
                      question_id: parseInt(e.target.value) || 0,
                    })
                  }
                />
              </div>

              <div className="form-group flex-1">
                <label className="form-label">Display Order</label>
                <input
                  type="number"
                  className="form-input"
                  placeholder="e.g. 1"
                  value={(selectedNode.data as any).group_display_order ?? ''}
                  onChange={(e) =>
                    onUpdateNodeData(selectedNode.id, {
                      ...selectedNode.data,
                      group_display_order:
                        e.target.value === '' ? undefined : parseInt(e.target.value),
                    })
                  }
                />
              </div>
            </div>

            {/* Question Level Flags: Mandatory, Editable, Active, Auto-filled, Hidden */}
            <div style={{ marginTop: 10, marginBottom: 6 }}>
              <span className="text-secondary font-mono text-xs font-semibold" style={{ letterSpacing: '0.5px' }}>
                QUESTION VALIDATION & FLAGS
              </span>
            </div>

            <div className="form-row-2" style={{ marginBottom: 6 }}>
              <div className="form-group flex-1">
                <label className="form-label">Mandatory?</label>
                <div
                  className={`toggle-pill ${(selectedNode.data as any).mandatory ? 'is-checked' : ''
                    }`}
                  onClick={() =>
                    onUpdateNodeData(selectedNode.id, {
                      ...selectedNode.data,
                      mandatory: !(selectedNode.data as any).mandatory,
                    })
                  }
                  title="Toggle required status"
                >
                  <CheckCircle size={14} />
                  <span>
                    {(selectedNode.data as any).mandatory ? 'Required *' : 'Optional'}
                  </span>
                </div>
              </div>

              <div className="form-group flex-1">
                <label className="form-label">Editable?</label>
                <div
                  className={`toggle-pill ${((selectedNode.data as any).editable ?? true) ? 'is-checked' : 'is-locked'
                    }`}
                  onClick={() =>
                    onUpdateNodeData(selectedNode.id, {
                      ...selectedNode.data,
                      editable: !((selectedNode.data as any).editable ?? true),
                    })
                  }
                  title="Toggle whether facilitator can edit or if value is locked (read-only)"
                >
                  {((selectedNode.data as any).editable ?? true) ? (
                    <>
                      <Edit3 size={14} />
                      <span>Editable</span>
                    </>
                  ) : (
                    <>
                      <Lock size={14} />
                      <span>Locked</span>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="form-row-2" style={{ marginBottom: 6 }}>
              <div className="form-group flex-1">
                <label className="form-label">Active Status?</label>
                <div
                  className={`toggle-pill ${((selectedNode.data as any).active ?? true) ? 'is-checked' : 'is-locked'
                    }`}
                  onClick={() =>
                    onUpdateNodeData(selectedNode.id, {
                      ...selectedNode.data,
                      active: !((selectedNode.data as any).active ?? true),
                    })
                  }
                  title="Toggle whether question is actively evaluated in this survey"
                >
                  {((selectedNode.data as any).active ?? true) ? (
                    <>
                      <CheckCircle2 size={14} />
                      <span>Active</span>
                    </>
                  ) : (
                    <>
                      <Ban size={14} />
                      <span>Inactive</span>
                    </>
                  )}
                </div>
              </div>

              <div className="form-group flex-1">
                <label className="form-label">Auto-filled?</label>
                <div
                  className={`toggle-pill ${(selectedNode.data as any).auto_filled ? 'is-purple' : ''
                    }`}
                  onClick={() =>
                    onUpdateNodeData(selectedNode.id, {
                      ...selectedNode.data,
                      auto_filled: !(selectedNode.data as any).auto_filled,
                    })
                  }
                  title="Indicates whether this field is pre-filled from farmer records"
                >
                  <Sparkles size={14} />
                  <span>
                    {(selectedNode.data as any).auto_filled ? 'Auto-filled' : 'Manual Input'}
                  </span>
                </div>
              </div>
            </div>

            <div className="form-row" style={{ marginBottom: 10 }}>
              <div className="form-group flex-1">
                <label className="form-label">Initial Visibility</label>
                <div
                  className={`toggle-pill ${(selectedNode.data as any).hidden ? 'is-amber' : ''
                    }`}
                  onClick={() =>
                    onUpdateNodeData(selectedNode.id, {
                      ...selectedNode.data,
                      hidden: !(selectedNode.data as any).hidden,
                    })
                  }
                  title="When true, starts hidden until triggered by conditional logic"
                >
                  {(selectedNode.data as any).hidden ? (
                    <>
                      <EyeOff size={14} />
                      <span>Hidden on Start</span>
                    </>
                  ) : (
                    <>
                      <Eye size={14} />
                      <span>Visible on Start</span>
                    </>
                  )}
                </div>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Answer Widget Type</label>
              <select
                className="form-select"
                value={(selectedNode.data as any).answer_type}
                onChange={(e) => {
                  const newType = e.target.value as AnswerType;
                  const adapted = adaptQuestionDataForAnswerType(
                    selectedNode.data as any,
                    newType
                  );
                  onUpdateNodeData(selectedNode.id, adapted);
                }}
              >
                {INPUT_TYPE_VIEWS.map((opt) => (
                  <option key={opt.type} value={opt.type}>
                    {opt.title} ({opt.badge})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Bengali Label (question_bn)</label>
              <input
                type="text"
                className="form-input bn-font"
                value={(selectedNode.data as any).question_bn || ''}
                onChange={(e) =>
                  onUpdateNodeData(selectedNode.id, {
                    ...selectedNode.data,
                    question_bn: e.target.value,
                  })
                }
              />
            </div>

            <div className="form-group">
              <label className="form-label">English Label (question)</label>
              <input
                type="text"
                className="form-input"
                value={(selectedNode.data as any).question || ''}
                onChange={(e) =>
                  onUpdateNodeData(selectedNode.id, {
                    ...selectedNode.data,
                    question: e.target.value,
                  })
                }
              />
            </div>

            {['dropdown', 'select_one', 'select_multiple', 'radio'].includes(
              (selectedNode.data as any).answer_type
            ) && (
                <div className="form-group">
                  <label className="form-label">Options (Comma separated)</label>
                  <textarea
                    className="form-textarea bn-font"
                    rows={2}
                    value={(selectedNode.data as any).options || ''}
                    onChange={(e) =>
                      onUpdateNodeData(selectedNode.id, {
                        ...selectedNode.data,
                        options: e.target.value,
                      })
                    }
                  />
                  <div className="quick-presets">
                    <span className="preset-label">Presets:</span>
                    <button
                      type="button"
                      className="preset-btn"
                      onClick={() =>
                        onUpdateNodeData(selectedNode.id, {
                          ...selectedNode.data,
                          options: 'হ্যাঁ (Yes), না (No)',
                        })
                      }
                    >
                      Yes/No
                    </button>
                    <button
                      type="button"
                      className="preset-btn"
                      onClick={() =>
                        onUpdateNodeData(selectedNode.id, {
                          ...selectedNode.data,
                          options: 'ধান, ভুট্টা, আলু, সবজি, মাছ চাষ',
                        })
                      }
                    >
                      Crops
                    </button>
                  </div>
                </div>
              )}

            <div className="form-group">
              <label className="form-label">Placeholder</label>
              <input
                type="text"
                className="form-input"
                value={(selectedNode.data as any).placeholder || ''}
                onChange={(e) =>
                  onUpdateNodeData(selectedNode.id, {
                    ...selectedNode.data,
                    placeholder: e.target.value,
                  })
                }
              />
            </div>

            <div className="form-group">
              <label className="form-label">Hint Text</label>
              <input
                type="text"
                className="form-input bn-font"
                value={(selectedNode.data as any).hint || ''}
                onChange={(e) =>
                  onUpdateNodeData(selectedNode.id, {
                    ...selectedNode.data,
                    hint: e.target.value,
                  })
                }
              />
            </div>
          </div>
        )}

        {/* If Decision Node Selected */}
        {selectedNode && selectedNode.type === 'decision' && (() => {
          const decData = selectedNode.data as unknown as DecisionNodeData;
          const rules = normalizeDecisionRules(decData);
          const logicalOperator = decData.logicalOperator || 'ALL';
          const questionNodes = nodes.filter((n) => n.type === 'question');

          const updateRules = (
            newRules: DecisionRule[],
            newOp: 'ALL' | 'ANY' = logicalOperator
          ) => {
            const first = newRules[0] || { conditionType: 'match', comparisonValue: '' };
            onUpdateNodeData(selectedNode.id, {
              ...decData,
              rules: newRules,
              logicalOperator: newOp,
              parentQuestionId: first.parentQuestionId,
              conditionType: first.conditionType,
              comparisonValue: first.comparisonValue,
            });
          };

          const handleAddRule = () => {
            const newRule: DecisionRule = {
              id: `rule-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
              conditionType: 'match',
              comparisonValue: '',
            };
            updateRules([...rules, newRule]);
          };

          const handleRemoveRule = (index: number) => {
            if (rules.length <= 1) return;
            const nextRules = rules.filter((_, idx) => idx !== index);
            updateRules(nextRules);
          };

          const handleRuleChange = (index: number, patch: Partial<DecisionRule>) => {
            const nextRules = rules.map((r, idx) => (idx === index ? { ...r, ...patch } : r));
            updateRules(nextRules);
          };

          return (
            <div className="node-inspector-block">
              <div className="flex-between">
                <span className="text-secondary font-mono text-xs">
                  Decision Diamond
                </span>
                <button
                  className="icon-action-btn text-danger"
                  onClick={() => onDeleteNode(selectedNode.id)}
                >
                  <Trash2 size={14} />
                </button>
              </div>

              {/* Parent Group Membership Indicator */}
              {(() => {
                const containerId = (selectedNode.data as any)?.containerId;
                const parentFrame = containerId ? nodes.find((n) => n.id === containerId) : null;
                const groupNum = (selectedNode.data as any)?.group || (parentFrame?.data as any)?.numericGroupId;
                if (!parentFrame && !groupNum) return null;
                const frameColor = (parentFrame?.data as any)?.color || '#f59e0b';
                return (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, margin: '8px 0 12px 0', padding: '6px 10px', borderRadius: 6, background: `${frameColor}15`, border: `1px solid ${frameColor}35` }}>
                    <Layers size={13} style={{ color: frameColor }} />
                    <span style={{ fontSize: 11, fontWeight: 600, color: frameColor }}>
                      Group #{groupNum || 1}
                    </span>
                    {parentFrame && (
                      <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                        • {(parentFrame.data as any)?.titleBn || (parentFrame.data as any)?.title || 'Group Area'}
                      </span>
                    )}
                  </div>
                );
              })()}

              <div className="form-group">
                <label className="form-label">Condition Label</label>
                <input
                  type="text"
                  className="form-input"
                  value={decData.label || ''}
                  onChange={(e) =>
                    onUpdateNodeData(selectedNode.id, {
                      ...decData,
                      label: e.target.value,
                    })
                  }
                />
              </div>

              {/* Condition Matching: All of these are true vs Any of these is true (only shown when >= 2 conditions) */}
              {rules.length >= 2 && (
                <div className="form-group decision-operator-choice">
                  <label className="form-label" style={{ marginBottom: 6, fontWeight: 600 }}>
                    Condition Matching
                  </label>
                  <div
                    className="segmented-control"
                    style={{
                      display: 'flex',
                      gap: 4,
                      background: 'rgba(0, 0, 0, 0.25)',
                      padding: 3,
                      borderRadius: 6,
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                    }}
                  >
                    <button
                      type="button"
                      className={`btn-toggle-operator ${logicalOperator === 'ALL' ? 'active' : ''}`}
                      onClick={() => updateRules(rules, 'ALL')}
                      style={{
                        flex: 1,
                        padding: '6px 8px',
                        fontSize: 11,
                        fontWeight: logicalOperator === 'ALL' ? 700 : 500,
                        borderRadius: 4,
                        border: 'none',
                        background: logicalOperator === 'ALL' ? '#3b82f6' : 'transparent',
                        color: logicalOperator === 'ALL' ? '#ffffff' : 'var(--text-muted, #94a3b8)',
                        cursor: 'pointer',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      All of these are true
                    </button>
                    <button
                      type="button"
                      className={`btn-toggle-operator ${logicalOperator === 'ANY' ? 'active' : ''}`}
                      onClick={() => updateRules(rules, 'ANY')}
                      style={{
                        flex: 1,
                        padding: '6px 8px',
                        fontSize: 11,
                        fontWeight: logicalOperator === 'ANY' ? 700 : 500,
                        borderRadius: 4,
                        border: 'none',
                        background: logicalOperator === 'ANY' ? '#3b82f6' : 'transparent',
                        color: logicalOperator === 'ANY' ? '#ffffff' : 'var(--text-muted, #94a3b8)',
                        cursor: 'pointer',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      Any of these is true
                    </button>
                  </div>
                </div>
              )}

              {/* Rules list */}
              <div className="decision-rules-list" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {rules.map((rule, idx) => (
                  <div
                    key={rule.id || `rule-${idx}`}
                    className="condition-card-item"
                    style={{
                      padding: 10,
                      borderRadius: 6,
                      background: 'rgba(0, 0, 0, 0.18)',
                      border: '1px solid rgba(255, 255, 255, 0.07)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 8,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontSize: 11, fontWeight: 700, color: '#f59e0b', textTransform: 'uppercase' }}>
                        Condition {idx + 1}
                      </span>
                      {rules.length > 1 && (
                        <button
                          type="button"
                          className="icon-action-btn text-danger"
                          title="Remove condition"
                          onClick={() => handleRemoveRule(idx)}
                          style={{ padding: 2, background: 'none', border: 'none', cursor: 'pointer' }}
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>

                    {questionNodes.length > 0 && (
                      <div className="form-group" style={{ marginBottom: 4 }}>
                        <label className="form-label" style={{ fontSize: 11 }}>Select Question (Canvas)</label>
                        <select
                          className="form-select"
                          value={rule.parentQuestionId ?? ''}
                          onChange={(e) => {
                            const val = e.target.value ? parseInt(e.target.value, 10) : undefined;
                            const targetQ = questionNodes.find((qn) => (qn.data as any)?.question_id === val);
                            const qText = (targetQ?.data as any)?.question;
                            handleRuleChange(idx, {
                              parentQuestionId: val,
                              field: qText ? String(qText).slice(0, 24) : rule.field,
                            });
                          }}
                        >
                          <option value="">-- Choose Question or Type Below --</option>
                          {questionNodes.map((qn) => (
                            <option key={qn.id} value={(qn.data as any)?.question_id}>
                              Q#{(qn.data as any)?.question_id}: {(qn.data as any)?.question || 'Untitled Question'}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}

                    <div className="form-group" style={{ marginBottom: 4 }}>
                      <label className="form-label" style={{ fontSize: 11 }}>Comparing Question ID</label>
                      <input
                        type="number"
                        className="form-input"
                        placeholder="e.g. 108 for Q#108 (or auto from incoming line)"
                        value={rule.parentQuestionId ?? ''}
                        onChange={(e) =>
                          handleRuleChange(idx, {
                            parentQuestionId: e.target.value ? parseInt(e.target.value, 10) : undefined,
                          })
                        }
                      />
                    </div>

                    <div className="form-group" style={{ marginBottom: 4 }}>
                      <label className="form-label" style={{ fontSize: 11 }}>Field / Subject Label (Optional)</label>
                      <input
                        type="text"
                        className="form-input"
                        placeholder="e.g. Farm size, Crop"
                        value={rule.field || ''}
                        onChange={(e) =>
                          handleRuleChange(idx, {
                            field: e.target.value,
                          })
                        }
                      />
                    </div>

                    <div className="form-group" style={{ marginBottom: 4 }}>
                      <label className="form-label" style={{ fontSize: 11 }}>Plain-Language Operator</label>
                      <select
                        className="form-select"
                        value={rule.conditionType}
                        onChange={(e) =>
                          handleRuleChange(idx, {
                            conditionType: e.target.value as ValidationType,
                          })
                        }
                      >
                        <option value="match">equals (is)</option>
                        <option value="not_match">does not equal (is not)</option>
                        <option value="greater">is greater than (&gt;)</option>
                        <option value="less">is less than (&lt;)</option>
                        <option value="greater_or_equal">is at least (&ge;)</option>
                        <option value="less_or_equal">is at most (&le;)</option>
                        <option value="contains">contains</option>
                      </select>
                    </div>

                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label" style={{ fontSize: 11 }}>Comparison Value</label>
                      <input
                        type="text"
                        className="form-input"
                        value={rule.comparisonValue ?? ''}
                        onChange={(e) =>
                          handleRuleChange(idx, {
                            comparisonValue: e.target.value,
                          })
                        }
                        placeholder="e.g. 50 or Rice"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Add Condition Button */}
              <button
                type="button"
                className="btn-add-condition"
                onClick={handleAddRule}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  width: '100%',
                  padding: '8px 12px',
                  marginTop: 10,
                  fontSize: 12,
                  fontWeight: 600,
                  borderRadius: 6,
                  border: '1px dashed rgba(245, 158, 11, 0.45)',
                  background: 'rgba(245, 158, 11, 0.08)',
                  color: '#f59e0b',
                  cursor: 'pointer',
                }}
              >
                <Plus size={14} />
                <span>+ Add another condition</span>
              </button>
            </div>
          );
        })()}

        {/* If Group Jump Selected */}
        {selectedNode && selectedNode.type === 'groupJump' && (() => {
          const jumpData = selectedNode.data as unknown as GroupJumpNodeData;

          // Available Canvas Group Containers
          const canvasGroups = nodes
            .filter((n) => n.type === 'groupContainer' || n.type === 'groupFrame')
            .map((n) => {
              const d = n.data as any;
              const gId = Number(d.numericGroupId || 1);
              return {
                id: `canvas-${n.id}`,
                groupId: gId,
                title: d.title || `Group ${gId}`,
                titleBn: d.titleBn || '',
                color: d.color || '#0284c7',
                category: d.category || 'custom',
                source: 'Canvas Container',
              };
            });

          // Available Library Groups
          const libGroups = (groups || []).map((g) => {
            const gId = Number(g.groupId || 1);
            return {
              id: `lib-${g.id}`,
              groupId: gId,
              title: g.name,
              titleBn: g.nameBn || '',
              color: g.color || '#10b981',
              category: g.category || 'custom',
              source: 'Group Library',
            };
          });

          // Check if current targetGroupId matches any existing group
          const matchedGroup =
            canvasGroups.find((g) => g.groupId === jumpData.targetGroupId) ||
            libGroups.find((g) => g.groupId === jumpData.targetGroupId);

          const selectedValue = matchedGroup
            ? matchedGroup.id
            : jumpData.targetGroupId
              ? 'custom'
              : '';

          return (
            <div className="node-inspector-block">
              <div className="flex-between">
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div
                    style={{
                      backgroundColor: '#8b5cf625',
                      color: '#8b5cf6',
                      padding: 4,
                      borderRadius: 4,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <FastForward size={14} />
                  </div>
                  <span className="badge-type" style={{ color: '#a78bfa' }}>
                    Group Connector
                  </span>
                </div>
                <button
                  className="icon-action-btn text-danger"
                  onClick={() => onDeleteNode(selectedNode.id)}
                  title="Delete Connector"
                >
                  <Trash2 size={14} />
                </button>
              </div>

              {/* Parent Group Membership Indicator */}
              {(() => {
                const containerId = (selectedNode.data as any)?.containerId;
                const parentFrame = containerId ? nodes.find((n) => n.id === containerId) : null;
                const groupNum = (selectedNode.data as any)?.group || (parentFrame?.data as any)?.numericGroupId;
                if (!parentFrame && !groupNum) return null;
                const frameColor = (parentFrame?.data as any)?.color || '#8b5cf6';
                return (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, margin: '8px 0 12px 0', padding: '6px 10px', borderRadius: 6, background: `${frameColor}15`, border: `1px solid ${frameColor}35` }}>
                    <Layers size={13} style={{ color: frameColor }} />
                    <span style={{ fontSize: 11, fontWeight: 600, color: frameColor }}>
                      Group #{groupNum || 1}
                    </span>
                    {parentFrame && (
                      <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                        • {(parentFrame.data as any)?.titleBn || (parentFrame.data as any)?.title || 'Group Area'}
                      </span>
                    )}
                  </div>
                );
              })()}

              <div className="form-group" style={{ marginTop: 12 }}>
                <label className="form-label required-label">
                  Target Question Group (Jump Destination)
                </label>
                <select
                  className="form-select"
                  value={selectedValue}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (!val || val === 'custom') {
                      return;
                    }
                    const target =
                      canvasGroups.find((g) => g.id === val) ||
                      libGroups.find((g) => g.id === val);
                    if (target) {
                      onUpdateNodeData(selectedNode.id, {
                        ...jumpData,
                        targetGroupId: target.groupId,
                        targetGroupTitle: target.titleBn
                          ? `${target.title} (${target.titleBn})`
                          : target.title,
                      });
                    }
                  }}
                >
                  <option value="">-- Choose Target Group --</option>
                  {canvasGroups.length > 0 && (
                    <optgroup label="Groups on Canvas">
                      {canvasGroups.map((cg) => (
                        <option key={cg.id} value={cg.id}>
                          [Group #{cg.groupId}] {cg.title} {cg.titleBn ? `(${cg.titleBn})` : ''}
                        </option>
                      ))}
                    </optgroup>
                  )}
                  {libGroups.length > 0 && (
                    <optgroup label="Reusable Group Library">
                      {libGroups.map((lg) => (
                        <option key={lg.id} value={lg.id}>
                          [Group #{lg.groupId}] {lg.title} {lg.titleBn ? `(${lg.titleBn})` : ''}
                        </option>
                      ))}
                    </optgroup>
                  )}
                  <option value="custom">⚙️ Custom / External Group ID...</option>
                </select>
              </div>

              {matchedGroup ? (
                <div
                  style={{
                    background: 'rgba(139, 92, 246, 0.08)',
                    border: '1px solid rgba(139, 92, 246, 0.25)',
                    borderRadius: 8,
                    padding: '10px 12px',
                    marginTop: 10,
                    marginBottom: 12,
                  }}
                >
                  <div className="flex-between" style={{ marginBottom: 4 }}>
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: 700,
                        color: '#a78bfa',
                        backgroundColor: 'rgba(139, 92, 246, 0.2)',
                        padding: '2px 6px',
                        borderRadius: 4,
                      }}
                    >
                      GROUP #{matchedGroup.groupId}
                    </span>
                    <span
                      style={{
                        fontSize: 10,
                        color: '#94a3b8',
                        textTransform: 'uppercase',
                      }}
                    >
                      {matchedGroup.source}
                    </span>
                  </div>
                  <div
                    style={{
                      fontWeight: 600,
                      fontSize: 13,
                      color: 'var(--text-primary)',
                    }}
                  >
                    {matchedGroup.title}
                  </div>
                  {matchedGroup.titleBn && (
                    <div
                      className="bn-font"
                      style={{
                        fontSize: 12,
                        color: '#94a3b8',
                        marginTop: 2,
                      }}
                    >
                      {matchedGroup.titleBn}
                    </div>
                  )}
                </div>
              ) : null}

              {/* Manual Group Target Fields */}
              <div className="form-group" style={{ marginTop: 8 }}>
                <label className="form-label">Target Group ID (Numeric)</label>
                <div className="input-with-icon">
                  <Hash size={14} className="input-icon" />
                  <input
                    type="number"
                    min={1}
                    className="form-input has-icon"
                    value={jumpData.targetGroupId || 1}
                    onChange={(e) =>
                      onUpdateNodeData(selectedNode.id, {
                        ...jumpData,
                        targetGroupId: Math.max(1, parseInt(e.target.value) || 1),
                      })
                    }
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Target Group Title</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. 2: কৃষি প্রকল্প ও সম্পদ তথ্য"
                  value={jumpData.targetGroupTitle || ''}
                  onChange={(e) =>
                    onUpdateNodeData(selectedNode.id, {
                      ...jumpData,
                      targetGroupTitle: e.target.value,
                    })
                  }
                />
              </div>
            </div>
          );
        })()}

        {/* If Question Group Container Selected */}
        {selectedNode && (selectedNode.type === 'groupContainer' || selectedNode.type === 'groupFrame') && (() => {
          const containerData = selectedNode.data as any;
          const childQuestions = nodes.filter(
            (n) => isNodeInContainer(n, selectedNode, nodes)
          );
          const activeColor = containerData.color || '#0284c7';

          const CATEGORY_OPTIONS: { value: string; label: string; defaultColor: string }[] = [
            { value: 'kyc', label: 'Farmer KYC & Identity', defaultColor: '#0284c7' },
            { value: 'land', label: 'Land & Plots', defaultColor: '#10b981' },
            { value: 'crop', label: 'Crops & Yield', defaultColor: '#f59e0b' },
            { value: 'financial', label: 'Financial & Income', defaultColor: '#8b5cf6' },
            { value: 'verification', label: 'Geo & Field Verification', defaultColor: '#ec4899' },
            { value: 'custom', label: 'Custom Domain Sets', defaultColor: '#64748b' },
          ];

          const PRESET_COLORS = [
            '#0284c7', // Sky
            '#10b981', // Emerald
            '#f59e0b', // Amber
            '#8b5cf6', // Violet
            '#ec4899', // Pink
            '#06b6d4', // Cyan
            '#6366f1', // Indigo
            '#64748b', // Slate
          ];

          return (
            <div className="node-inspector-block">
              <div className="flex-between">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span
                    style={{
                      backgroundColor: activeColor,
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      display: 'inline-block',
                      boxShadow: `0 0 8px ${activeColor}80`,
                    }}
                  />
                  <span className="badge-type">Question Group</span>
                  <span
                    className="group-cat-chip"
                    style={{
                      backgroundColor: `${activeColor}18`,
                      color: activeColor,
                      borderColor: `${activeColor}40`,
                    }}
                  >
                    <Tag size={9} />
                    <span>{(containerData.category || 'custom').toUpperCase()}</span>
                  </span>
                </div>
                <button
                  className="icon-action-btn text-danger"
                  onClick={() => {
                    if (containerData.onDeleteGroup) {
                      containerData.onDeleteGroup(selectedNode.id);
                    } else {
                      onDeleteNode(selectedNode.id);
                    }
                  }}
                  title="Delete Question Group"
                >
                  <Trash2 size={14} />
                </button>
              </div>

              <div className="form-row-2" style={{ marginTop: 12 }}>
                <div className="form-group flex-1">
                  <label className="form-label required-label">Backend Group ID *</label>
                  <div className="input-with-icon">
                    <Hash size={14} className="input-icon" />
                    <input
                      type="number"
                      min={1}
                      className="form-input has-icon"
                      value={containerData.numericGroupId || 1}
                      onChange={(e) => {
                        const newId = Math.max(1, parseInt(e.target.value) || 1);
                        onUpdateNodeData(selectedNode.id, {
                          ...selectedNode.data,
                          numericGroupId: newId,
                        });
                      }}
                    />
                  </div>
                </div>
                <div className="form-group flex-1">
                  <label className="form-label">Questions</label>
                  <div
                    className="form-input"
                    style={{
                      opacity: 0.9,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 600,
                      fontSize: 12,
                    }}
                  >
                    {childQuestions.length || containerData.questionCount || 0} Questions
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Group Title (English)</label>
                <input
                  type="text"
                  className="form-input"
                  value={containerData.title || ''}
                  onChange={(e) =>
                    onUpdateNodeData(selectedNode.id, {
                      ...selectedNode.data,
                      title: e.target.value,
                    })
                  }
                  placeholder="e.g. Farmer Personal KYC"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Group Title (Bengali)</label>
                <input
                  type="text"
                  className="form-input bn-font"
                  value={containerData.titleBn || ''}
                  onChange={(e) =>
                    onUpdateNodeData(selectedNode.id, {
                      ...selectedNode.data,
                      titleBn: e.target.value,
                    })
                  }
                  placeholder="e.g. কৃষকের ব্যক্তিগত তথ্য"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Domain Category</label>
                <select
                  className="form-select"
                  value={containerData.category || 'custom'}
                  onChange={(e) => {
                    const newCat = e.target.value;
                    const matched = CATEGORY_OPTIONS.find((c) => c.value === newCat);
                    onUpdateNodeData(selectedNode.id, {
                      ...selectedNode.data,
                      category: newCat,
                      color: matched ? matched.defaultColor : activeColor,
                    });
                  }}
                >
                  {CATEGORY_OPTIONS.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Accent Theme Color</label>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 4 }}>
                  {PRESET_COLORS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() =>
                        onUpdateNodeData(selectedNode.id, {
                          ...selectedNode.data,
                          color: c,
                        })
                      }
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: 6,
                        backgroundColor: c,
                        border: activeColor === c ? '2px solid #fff' : '2px solid transparent',
                        boxShadow: activeColor === c ? `0 0 8px ${c}` : 'none',
                        cursor: 'pointer',
                        transition: 'transform 0.15s ease',
                        transform: activeColor === c ? 'scale(1.15)' : 'scale(1)',
                      }}
                      title={`Select color ${c}`}
                    />
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                {containerData.onToggleCollapse && (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
                    onClick={() => containerData.onToggleCollapse(selectedNode.id)}
                  >
                    {containerData.isCollapsed ? (
                      <>
                        <ChevronDown size={14} />
                        <span>Expand</span>
                      </>
                    ) : (
                      <>
                        <ChevronUp size={14} />
                        <span>Collapse</span>
                      </>
                    )}
                  </button>
                )}
                {containerData.onUngroup && (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    style={{ flex: 1 }}
                    onClick={() => containerData.onUngroup(selectedNode.id)}
                  >
                    Ungroup
                  </button>
                )}
              </div>

              {onSaveGroupToLibrary && (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 6,
                    marginTop: 10,
                    width: '100%',
                    backgroundColor: `${activeColor}15`,
                    borderColor: `${activeColor}40`,
                    color: activeColor,
                    fontWeight: 600,
                  }}
                  onClick={() => onSaveGroupToLibrary(selectedNode)}
                  title="Save this entire Group Area to the Question Group Library"
                >
                  <BookmarkPlus size={14} />
                  <span>Save Group to Library</span>
                </button>
              )}

              {/* Child Elements Preview List */}
              {childQuestions.length > 0 && (
                <div className="form-group" style={{ marginTop: 16 }}>
                  <div className="flex-between" style={{ marginBottom: 6 }}>
                    <label className="form-label" style={{ fontWeight: 600 }}>
                      Group Elements ({childQuestions.length})
                    </label>
                    <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>Contained items</span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 6,
                      maxHeight: 200,
                      overflowY: 'auto',
                      padding: 4,
                    }}
                  >
                    {childQuestions.map((cq, idx) => {
                      const qd = cq.data as any;
                      let typeBadge = qd.answer_type || 'question';
                      let labelText = `Q${qd.question_id || '?'}: ${qd.question_bn || qd.question || 'Untitled Question'}`;
                      let badgeColor = activeColor;

                      if (cq.type === 'decision') {
                        typeBadge = 'DECISION';
                        badgeColor = '#f59e0b';
                        labelText = `Condition: ${qd.label || 'Decision'} (${qd.conditionType || 'match'}: ${qd.comparisonValue ?? 'Yes'})`;
                      } else if (cq.type === 'groupJump') {
                        typeBadge = 'JUMP';
                        badgeColor = '#8b5cf6';
                        labelText = `Jump to: ${qd.targetGroupTitle || 'Group Jump'}`;
                      } else if (cq.type === 'start') {
                        typeBadge = 'START';
                        badgeColor = '#10b981';
                        labelText = `Start: ${qd.label || 'Group Start Point'}`;
                      } else if (cq.type === 'end') {
                        typeBadge = 'END';
                        badgeColor = '#ef4444';
                        labelText = `End: ${qd.label || 'Group End / Submit'}`;
                      } else if (cq.type === 'process') {
                        typeBadge = 'PROCESS';
                        badgeColor = '#6366f1';
                        labelText = `Process: ${qd.label || 'Action Step'}`;
                      } else if (cq.type === 'document') {
                        typeBadge = 'DOCUMENT';
                        badgeColor = '#06b6d4';
                        labelText = `Output: ${qd.label || 'Document PDF'}`;
                      }

                      return (
                        <div
                          key={cq.id}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                            padding: '6px 8px',
                            borderRadius: 6,
                            background: 'var(--bg-surface-elevated)',
                            border: '1px solid var(--border-subtle)',
                            fontSize: 11,
                          }}
                        >
                          <span
                            style={{
                              width: 18,
                              height: 18,
                              borderRadius: '50%',
                              background: 'var(--bg-surface)',
                              border: '1px solid var(--border-default)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: 10,
                              fontWeight: 700,
                              color: 'var(--text-muted)',
                              flexShrink: 0,
                            }}
                          >
                            {idx + 1}
                          </span>
                          <span
                            style={{
                              fontSize: 9,
                              fontWeight: 600,
                              padding: '1px 5px',
                              borderRadius: 4,
                              background: `${badgeColor}15`,
                              color: badgeColor,
                              border: `1px solid ${badgeColor}30`,
                              textTransform: 'uppercase',
                              flexShrink: 0,
                            }}
                          >
                            {typeBadge}
                          </span>
                          <span
                            className="bn-font"
                            style={{
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              color: 'var(--text-primary)',
                              flex: 1,
                            }}
                            title={labelText}
                          >
                            {labelText}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })()}

        {/* If Other Form Node (Start, End, Process, Document) */}
        {selectedNode &&
          selectedNode.type !== 'question' &&
          selectedNode.type !== 'decision' &&
          selectedNode.type !== 'groupJump' &&
          selectedNode.type !== 'groupContainer' &&
          selectedNode.type !== 'groupFrame' && (
            <div className="node-inspector-block">
              <div className="flex-between">
                <span className="badge-type">{selectedNode.type}</span>
                <button
                  className="icon-action-btn text-danger"
                  onClick={() => onDeleteNode(selectedNode.id)}
                  title="Delete"
                >
                  <Trash2 size={14} />
                </button>
              </div>

              {/* Parent Group Membership Indicator */}
              {(() => {
                const containerId = (selectedNode.data as any)?.containerId;
                const parentFrame = containerId ? nodes.find((n) => n.id === containerId) : null;
                const groupNum = (selectedNode.data as any)?.group || (parentFrame?.data as any)?.numericGroupId;
                if (!parentFrame && !groupNum) return null;
                const frameColor = (parentFrame?.data as any)?.color || '#6366f1';
                return (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, margin: '8px 0 12px 0', padding: '6px 10px', borderRadius: 6, background: `${frameColor}15`, border: `1px solid ${frameColor}35` }}>
                    <Layers size={13} style={{ color: frameColor }} />
                    <span style={{ fontSize: 11, fontWeight: 600, color: frameColor }}>
                      Group #{groupNum || 1}
                    </span>
                    {parentFrame && (
                      <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                        • {(parentFrame.data as any)?.titleBn || (parentFrame.data as any)?.title || 'Group Area'}
                      </span>
                    )}
                  </div>
                );
              })()}

              <div className="form-group">
                <label className="form-label">Label</label>
                <input
                  type="text"
                  className="form-input"
                  value={(selectedNode.data as any).label || ''}
                  onChange={(e) =>
                    onUpdateNodeData(selectedNode.id, {
                      ...selectedNode.data,
                      label: e.target.value,
                    })
                  }
                />
              </div>
            </div>
          )}

        {/* If Nothing Selected: Main Survey & Group Settings */}
        {!selectedNode && !selectedEdge && (
          <div className="group-settings-block">
            {/* Survey Title (English) */}
            <div className="form-group">
              <label className="form-label">Survey Title (English)</label>
              <input
                type="text"
                className="form-input"
                value={activeProject?.title || ''}
                onChange={(e) => onUpdateProject?.({ title: e.target.value })}
                placeholder="e.g. Farmer KYC & Land Survey"
              />
            </div>

            {/* Survey Title (Bengali) */}
            <div className="form-group">
              <label className="form-label">Survey Title (Bengali)</label>
              <input
                type="text"
                className="form-input bn-font"
                value={activeProject?.titleBn || ''}
                onChange={(e) => onUpdateProject?.({ titleBn: e.target.value })}
                placeholder="যেমন: কৃষক কেওয়াইসি ও জমি জরিপ"
              />
            </div>

            {/* Survey Description */}
            <div className="form-group">
              <label className="form-label">Survey Description</label>
              <textarea
                className="form-textarea"
                rows={2}
                value={activeProject?.description || ''}
                onChange={(e) => onUpdateProject?.({ description: e.target.value })}
                placeholder="Brief objective of this survey..."
              />
            </div>

            <div className="form-row">
              <div className="form-group flex-1">
                <label className="form-label">Current Group #</label>
                <input
                  type="number"
                  className="form-input"
                  value={groupMeta.groupNumber}
                  onChange={(e) =>
                    onUpdateGroupMeta({ groupNumber: parseInt(e.target.value) || 1 })
                  }
                />
              </div>

              <div className="form-group flex-1">
                <label className="form-label">Total Groups</label>
                <input
                  type="number"
                  className="form-input"
                  value={groupMeta.totalGroups}
                  onChange={(e) =>
                    onUpdateGroupMeta({ totalGroups: parseInt(e.target.value) || 1 })
                  }
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Next Group Available?</label>
              <div
                className={`toggle-pill ${groupMeta.hasNextGroup ? 'is-checked' : ''}`}
                onClick={() =>
                  onUpdateGroupMeta({ hasNextGroup: !groupMeta.hasNextGroup })
                }
              >
                <CheckCircle size={14} />
                <span>
                  {groupMeta.hasNextGroup ? 'Next Group Exists (true)' : 'Last Step / Submit (false)'}
                </span>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Group Instruction (Bengali)</label>
              <textarea
                className="form-textarea bn-font"
                rows={3}
                value={groupMeta.instruction}
                onChange={(e) => onUpdateGroupMeta({ instruction: e.target.value })}
                placeholder="গ্রুপের সারসংক্ষেপ বা সাধারণ নির্দেশাবলী..."
              />
            </div>

            <div className="info-tip-box">
              <HelpCircle size={16} className="tip-icon" />
              <div className="tip-text">
                Click on any question node or connecting line in the canvas to inspect its validation rules.
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
