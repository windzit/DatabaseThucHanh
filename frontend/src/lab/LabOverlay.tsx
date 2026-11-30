import { useCallback, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Copy,
  Database,
  RefreshCw,
  Shield,
  ShieldAlert,
  Terminal,
  X,
} from 'lucide-react';
import { useLabShortcut } from '../context/LabShortcutContext';
import { apiRequest } from '../services/api';
import { useToast } from '../components/ui/Toast';
import {
  drawerRightVariants,
  overlayBackdropVariants,
  SPRING_SNAPPY,
  TRANSITION_FAST,
} from '../utils/motion';
import { SQLI_CHEATSHEET, type PagePayloadGroup } from './data/sqliCheatsheet';

interface LabStatusData {
  mode: 'VULNERABLE' | 'SECURE';
  lastQuery: {
    endpoint: string;
    mode: 'VULNERABLE' | 'SECURE';
    sql: string;
    rowCount: number;
    error?: string;
    timestamp: string;
  } | null;
}

function resolveRouteFromPath(
  pathname: string
): PagePayloadGroup['route'] {
  if (pathname === '/login') return '/login';
  if (pathname === '/transactions') return '/transactions';
  if (pathname === '/account') return '/account';
  if (pathname === '/settings') return '/settings';
  return '/';
}

