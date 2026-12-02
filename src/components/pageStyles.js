// Editorial "printed manual" layer shared by the landing and 404 pages.
// Scoped to `.page` so the converter and admin keep their own design.
export const PAGE_STYLES = `
.page {
  --page-bg: #f5f1e8;
  --page-surface: #fffdf7;
  --page-text: #1b1a17;
  --page-muted: #5e574c;
  --page-line: #ddd5c5;
  --page-line-strong: #b8ae9c;
  --page-accent: #0a6a9e;
  --page-accent-ink: #07527b;
  --page-wash: #eadfc9;
  --page-code-bg: #1c1a16;
  --page-code-text: #f2ecdf;
  --page-display: 'Archivo', 'Inter', 'PingFang SC', 'Microsoft YaHei', sans-serif;
  --page-body: 'Inter', 'PingFang SC', 'Microsoft YaHei', sans-serif;
  --page-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
  position: relative;
  isolation: isolate;
  background: var(--page-bg);
  color: var(--page-text);
  font-family: var(--page-body);
}

html.dark .page,
.dark .page {
  --page-bg: #14120f;
  --page-surface: #1c1915;
  --page-text: #f0e9dc;
  --page-muted: #a79d8d;
  --page-line: #34302a;
  --page-line-strong: #4c463d;
  --page-accent: #7fb6d6;
  --page-accent-ink: #a9d3e8;
  --page-wash: #2a251f;
  --page-code-bg: #0f0e0c;
  --page-code-text: #eee6d6;
}

.page-display {
  font-family: var(--page-display);
  font-weight: 600;
  letter-spacing: -0.035em;
  line-height: 1.04;
}

.page-accent {
  color: var(--page-accent-ink);
}

.page-mono {
  font-family: var(--page-mono);
  font-variant-numeric: tabular-nums;
}

.page-kicker {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  color: var(--page-muted);
  font-size: 0.8rem;
}

.page-kicker-mark {
  display: inline-block;
  width: 1.75rem;
  height: 2px;
  background: var(--page-accent);
}

.page-meta {
  color: var(--page-muted);
  font-family: var(--page-mono);
  font-size: 0.7rem;
  line-height: 1.8;
}

.page-btn,
.page-btn-ghost {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  min-height: 46px;
  padding: 0.7rem 1.15rem;
  border: 1px solid var(--page-text);
  border-radius: 0;
  font-size: 0.92rem;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 150ms ease, color 150ms ease, border-color 150ms ease;
}

.page-btn {
  background: var(--page-text);
  color: var(--page-bg);
}

.page-btn:hover {
  background: var(--page-accent);
  border-color: var(--page-accent);
  color: #fff;
}

.page-btn-ghost {
  background: transparent;
  color: var(--page-text);
  border-color: var(--page-line-strong);
}

.page-btn-ghost:hover {
  border-color: var(--page-accent);
  color: var(--page-accent-ink);
  background: var(--page-surface);
}

.page-btn:focus-visible,
.page-btn-ghost:focus-visible,
.page-link:focus-visible {
  outline: 2px solid var(--page-accent);
  outline-offset: 3px;
}

.page-link {
  color: var(--page-accent-ink);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.22em;
}

.page-link:hover {
  color: var(--page-text);
}

.page-spec {
  background: var(--page-surface);
  border: 1px solid var(--page-line-strong);
  border-top: 3px solid var(--page-text);
}

.page-spec-row {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.15rem 0.75rem;
  border-top: 1px solid var(--page-line);
  padding: 0.8rem 0;
}

.page-spec-row:first-child {
  border-top: 0;
}

.page-label {
  color: var(--page-muted);
  font-family: var(--page-mono);
  font-size: 0.7rem;
  line-height: 1.7;
}

.page-code {
  direction: ltr;
  text-align: left;
  overflow-x: auto;
  background: var(--page-code-bg);
  color: var(--page-code-text);
  font-family: var(--page-mono);
  font-size: 0.78rem;
  line-height: 1.9;
  padding: 1rem 1.15rem;
}

.page-code .c {
  color: #958a79;
}

.page-code .p {
  color: #7fb6d6;
}

.page-rule {
  border-top: 1px solid var(--page-line);
}

.page-rise {
  animation: page-rise 520ms cubic-bezier(0.22, 0.8, 0.3, 1) both;
}

.page-d2 {
  animation-delay: 90ms;
}

.page-d3 {
  animation-delay: 160ms;
}

@keyframes page-rise {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .page-rise {
    animation: none;
  }
}

[dir='rtl'] .page-mono,
[dir='rtl'] .page-label {
  letter-spacing: 0;
}

[dir='rtl'] .page-arrow {
  transform: scaleX(-1);
}

[dir='rtl'] .page-code {
  direction: ltr;
}
`;