export default function LabOverlay({ open = true }: { open?: boolean }) {
  const { closeLab } = useLabShortcut();
  const { showToast } = useToast();
  const location = useLocation();

  const currentRoute = resolveRouteFromPath(location.pathname);
  const [selectedRoute, setSelectedRoute] =
    useState<PagePayloadGroup['route']>(currentRoute);
  const [status, setStatus] = useState<LabStatusData>({
    mode: 'VULNERABLE',
    lastQuery: null,
  });
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [switchingMode, setSwitchingMode] = useState(false);
  const [resetting, setResetting] = useState(false);

  const fetchStatus = useCallback(async () => {
    try {
      const { data } = await apiRequest<LabStatusData>('/lab/status');
      setStatus(data);
    } catch {
      // Ignore if backend unreachable
    }
  }, []);

  useEffect(() => {
    setSelectedRoute(resolveRouteFromPath(location.pathname));
  }, [location.pathname]);

  useEffect(() => {
    if (open) {
      void fetchStatus();
    }
  }, [open, fetchStatus]);

  const handleToggleMode = async (nextMode: 'VULNERABLE' | 'SECURE') => {
    setSwitchingMode(true);
    try {
      const { message } = await apiRequest<{ mode: 'VULNERABLE' | 'SECURE' }>(
        '/lab/mode',
        {
          method: 'POST',
          body: JSON.stringify({ mode: nextMode }),
        }
      );
      setStatus((prev) => ({ ...prev, mode: nextMode }));
      showToast(message ?? `Đã chuyển chế độ ${nextMode}`, {
        variant: 'info',
      });
    } finally {
      setSwitchingMode(false);
    }
  };

  const handleResetDemo = async () => {
    setResetting(true);
    try {
      const { data, message } = await apiRequest<LabStatusData>(
        '/lab/reset-demo',
        { method: 'POST' }
      );
      setStatus(data);
      showToast(message ?? 'Đã khôi phục dữ liệu mặc định.', {
        variant: 'success',
      });
    } finally {
      setResetting(false);
    }
  };

  const handleCopy = async (id: string, payload: string) => {
    try {
      await navigator.clipboard.writeText(payload);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1500);
    } catch {
      showToast(
        'Trình duyệt không hỗ trợ tự copy, vui lòng bôi đen copy thủ công.',
        {
          variant: 'error',
        }
      );
    }
  };

  const activeGroup =
    SQLI_CHEATSHEET.find((g) => g.route === selectedRoute) ?? SQLI_CHEATSHEET[0];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          variants={overlayBackdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-50 flex justify-end bg-[#050810]/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="SQLi Quick Menu"
        >
          <motion.div
            variants={drawerRightVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="w-full max-w-xl h-full bg-cyber-950 text-slate-100 border-l border-slate-800/90 shadow-cyber-panel flex flex-col"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-slate-800/80 bg-cyber-900/90 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center shrink-0 shadow-[0_0_18px_-4px_rgba(34,211,238,0.45)]">
                  <Terminal className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="text-sm font-bold text-white truncate tracking-tight">
                      SQLi Quick Menu (Copy &amp; Thử trực tiếp trên Web)
                    </h2>
                  </div>
                  <p className="text-[11px] text-slate-400 font-mono truncate mt-0.5">
                    Route: <span className="text-cyan-300">{location.pathname}</span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeLab}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/70 text-slate-200 text-xs font-medium shrink-0 transition-colors active:scale-[0.97]"
              >
                <X className="w-3.5 h-3.5" />
                <span className="font-mono text-[11px]">Esc</span>
              </button>
            </div>

            {/* Mode Switch & Reset */}
            <div className="px-5 py-3 border-b border-slate-800/80 bg-cyber-900/50 flex flex-wrap items-center justify-between gap-2.5 shrink-0">
              <div className="flex items-center gap-1 bg-cyber-950 p-1 rounded-xl border border-slate-800/90">
                <button
                  type="button"
                  disabled={switchingMode}
                  onClick={() => void handleToggleMode('VULNERABLE')}
                  className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    status.mode === 'VULNERABLE'
                      ? 'text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {status.mode === 'VULNERABLE' && (
                    <motion.span
                      layoutId="lab-mode-pill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-lg bg-rose-600/90 border border-rose-400/30 shadow-[0_0_14px_-2px_rgba(244,63,94,0.6)]"
                    />
                  )}
                  <ShieldAlert className="w-3.5 h-3.5 relative z-10" />
                  <span className="relative z-10">Vulnerable (Thực tế)</span>
                </button>
                <button
                  type="button"
                  disabled={switchingMode}
                  onClick={() => void handleToggleMode('SECURE')}
                  className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    status.mode === 'SECURE'
                      ? 'text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {status.mode === 'SECURE' && (
                    <motion.span
                      layoutId="lab-mode-pill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-lg bg-emerald-600/90 border border-emerald-400/30 shadow-[0_0_14px_-2px_rgba(16,185,129,0.6)]"
                    />
                  )}
                  <Shield className="w-3.5 h-3.5 relative z-10" />
                  <span className="relative z-10">Secure (Đã vá)</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => void fetchStatus()}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/60 text-[11px] font-medium text-slate-200 transition-colors active:scale-[0.97]"
                  title="Xem SQL vừa chạy"
                >
                  <Database className="w-3 h-3 text-cyan-400" />
                  <span>SQL vừa chạy</span>
                </button>
                <button
                  type="button"
                  disabled={resetting}
                  onClick={() => void handleResetDemo()}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-[11px] font-medium text-amber-300 transition-colors active:scale-[0.97]"
                >
                  <RefreshCw
                    className={`w-3 h-3 ${resetting ? 'animate-spin' : ''}`}
                  />
                  <span>Reset DB</span>
                </button>
              </div>
            </div>

            {/* Last Executed SQL Telemetry */}
            <AnimatePresence>
              {status.lastQuery && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={TRANSITION_FAST}
                  className={`mx-5 mt-3 rounded-xl p-3 space-y-1.5 shrink-0 border ${
                    status.lastQuery.mode === 'VULNERABLE'
                      ? 'bg-rose-950/20 border-rose-500/30'
                      : 'bg-emerald-950/20 border-emerald-500/30'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-mono text-cyan-300 flex items-center gap-1.5">
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          status.lastQuery.error
                            ? 'bg-rose-400'
                            : 'bg-emerald-400'
                        }`}
                      />
                      {status.lastQuery.endpoint} · {status.lastQuery.mode}
                    </span>
                    <span
                      className={`font-mono font-semibold tabular-nums ${
                        status.lastQuery.error
                          ? 'text-rose-400'
                          : 'text-emerald-400'
                      }`}
                    >
                      {status.lastQuery.error
                        ? 'SQL Error'
                        : `${status.lastQuery.rowCount} rows`}
                    </span>
                  </div>
                  <pre className="text-[11px] font-mono text-amber-200 bg-black/35 rounded-lg px-2.5 py-2 border border-white/5 whitespace-pre-wrap break-all max-h-24 overflow-y-auto cyber-scroll">
                    {status.lastQuery.sql}
                  </pre>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Page Tabs */}
            <div className="px-5 pt-3 pb-2.5 border-b border-slate-800/80 flex flex-wrap gap-1.5 shrink-0">
              {SQLI_CHEATSHEET.map((group) => {
                const isCurrent = group.route === currentRoute;
                const isActive = group.route === selectedRoute;
                return (
                  <button
                    key={group.route}
                    type="button"
                    onClick={() => setSelectedRoute(group.route)}
                    className={`relative px-3 py-1.5 rounded-xl text-xs font-medium transition-colors border ${
                      isActive
                        ? 'border-cyan-400/50 text-white'
                        : 'bg-cyber-900/70 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="lab-page-tab"
                        transition={SPRING_SNAPPY}
                        className="absolute inset-0 rounded-xl bg-gradient-to-b from-blue-600/90 to-blue-700/90 shadow-[0_0_16px_-4px_rgba(37,99,235,0.65)]"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      {group.label}
                      {isCurrent && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-white/15 text-cyan-100 font-semibold">
                          Đang mở
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Payload List */}
            <div className="flex-1 overflow-y-auto cyber-scroll p-5 space-y-3">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeGroup.route}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={TRANSITION_FAST}
                  className="space-y-3"
                >
                  {activeGroup.items.map((item, idx) => {
                    const copied = copiedId === item.id;
                    return (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ ...TRANSITION_FAST, delay: idx * 0.03 }}
                        className="cyber-surface rounded-2xl border border-slate-800/90 hover:border-cyan-500/30 p-4 space-y-2.5 transition-colors"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="text-xs sm:text-sm font-semibold text-white leading-snug">
                              {item.title}
                            </h3>
                            <p className="text-[11px] text-cyan-400/90 mt-0.5 font-medium">
                              {item.targetField}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => void handleCopy(item.id, item.payload)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 whitespace-nowrap transition-all active:scale-[0.96] ${
                              copied
                                ? 'bg-emerald-600 text-white shadow-[0_0_14px_-2px_rgba(16,185,129,0.55)]'
                                : 'bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_12px_-3px_rgba(37,99,235,0.55)]'
                            }`}
                          >
                            {copied ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>Đã copy</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>

                        <pre className="rounded-xl bg-[#050810] border border-slate-800/90 px-3.5 py-2.5 text-xs font-mono text-amber-300 whitespace-pre-wrap break-all select-all leading-relaxed">
                          {item.payload}
                        </pre>

                        <p className="text-[11px] text-slate-400 leading-relaxed">
                          {item.note}
                        </p>
                      </motion.div>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="px-5 py-2.5 border-t border-slate-800/80 bg-cyber-900/90 text-[11px] text-slate-400 flex items-center justify-between shrink-0">
              <span>Dán trực tiếp lệnh vào ô nhập trên trang web rồi bấm nút thực hiện.</span>
              <kbd className="font-mono px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300">
                Shift + CapsLock
              </kbd>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
