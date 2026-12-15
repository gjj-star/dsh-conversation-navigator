window.__ModuleLoader__.load({
	id: "dsh-conversation-navigator",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		const React = require("react");
		/* ---------- 宿主导出集中取用（唯一引入点, 便于随 DSH 升级核对） ----------
		   DSH 0.1.7 起把图标导出从「尺寸后缀」(IconXxxOutline16) 静默改为「字重后缀」
		   (IconXxxOutlineRegular / Medium, 旧名被直接移除)。解构出 undefined 再交给 React
		   渲染会抛 minified error #130, 并让整个 slot 被判为崩溃, 故这里按 新名 → 旧名
		   依次解析; 缺失时打印可诊断的报错并退化为占位组件, 保证面板本体仍能渲染。 */
		const primitives = require("@deepseek-ai/dsh-client-ui-primitives");
		function MissingIcon() {
			return React.createElement("span", { className: "cnvnav-icon-missing", "aria-hidden": "true" });
		}
		function MissingButton(props) {
			return React.createElement("button", {
				type: "button", className: props.className, onClick: props.onClick,
				disabled: props.disabled, title: props.title,
			}, props.icon === undefined ? null : props.icon, props.children === undefined ? null : props.children);
		}
		function MissingTooltip(props) {
			return React.createElement(React.Fragment, null, props.children === undefined ? null : props.children);
		}
		const pickHostExport = (names, fallback) => {
			for (const name of names) if (primitives[name] !== undefined) return primitives[name];
			return fallback;
		};
		const Button = pickHostExport(["Button"], MissingButton);
		const Tooltip = pickHostExport(["Tooltip"], MissingTooltip);
		/* 图标: Regular(描边 1, DSH 自家插件主用) → Medium(描边 1.3) → 无后缀 → 旧数字后缀 */
		const IconCloseOutline = pickHostExport(["IconCloseOutlineRegular", "IconCloseOutlineMedium", "IconCloseOutline", "IconCloseOutline16"], MissingIcon);
		const IconSearchOutline = pickHostExport(["IconSearchOutlineRegular", "IconSearchOutlineMedium", "IconSearchOutline", "IconSearchOutline16"], MissingIcon);
		/* 缺导出时给出可诊断的报错(而不是渲染期 minified React #130) */
		const missingHostExports = [];
		if (primitives.Button === undefined) missingHostExports.push("Button");
		if (primitives.Tooltip === undefined) missingHostExports.push("Tooltip");
		if (IconCloseOutline === MissingIcon) missingHostExports.push("IconCloseOutline{Regular|Medium|16}");
		if (IconSearchOutline === MissingIcon) missingHostExports.push("IconSearchOutline{Regular|Medium|16}");
		if (missingHostExports.length > 0) {
			console.error("[dsh-conversation-navigator] @deepseek-ai/dsh-client-ui-primitives 缺少导出: " + missingHostExports.join(", ")
				+ " —— 已退化为占位组件渲染; 请核对 DSH 版本与本插件的 peerDependencies。");
		}

/* ---------- 自绘图标: Lucide (ISC License, https://lucide.dev)
		   24px 网格 / 2px 描边 / 圆角线帽, 与 DSH 官方描边图标同一视觉语言 ---------- */
	function ToggleIcon() {
		return React.createElement("svg", {
			viewBox: "0 0 24 24", width: 14, height: 14, fill: "none",
			stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round",
			"aria-hidden": true,
		},
			React.createElement("path", { d: "M3 5h.01" }),
			React.createElement("path", { d: "M3 12h.01" }),
			React.createElement("path", { d: "M3 19h.01" }),
			React.createElement("path", { d: "M8 5h13" }),
			React.createElement("path", { d: "M8 12h13" }),
			React.createElement("path", { d: "M8 19h13" }),
		);
	}
	function LoadEarlierIcon() {
		return React.createElement("svg", {
			viewBox: "0 0 24 24", width: 14, height: 14, fill: "none",
			stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round",
			"aria-hidden": true,
		},
			React.createElement("path", { d: "M5 3h14" }),
			React.createElement("path", { d: "m18 13-6-6-6 6" }),
			React.createElement("path", { d: "M12 7v14" }),
		);
	}
	function LoadAllIcon() {
		return React.createElement("svg", {
			viewBox: "0 0 24 24", width: 14, height: 14, fill: "none",
			stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round",
			"aria-hidden": true,
		},
			React.createElement("path", { d: "m17 11-5-5-5 5" }),
			React.createElement("path", { d: "m17 18-5-5-5 5" }),
		);
	}
	function JumpLatestIcon() {
		return React.createElement("svg", {
			viewBox: "0 0 24 24", width: 14, height: 14, fill: "none",
			stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round",
			"aria-hidden": true,
		},
			React.createElement("path", { d: "M12 17V3" }),
			React.createElement("path", { d: "m6 11 6 6 6-6" }),
			React.createElement("path", { d: "M19 21H5" }),
		);
	}
	function CollapseAllIcon() {
		return React.createElement("svg", {
			viewBox: "0 0 24 24", width: 14, height: 14, fill: "none",
			stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round",
			"aria-hidden": true,
		},
			React.createElement("path", { d: "m14 10 7-7" }),
			React.createElement("path", { d: "M20 10h-6V4" }),
			React.createElement("path", { d: "m3 21 7-7" }),
			React.createElement("path", { d: "M4 14h6v6" }),
		);
	}

	function SwitchTurnsIcon() {
		return React.createElement("svg", {
			viewBox: "0 0 24 24", width: 14, height: 14, fill: "none",
			stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round",
			"aria-hidden": true,
		},
			React.createElement("path", { d: "M8 3 4 7l4 4" }),
			React.createElement("path", { d: "M4 7h16" }),
			React.createElement("path", { d: "m16 21 4-4-4-4" }),
			React.createElement("path", { d: "M20 17H4" }),
		);
	}

	function PinIcon() {
		return React.createElement("svg", {
			viewBox: "0 0 24 24", width: 14, height: 14, fill: "none",
			stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round",
			"aria-hidden": true,
		},
			React.createElement("path", { d: "M12 17v5" }),
			React.createElement("path", { d: "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" }),
		);
	}

		/* ---------- own stylesheet (static packages have no styles builtin) ---------- */
		const CSS = `
.cnvnav-panel {
  position: fixed; z-index: 9999; width: 288px;
  /* 显式 border-box: 面板有 1px 边框, 若按默认 content-box, style.width(内容宽) 会与
     offsetWidth/rect.width(含边框) 差 2px, 拖拽缩放的几何换算会因此逐帧漂移 */
  box-sizing: border-box;
  display: flex; flex-direction: column;
  pointer-events: auto;
  background: var(--dsw-alias-bg-overlay, #fff);
  border: 1px solid var(--dsw-alias-border-l1, rgba(128,128,128,.35));
  border-radius: 12px;
  box-shadow: 0 16px 48px rgba(0,0,0,.22);
  font-family: system-ui, -apple-system, 'Segoe UI', 'Microsoft YaHei', sans-serif;
  font-size: 12px;
  color: var(--dsw-alias-label-primary, #222);
  overflow: hidden;
  transition: opacity .18s ease, transform .18s ease;
}
.cnvnav-panel-hidden { opacity: 0; transform: translateY(-6px) scale(.985); pointer-events: none; }
.cnvnav-panel-unplaced { visibility: hidden; }
.cnvnav-head {
  display: flex; align-items: center; gap: 8px;
  padding: 10px 12px;
  border-bottom: 1px solid var(--dsw-alias-border-l1, rgba(128,128,128,.35));
}
.cnvnav-count { color: var(--dsw-alias-label-secondary, #888); font-size: 11px; white-space: nowrap; flex: none; }
/* 左下角拖拽缩放热区(普通面板): 仅圆角区域可拖, 无可见手柄 */
.cnvnav-resize-grip {
  position: absolute; left: 0; bottom: 0;
  width: 14px; height: 14px;
  cursor: nesw-resize;
  border-bottom-left-radius: 12px;
  touch-action: none;
  background: transparent;
}
.cnvnav-search { flex: none; display: flex; }
.cnvnav-turns-toggle { flex: none; display: flex; }
.cnvnav-close { margin-left: auto; }
.cnvnav-list {
  overflow-y: auto; padding: 6px; min-height: 0;
  display: flex; flex-direction: column; gap: 2px;
}
.cnvnav-group { display: flex; flex-direction: column; margin-bottom: 2px; }
.cnvnav-group-row {
  display: flex; align-items: stretch;
  border-radius: 8px; overflow: hidden;
  position: relative;
  transition: background .16s ease;
}
.cnvnav-group-row:hover { background: var(--dsw-alias-bg-layer-2, rgba(128,128,128,.12)); }
.cnvnav-group-row-active { background: color-mix(in srgb, var(--dsw-alias-brand-primary, #4f46e5) 13%, transparent); }
.cnvnav-group-row-active::before {
  content: ''; position: absolute; left: 6px; top: 6px; bottom: 6px;
  width: 3px; border-radius: 2px;
  background: var(--dsw-alias-brand-primary, #4f46e5);
}
.cnvnav-group-row-active:hover { background: color-mix(in srgb, var(--dsw-alias-brand-primary, #4f46e5) 18%, transparent); }
.cnvnav-group-row-active .cnvnav-group-title { color: var(--dsw-alias-brand-primary, #4f46e5); }
.cnvnav-group-row-active .cnvnav-group-sub { color: color-mix(in srgb, var(--dsw-alias-brand-primary, #4f46e5) 45%, var(--dsw-alias-label-secondary, #888)); }
.cnvnav-group-head-wrap { flex: 1; min-width: 0; display: flex; }
.cnvnav-group-head {
  width: 100%;
  display: flex; align-items: baseline; gap: 6px; text-align: left;
  border: none; background: transparent; cursor: pointer;
  padding: 5px 0 5px 17px;
  color: var(--dsw-alias-label-primary, #222);
}
.cnvnav-group-title { font-family: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', sans-serif); font-size: 14px; font-weight: 700; line-height: 20px; white-space: nowrap; transition: color .16s ease; }
.cnvnav-group-head .cnvnav-badge { align-self: center; }
.cnvnav-group-sub {
  color: var(--dsw-alias-label-secondary, #888);
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  flex: 1; min-width: 0;
}
.cnvnav-chevron-wrap { flex: none; display: flex; }
.cnvnav-chevron {
  min-width: 30px; align-self: stretch;
  display: flex; align-items: center; justify-content: center; gap: 3px;
  border: none; background: transparent; cursor: pointer;
  color: var(--dsw-alias-label-secondary, #888);
  font-size: 11px; line-height: 1; padding: 0 8px;
  white-space: nowrap;
  transition: color .16s ease, background .16s ease;
}
.cnvnav-chevron:hover { color: var(--dsw-alias-brand-primary, #4f46e5); background: var(--dsw-alias-bg-layer-2, rgba(128,128,128,.12)); }
.cnvnav-chevron-icon { flex: none; display: block; transition: transform .2s cubic-bezier(.4, 0, .2, 1); }
.cnvnav-chevron[aria-expanded="true"] .cnvnav-chevron-icon { transform: rotate(90deg); }
.cnvnav-chevron-count { font-size: 11px; line-height: 1; }
.cnvnav-steps { display: grid; grid-template-rows: 1fr; margin-top: 2px; transition: grid-template-rows .24s cubic-bezier(.4, 0, .2, 1), margin-top .24s cubic-bezier(.4, 0, .2, 1); }
.cnvnav-steps-collapsed { grid-template-rows: 0fr; margin-top: 0; }
.cnvnav-steps-inner { overflow: hidden; min-height: 0; display: flex; flex-direction: column; gap: 2px; }
.cnvnav-fade-item { animation: cnvnav-fade-up .2s ease-out backwards; }
@keyframes cnvnav-fade-up { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }
.cnvnav-item {
  display: flex; align-items: center; gap: 8px; width: 100%; text-align: left;
  border: none; background: transparent; cursor: pointer;
  padding: 5px 8px 5px 22px; border-radius: 8px; position: relative;
  color: var(--dsw-alias-label-primary, #222);
  transition: background .16s ease;
}
.cnvnav-item:hover { background: var(--dsw-alias-bg-layer-2, rgba(128,128,128,.12)); }
.cnvnav-item-active { background: color-mix(in srgb, var(--dsw-alias-brand-primary, #4f46e5) 13%, transparent); }
.cnvnav-item-active:hover { background: color-mix(in srgb, var(--dsw-alias-brand-primary, #4f46e5) 18%, transparent); }
.cnvnav-item-active .cnvnav-item-preview { color: color-mix(in srgb, var(--dsw-alias-brand-primary, #4f46e5) 60%, var(--dsw-alias-label-primary, #222)); }
.cnvnav-item-active::before,
.cnvnav-item-active::after {
  content: ''; position: absolute; left: 6px; width: 3px; border-radius: 2px;
  background: var(--dsw-alias-brand-primary, #4f46e5);
}
.cnvnav-item-active::before { top: 6px; height: calc(50% - 7.5px); }
.cnvnav-item-active::after { bottom: 6px; height: calc(50% - 7.5px); }
.cnvnav-badge {
  flex: none; min-width: 36px; box-sizing: border-box;
  display: inline-flex; align-items: center; justify-content: center;
  height: 19px; padding: 0 5px; border-radius: 4px;
  font-size: 10px; font-weight: 650; line-height: 1;
  letter-spacing: .035em; white-space: nowrap;
}
.cnvnav-badge-traj-user { color: var(--dsw-alias-state-business-primary, #4f46e5); background: var(--dsw-alias-state-business-tertiary, rgba(79,70,229,.14)); }
.cnvnav-badge-traj-context { color: color-mix(in srgb, var(--dsw-alias-state-success-primary, #0e9f6e) 68%, var(--dsw-alias-label-secondary, #888)); background: var(--dsw-alias-state-success-tertiary, rgba(14,159,110,.14)); }
.cnvnav-badge-traj-assistant { color: color-mix(in srgb, var(--dsw-alias-brand-primary-new-colorprimary-new-color, #7c3aed) 60%, var(--dsw-alias-state-error-secondary, #b91c1c)); background: color-mix(in srgb, color-mix(in srgb, var(--dsw-alias-brand-primary-new-colorprimary-new-color, #7c3aed) 55%, var(--dsw-alias-state-error-secondary, #b91c1c)) 15%, var(--dsw-alias-bg-layer-1, transparent)); }
.cnvnav-badge-traj-tool { color: var(--dsw-alias-state-warn-label, #b45309); background: var(--dsw-alias-state-warn-tertiary, rgba(180,83,9,.14)); }
.cnvnav-badge-traj-compacted { color: var(--dsw-alias-label-secondary, #888); background: var(--dsw-alias-bg-module-platform, rgba(128,128,128,.12)); }
.cnvnav-badge-other-command { color: #1d4ed8; background: rgba(29,78,216,.13); }
.cnvnav-badge-other-error { color: var(--dsw-alias-state-error-primary, #dc2626); background: color-mix(in srgb, var(--dsw-alias-state-error-primary, #dc2626) 14%, transparent); }
.cnvnav-badge-other-retry { color: #ea580c; background: rgba(234,88,12,.14); }
.cnvnav-badge-other-neutral { color: var(--dsw-alias-label-secondary, #888); background: var(--dsw-alias-bg-module-platform, rgba(128,128,128,.12)); }
.cnvnav-item-preview {
  flex: 1; min-width: 0; display: block;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  color: var(--dsw-alias-label-secondary, #888);
}
.cnvnav-item-time {
  flex: none; color: var(--dsw-alias-label-secondary, #888); font-size: 10px; opacity: .8;
}
.cnvnav-hl {
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary, #f59e0b) 30%, transparent);
  color: inherit; border-radius: 2px; padding: 0 1px; font-weight: 600;
}

.cnvnav-empty { padding: 18px 10px; text-align: center; color: var(--dsw-alias-label-secondary, #888); }
/* ---------- 极简模式 ---------- */
.cnvnav-mini-wrap {
  position: fixed; z-index: 9999; right: 12px;
  pointer-events: auto;
  transition: opacity .18s ease, transform .18s ease;
}
.cnvnav-mini-panel {
  width: 18px; height: 220px; overflow: hidden;
  position: relative;
  display: flex; flex-direction: column;
  background: transparent;
  border: 1px solid transparent;
  border-radius: 12px;
  box-shadow: none;
  transition: width .18s ease, background .16s ease, border-color .16s ease, box-shadow .16s ease;
}
.cnvnav-mini-wrap:hover .cnvnav-mini-panel {
  width: 288px;
  background: var(--dsw-alias-bg-overlay, #fff);
  border-color: var(--dsw-alias-border-l1, rgba(128,128,128,.35));
  box-shadow: 0 16px 48px rgba(0,0,0,.22);
}
.cnvnav-mini-fab {
  position: absolute; bottom: 100%; right: -8px;
  margin-bottom: 6px;
  display: flex;
}
.cnvnav-mini-list {
  flex: 1; min-height: 0; width: 288px; box-sizing: border-box;
  overflow-y: auto; padding: 4px;
  display: flex; flex-direction: column; gap: 2px;
}
/* dsweb 式滚动条: 只显示滑块, 无滑轨无上下按钮.
   面板列表与极简条统一为常显细白条(极简条收起时列表被裁剪,
   悬停展开后滑块自然可见). Chromium 用 webkit 伪元素
   (标准属性会令其失效), Firefox 用 @supports 标准属性 */
.cnvnav-list::-webkit-scrollbar,
.cnvnav-mini-list::-webkit-scrollbar { width: 4px; }
.cnvnav-list::-webkit-scrollbar-track,
.cnvnav-mini-list::-webkit-scrollbar-track { background: transparent; }
.cnvnav-list::-webkit-scrollbar-thumb,
.cnvnav-mini-list::-webkit-scrollbar-thumb {
  background: color-mix(in srgb, var(--dsw-alias-label-secondary, #888) 40%, transparent);
  border-radius: 2px;
}
.cnvnav-list::-webkit-scrollbar-button,
.cnvnav-mini-list::-webkit-scrollbar-button { display: none; width: 0; height: 0; }
.cnvnav-list::-webkit-scrollbar-corner,
.cnvnav-mini-list::-webkit-scrollbar-corner { background: transparent; }
@supports (-moz-appearance: none) {
  .cnvnav-list,
  .cnvnav-mini-list {
    scrollbar-width: thin;
    scrollbar-color: color-mix(in srgb, var(--dsw-alias-label-secondary, #888) 40%, transparent) transparent;
  }
}
.cnvnav-mini-item {
  flex: none; height: 28px; box-sizing: border-box; width: 100%;
  display: flex; align-items: center; text-align: left;
  border: none; background: transparent; cursor: pointer;
  padding: 5px 8px 5px 17px; border-radius: 8px; position: relative;
  color: var(--dsw-alias-label-secondary, #888);
  font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  transition: background .16s ease;
}
.cnvnav-mini-item:hover { background: var(--dsw-alias-bg-layer-2, rgba(128,128,128,.12)); }
/* 每行都有指示竖条: 非当前=掺前景色(浅色主题掺黑/深色主题掺白, 40%), 当前=品牌色实色 */
.cnvnav-mini-item::before {
  content: ''; position: absolute; left: 6px; top: 6px; bottom: 6px;
  width: 3px; border-radius: 2px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary, #222) 40%, transparent);
  transition: background .16s ease;
}
.cnvnav-mini-item-active {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary, #4f46e5) 13%, transparent);
  color: color-mix(in srgb, var(--dsw-alias-brand-primary, #4f46e5) 60%, var(--dsw-alias-label-primary, #222));
}
.cnvnav-mini-item-active::before { background: var(--dsw-alias-brand-primary, #4f46e5); }
.cnvnav-filter {
  flex: 1; min-width: 0; box-sizing: border-box;
  height: 28px; padding: 0 8px;
  border: 1px solid var(--dsw-alias-border-l1, rgba(128,128,128,.35));
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1, rgba(128,128,128,.06));
  color: var(--dsw-alias-label-primary, #222);
  font-family: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', sans-serif);
  font-size: 12px; outline: none;
  animation: cnvnav-search-in .16s ease-out;
}
.cnvnav-filter::placeholder { color: var(--dsw-alias-label-secondary, #888); }
.cnvnav-filter:focus { border-color: var(--dsw-alias-brand-primary, #4f46e5); }
@keyframes cnvnav-search-in {
  from { opacity: 0; transform: translateX(4px); }
  to { opacity: 1; transform: translateX(0); }
}
.cnvnav-topbar { display: flex; gap: 6px; margin: 6px 6px 0; }
.cnvnav-footer { display: flex; gap: 6px; margin: 0 6px 6px; }
.cnvnav-bar-btn { flex: 1; display: block; }
.cnvnav-bar-fill { width: 100%; }
/* ---------- 拖动定位与左对齐极简 ---------- */
.cnvnav-head { cursor: grab; touch-action: none; }
.cnvnav-dragging { cursor: grabbing; user-select: none; }
.cnvnav-dragging .cnvnav-head { cursor: grabbing; }
/* 模式切换按钮激活态: 与整行描边图标按钮同一视觉层级
   (实心 primary 填充夹在幽灵图标中间会显得"错位") */
.cnvnav-head button.cnvnav-toggle-on {
  color: var(--dsw-alias-brand-primary, #4f46e5);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary, #4f46e5) 13%, transparent);
}
.cnvnav-head button.cnvnav-toggle-on:hover {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary, #4f46e5) 20%, transparent);
}
.cnvnav-mini-wrap-left { right: auto; }
.cnvnav-mini-wrap-left .cnvnav-mini-fab { right: auto; left: -8px; }
`;

		/*
		 * Localization: every label is translated through the active DSH locale.
		 * Dictionary keys are the original Chinese strings so the panel's copy
		 * stays auditable in one place; other languages fall back to English.
		 */
		const MESSAGES = {
			zh: {
				"上下文": "上下文",
				"上下文已压缩": "上下文已压缩",
				"会话导航": "会话导航",
				"你": "你",
				"停靠回右侧": "停靠回右侧",
				"全部折叠": "全部折叠",
				"其他": "其他",
				"出错": "出错",
				"加载全部": "加载全部",
				"加载全部历史轮次": "加载全部历史轮次",
				"加载更早": "加载更早",
				"加载更早的一批轮次": "加载更早的一批轮次",
				"助手": "助手",
				"压缩": "压缩",
				"命令": "命令",
				"回到对话最新位置": "回到对话最新位置",
				"回到最新": "回到最新",
				"导航": "导航",
				"展开步次": "展开步次",
				"工具": "工具",
				"当前会话暂无对话节点": "当前会话暂无对话节点",
				"当前无展开的轮次": "当前无展开的轮次",
				"截断": "截断",
				"手动压缩": "手动压缩",
				"打开会话导航": "打开会话导航",
				"执行失败": "执行失败",
				"折叠所有已展开的轮次": "折叠所有已展开的轮次",
				"折叠步次": "折叠步次",
				"插话": "插话",
				"搜索关键词": "搜索关键词",
				"收起会话导航": "收起会话导航",
				"收起搜索": "收起搜索",
				"收起面板": "收起面板",
				"无匹配结果": "无匹配结果",
				"显示轮次": "显示轮次",
				"本轮出错": "本轮出错",
				"极简·左": "极简·左",
				"流程": "流程",
				"用户": "用户",
				"系统提示": "系统提示",
				"自动重试": "自动重试",
				"解除停靠(拖动头部定位)": "解除停靠(拖动头部定位)",
				"请输入关键词": "请输入关键词",
				"调用工具": "调用工具",
				"跳转到此位置": "跳转到此位置",
				"轮尾": "轮尾",
				"达到输出上限": "达到输出上限",
				"过程": "过程",
				"进行中…": "进行中…",
				"重试": "重试",
				"隐藏轮次": "隐藏轮次",
				"第 {n} 轮": "第 {n} 轮",
				" 工具": " 工具",
				" 子代理": " 子代理",
				" 条": " 条",
				"未知事件 ": "未知事件 ",
				"未知事件": "未知事件",
			},
			en: {
				"上下文": "Context",
				"上下文已压缩": "Context compacted",
				"会话导航": "Conversation navigation",
				"你": "You",
				"停靠回右侧": "Dock to the right",
				"全部折叠": "Collapse all",
				"其他": "Other",
				"出错": "Error",
				"加载全部": "Load all",
				"加载全部历史轮次": "Load the full turn history",
				"加载更早": "Load earlier",
				"加载更早的一批轮次": "Load an earlier page of turns",
				"助手": "Assistant",
				"压缩": "Compacted",
				"命令": "Command",
				"回到对话最新位置": "Jump to the latest position",
				"回到最新": "Latest",
				"导航": "Navigate",
				"展开步次": "Expand steps",
				"工具": "Tool",
				"当前会话暂无对话节点": "No conversation nodes yet",
				"当前无展开的轮次": "Nothing is expanded",
				"截断": "Truncated",
				"手动压缩": "Manual compaction",
				"打开会话导航": "Open conversation navigation",
				"执行失败": "Failed",
				"折叠所有已展开的轮次": "Collapse every expanded turn",
				"折叠步次": "Collapse steps",
				"插话": "Steering",
				"搜索关键词": "Search keywords",
				"收起会话导航": "Collapse conversation navigation",
				"收起搜索": "Close search",
				"收起面板": "Collapse panel",
				"无匹配结果": "No matches",
				"显示轮次": "Show turns",
				"本轮出错": "This turn failed",
				"极简·左": "Minimal (left)",
				"流程": "Workflow",
				"用户": "User",
				"系统提示": "System prompt",
				"自动重试": "Auto-retry",
				"解除停靠(拖动头部定位)": "Undock (drag header to place)",
				"请输入关键词": "Type a keyword",
				"调用工具": "Calling tools",
				"跳转到此位置": "Jump to this position",
				"轮尾": "Turn tail",
				"达到输出上限": "Output limit reached",
				"过程": "Process",
				"进行中…": "In progress…",
				"重试": "Retry",
				"隐藏轮次": "Hide turns",
				"第 {n} 轮": "Turn {n}",
				" 工具": " tools",
				" 子代理": " subagents",
				" 条": " items",
				"未知事件 ": "Unknown event ",
				"未知事件": "Unknown event",
			},
		};
		function apply(ctx) {
			const fallbackTranslate = (text, params) => {
				if (!params) return text;
				return text.replace(/\{(\w+)\}/g, (match, name) => (name in params ? String(params[name]) : match));
			};
			const locale = ctx.get("locale");
			let translate = fallbackTranslate;
			if (locale !== undefined && locale !== null && typeof locale.register === "function") {
				ctx.effect(() => locale.register("cnvnav", MESSAGES), "cnvnav: dictionaries");
				const bound = typeof locale.bind === "function" ? locale.bind("cnvnav") : undefined;
				if (typeof bound === "function") translate = bound;
			}
			let currentLocaleRev = locale !== undefined && locale !== null && typeof locale.getSnapshot === "function"
				? locale.getSnapshot().revision : 0;
			const slots = ctx.get("slots");
			if (slots === undefined) return;
			const timer = ctx.get("timer");
			const sessions = ctx.get("sessions");
			/* 宿主形态检测:官方 v0.1.2-rc.1 起引入 uiConversation 服务并把会话节点
			   数据从 session 快照挪到 chat target 快照。用 feature detection,
			不硬编码版本号。 */
			const uiConversation = ctx.get("uiConversation");
			const NEW_HOST = uiConversation !== undefined;
			/* 运行时只保证 exports.inject 声明的服务先就绪; uiConversation 未声明时
			   会在"已物化/未物化"之间随机翻转(apply 竞态), 导致宿主检测时好时坏。
			   这里提供实时重查, 供效果/布局在运行时使用, 不缓存负结果。 */
			const getUiConv = () => ctx.get("uiConversation");
			const isNewHostNow = () => getUiConv() !== undefined;

			/* own stylesheet with fiber-scoped cleanup */
			const styleEl = document.createElement("style");
			styleEl.setAttribute("data-dsh-cnvnav", "");
			styleEl.textContent = CSS;
			document.head.appendChild(styleEl);
			ctx.effect(() => () => {
				styleEl.remove();
				if (chatUnsub !== null) { chatUnsub(); chatUnsub = null; }
				if (projUnsub !== null) { projUnsub(); projUnsub = null; }
				refreshOutline = null;
			});

			/* ---------- shared store (toggle button + overlay panel) ---------- */
			/* 0.2.6: 键名升级 v2 —— 旧 v1 记录(0.2.5 时代)在新宿主下会以 viewMode:"full" 等旧值
			   覆盖新的 minimal-left 默认,导致"验收不过";升级后新宿主从干净默认开始 */
			const UI_KEY = "dsh-cnvnav:ui:v2";
			/* 极简·右(minimal)与新宿主官方 rail 视觉重叠,先注释掉保留代码,待有更好的共存方案再恢复 */
			const VIEW_MODES = ["full", "hidden", /* "minimal", */ "minimal-left"];
			function readUi() {
				try {
					const raw = window.localStorage.getItem(UI_KEY);
					if (!raw) return {};
					const o = JSON.parse(raw);
					const out = {};
					if (VIEW_MODES.indexOf(o.viewMode) !== -1) out.viewMode = o.viewMode;
					if (o.docked === true || o.docked === false) out.docked = o.docked;
					/* open 不持久化: 新宿主每次启动都从默认(关闭)开始,
					   避免重启/正常启动时面板被旧状态默认展开 */
					if (typeof o.panelWidth === "number" && o.panelWidth >= 240 && o.panelWidth <= 560) out.panelWidth = o.panelWidth;
					if (typeof o.panelHeight === "number" && o.panelHeight >= 90 && o.panelHeight <= 2000) out.panelHeight = o.panelHeight;
					if (o.userPos && typeof o.userPos.left === "number" && typeof o.userPos.top === "number"
						&& Number.isFinite(o.userPos.left) && Number.isFinite(o.userPos.top)) {
						out.userPos = { left: o.userPos.left, top: o.userPos.top };
					}
					return out;
				} catch (err) {
					return {};
				}
			}
			function persistUi() {
				try {
					window.localStorage.setItem(UI_KEY, JSON.stringify({
						viewMode: state.viewMode, docked: state.docked, userPos: state.userPos, panelWidth: state.panelWidth, panelHeight: state.panelHeight, open: state.open,
					}));
				} catch (err) { /* 隐私模式等场景忽略 */ }
			}
			const savedUi = readUi();
			let state = Object.assign({
				/* 双形态默认值:旧宿主保持全功能导航器(默认展开);
				   新宿主(官方内置 TurnNavigator 常显)默认关闭 + 极简·左,
				   与官方右侧 rail 零重叠,由用户主动呼出。 */
				open: NEW_HOST ? false : true, sessionId: null, outline: null, activeKey: null, expanded: {},
				hasMore: false, loadingOlder: false, loadingAll: false, localeRev: currentLocaleRev,
				viewMode: NEW_HOST ? "minimal-left" : "full", docked: true, userPos: null, panelWidth: 288, panelHeight: null,
			}, savedUi);
			const listeners = new Set();
			function setState(patch) {
				state = Object.assign({}, state, patch);
				listeners.forEach((fn) => { try { fn(); } catch (err) { console.error(err); } });
			}
			function subscribe(fn) { listeners.add(fn); return () => { listeners.delete(fn); }; }
			function useStore() {
				const [snap, setSnap] = React.useState(state);
				React.useEffect(() => subscribe(() => setSnap(state)), []);
				return snap;
			}

			/* ---------- history paging ---------- */
			let loadingAll = false;
			function loadOlderPage() {
				if (sessions === undefined) return;
				const sid = state.sessionId;
				if (sid === null) return;
				const binding = sessions.binding(sid);
				if (binding === undefined) return;
				binding.session.loadOlder().catch((err) => console.error(err));
			}
			async function loadAllPages() {
				if (sessions === undefined || loadingAll) return;
				const sid = state.sessionId;
				if (sid === null) return;
				const binding = sessions.binding(sid);
				if (binding === undefined) return;
				loadingAll = true;
				setState({ loadingAll: true });
				try {
					let guard = 0;
					while (binding.session.getSnapshot().hasMore && guard < 500) {
						await binding.session.loadOlder();
						guard += 1;
					}
				} catch (err) {
					console.error(err);
				} finally {
					loadingAll = false;
					setState({ loadingAll: false });
				}
			}

			/* ---------- outline derivation from ConversationSnapshot ---------- */
			const KIND_META = {
				"user": { labelKey: "你", cls: "traj-user" },
				"steering": { labelKey: "插话", cls: "traj-user" },
				"context": { labelKey: "上下文", cls: "traj-context" },
				"assistant-step": { labelKey: "助手", cls: "traj-assistant" },
				"tool-call": { labelKey: "工具", cls: "traj-tool" },
				"command": { labelKey: "命令", cls: "other-command" },
				"compaction": { labelKey: "压缩", cls: "traj-compacted" },
				"manual-compaction": { labelKey: "压缩", cls: "traj-compacted" },
				"turn-error": { labelKey: "出错", cls: "other-error" },
				"turn-max-tokens": { labelKey: "截断", cls: "other-error" },
				"model-retry": { labelKey: "重试", cls: "other-retry" },
				"workflow-run": { labelKey: "流程", cls: "other-neutral" },
				"unknown": { labelKey: "其他", cls: "other-neutral" },
			};
			function firstText(blocks) {
				if (!Array.isArray(blocks)) return null;
				for (const b of blocks) {
					/* 官方 user.content 为嵌套数组(多 part),递归展平提取 */
					if (Array.isArray(b)) {
						const inner = firstText(b);
						if (inner !== null) return inner;
						continue;
					}
					if (!b || typeof b !== "object") continue;
					if ((b.type === "text" || b.kind === "text") && typeof b.text === "string" && b.text.trim() !== "") return b.text;
				}
				return null;
			}
			/* Searchable dialogue text: user questions + agent actual dialogue only
			   (excludes context, tool calls, commands, compaction, reasoning, etc.) */
			function dialogueText(node) {
				const d = node && node.data;
				if (!d || typeof d !== "object") return null;
				if (node.kind === "user" || node.kind === "input-message") return firstText(d.content);
				if (node.kind === "assistant-step") {
					if (!Array.isArray(d.blocks)) return null;
					const parts = [];
					/* 官方 assistant.blocks 同样可能嵌套,先展平 */
					const flat = d.blocks.flatMap((x) => Array.isArray(x) ? x : [x]);
					for (const b of flat) {
						if (!b || typeof b !== "object") continue;
						if ((b.type === "text" || b.kind === "text") && typeof b.text === "string" && b.text.trim() !== "") parts.push(b.text.trim());
					}
					return parts.length > 0 ? parts.join(" ") : null;
				}
				return null;
			}
			/* Full user question text (all text blocks) for the hover bubble. */
		function fullDialogueText(node) {
			const d = node && node.data;
			if (!d || typeof d !== "object") return null;
			if (node.kind !== "user" && node.kind !== "input-message") return null;
			if (typeof d.content === "string") {
				const t = d.content.trim();
				return t === "" ? null : t;
			}
			if (!Array.isArray(d.content)) return null;
			const parts = [];
			/* 官方 user.content 为嵌套数组(多 part),先展平 */
			const flat = d.content.flatMap((x) => Array.isArray(x) ? x : [x]);
			for (const b of flat) {
				if (!b || typeof b !== "object") continue;
				if ((b.type === "text" || b.kind === "text") && typeof b.text === "string" && b.text.trim() !== "") parts.push(b.text.trim());
			}
			return parts.length > 0 ? parts.join("\n") : null;
		}
		function previewFor(node) {
				const d = node && node.data;
				if (!d || typeof d !== "object") return null;
				switch (node.kind) {
					case "user":
					case "steering":
					case "context":
						return firstText(d.content);
					case "assistant-step": {
						const text = firstText(d.blocks);
						if (text !== null) return text;
						if (Array.isArray(d.blocks) && d.blocks.some((b) => b && b.kind === "tool-call")) return translate("调用工具");
						return d.status === "running" ? translate("进行中…") : null;
					}
					case "tool-call": {
						const root = d.root;
						if (!root || typeof root !== "object") return null;
						if (root.isError === true) return translate("执行失败");
						const name = typeof root.name === "string" ? root.name
							: (root.call && typeof root.call.name === "string" ? root.call.name : null);
						return name;
					}
					case "command":
						return typeof d.name === "string" ? d.name + (typeof d.args === "string" && d.args !== "" ? " " + d.args : "") : null;
					case "compaction":
						return typeof d.summary === "string" ? d.summary : translate("上下文已压缩");
					case "manual-compaction": {
						const c = d.compaction;
						if (c && typeof c.summary === "string") return c.summary;
						return translate("手动压缩");
					}
					case "turn-error":
						return typeof d.message === "string" ? d.message : translate("本轮出错");
					case "turn-max-tokens":
						return translate("达到输出上限");
					case "model-retry": {
						const n = Array.isArray(d.attempts) ? d.attempts.length : 0;
						return translate("自动重试") + (n > 0 ? " ×" + n : "…");
					}
					case "unknown":
						return typeof d.type === "string" ? translate("未知事件 ") + d.type : translate("未知事件");
					default:
						return null;
				}
			}
			function timeOf(node) {
				const d = node && node.data;
				if (!d || typeof d !== "object") return null;
				const t = typeof d.time === "number" ? d.time
					: (d.root && typeof d.root.time === "number" ? d.root.time : null);
				return t;
			}
			function fmtTime(ms) {
				if (typeof ms !== "number" || !isFinite(ms)) return "";
				const d = new Date(ms);
				const h = d.getHours();
				const m = d.getMinutes();
				return (h < 10 ? "0" + h : h) + ":" + (m < 10 ? "0" + m : m);
			}
			function turnOf(node) {
				const loc = node && node.location;
				if (!loc) return null;
				if (loc.kind === "step" || loc.kind === "turn") return loc.turn.turn;
				return null;
			}
			function truncate(text, max) {
				if (typeof text !== "string") return "";
				if (text.length <= max) return text;
				return text.slice(0, max) + "…";
			}
			/* Localized "Turn N" title; the placeholder keeps word order free for translations. */
			function turnTitle(turn) {
				return translate("第 {n} 轮", { n: turn });
			}
			function deriveOutline(snap) {
				const empty = { groups: [], count: 0, byKey: {} };
				if (snap === null || snap === undefined) return empty;
				const order = snap.chat && snap.chat.order;
				const nodes = snap.chat && snap.chat.nodes;
				if (!Array.isArray(order) || nodes === undefined) return empty;
				const groups = [];
				const byKey = {};
				let current = null;
				let count = 0;
				for (const key of order) {
					const node = nodes.get(key);
					if (node === undefined) continue;
					const meta = KIND_META[node.kind] || KIND_META.unknown;
					const item = {
						key: node.key,
						kind: node.kind,
						label: translate(meta.labelKey),
						cls: meta.cls,
						preview: previewFor(node),
						search: dialogueText(node),
						full: fullDialogueText(node),
						time: fmtTime(timeOf(node)),
					};
					const turn = turnOf(node);
					if (turn === null) {
						groups.push({ turn: null, items: [item], gid: "x" + groups.length });
						count += 1;
						current = null;
						continue;
					}
					if (current === null || current.turn !== turn) {
						current = { turn: turn, items: [], gid: "t" + turn };
						groups.push(current);
					}
					current.items.push(item);
					count += 1;
				}
				for (const g of groups) {
					/* 轮次组头必须是人类消息(user): 官方节点序里 system-prompt / turn-process
					   的 anchorSeq 可能早于 user 而排在前面, 直接把 items[0] 当轮头会把
					   "系统提示"错当轮次主体。把首个 user 稳定提到最前, headKey/标题/
					   步次(slice(1)) 才能都对准用户消息。 */
					if (g.turn !== null) {
						const ui = g.items.findIndex((it) => it.kind === "user");
						if (ui > 0) {
							const u = g.items.splice(ui, 1)[0];
							g.items.unshift(u);
						}
					}
					const first = g.items[0];
					if (g.turn === null) {
						g.title = first.label;
						g.subtitle = truncate(first.preview || "", 60);
						g.headKey = first.key;
						g.headIsUser = false;
					} else {
						g.title = turnTitle(g.turn);
						const head = first.kind === "user" ? first : null;
						g.headKey = head ? head.key : first.key;
						g.headIsUser = head !== null;
						g.subtitle = truncate((head ? head.preview : first.preview) || "", 60);
					}
					for (const it of g.items) byKey[it.key] = g.gid;
				}
				return { groups: groups, count: count, byKey: byKey };
			}
			let cacheKey = null;
			let cacheLocaleRev = -1;
			let cacheValue = null;
			function selectOutline(snap) {
				if (snap !== cacheKey || cacheLocaleRev !== currentLocaleRev) {
					cacheKey = snap;
					cacheLocaleRev = currentLocaleRev;
					cacheValue = deriveOutline(snap);
				}
				return cacheValue;
			}

			/* ---------- 新宿主大纲:官方 v0.1.2-rc.1 起会话节点从 session 快照
			   挪到 chat target 快照(uiConversation.binding(...).target("chat"))。
			   走其 legacy 兼容投影(有序 nodes + turnEnds 轮次边界)派生大纲。 ---------- */
			const KIND_META_NEW = {
				"user": { labelKey: "你", cls: "traj-user" },
				"steering": { labelKey: "插话", cls: "traj-user" },
				"context": { labelKey: "上下文", cls: "traj-context" },
				"assistant-step": { labelKey: "助手", cls: "traj-assistant" },
				"tool-call": { labelKey: "工具", cls: "traj-tool" },
				"command": { labelKey: "命令", cls: "other-command" },
				"compaction": { labelKey: "压缩", cls: "traj-compacted" },
				"manual-compaction": { labelKey: "压缩", cls: "traj-compacted" },
				"model-retry": { labelKey: "重试", cls: "other-retry" },
				"turn-error": { labelKey: "出错", cls: "other-error" },
				"turn-max-tokens": { labelKey: "截断", cls: "other-error" },
				/* 官方 Chat 节点额外 renderer kind:
				   turn-process 回合过程折叠、turn-tail 轮尾、system-prompt 系统提示 */
				"turn-process": { labelKey: "过程", cls: "other-neutral" },
				"turn-tail": { labelKey: "轮尾", cls: "other-neutral" },
				"system-prompt": { labelKey: "系统提示", cls: "other-neutral" },
				"unknown": { labelKey: "其他", cls: "other-neutral" },
			};
			function previewForNew(node) {
				const d = node && node.data;
				if (!d || typeof d !== "object") return null;
				switch (node.kind) {
					case "user":
					case "steering":
					case "context":
						return firstText(d.content);
					case "assistant-step": {
						const text = firstText(d.blocks);
						if (text !== null) return text;
						if (Array.isArray(d.blocks) && d.blocks.some((b) => b && b.kind === "tool-call")) return translate("调用工具");
						return d.status === "running" ? translate("进行中…") : null;
					}
					case "tool-call": {
						/* data = ToolChatData { root: RunningToolCall | ToolResultNode } */
						const root = d.root;
						if (!root || typeof root !== "object") return null;
						if (root.isError === true) return translate("执行失败");
						const name = typeof root.name === "string" && root.name !== "" ? root.name
							: (root.call && typeof root.call.name === "string" ? root.call.name : null);
						return name !== null ? name : translate("工具");
					}
					case "command":
						return typeof d.name === "string" && d.name !== "" ? d.name + (typeof d.args === "string" && d.args !== "" ? " " + d.args : "") : translate("命令");
					case "manual-compaction": {
						const c = d.compaction;
						if (c && typeof c.summary === "string" && c.summary !== "") return c.summary;
						return translate("手动压缩");
					}
					case "compaction":
						return typeof d.summary === "string" && d.summary !== "" ? d.summary : translate("上下文已压缩");
					case "model-retry": {
						const n = Array.isArray(d.attempts) ? d.attempts.length : 0;
						return translate("自动重试") + (n > 0 ? " ×" + n : "…");
					}
					case "turn-error":
						return typeof d.message === "string" && d.message !== "" ? d.message : translate("本轮出错");
					case "turn-max-tokens":
						return translate("达到输出上限");
					case "turn-process": {
						const n = typeof d.toolCallCount === "number" ? d.toolCallCount : 0;
						const s = typeof d.subagentCount === "number" ? d.subagentCount : 0;
						return translate("过程") + (n > 0 ? " · " + n + translate(" 工具") : "") + (s > 0 ? " · " + s + translate(" 子代理") : "");
					}
					case "turn-tail":
						return null;
					case "system-prompt":
						return translate("系统提示");
					case "unknown":
						return typeof d.type === "string" ? translate("未知事件 ") + d.type : translate("未知事件");
					default:
						return null;
				}
			}
			function deriveOutlineNew(snap) {
				const empty = { groups: [], count: 0, byKey: {} };
				if (snap === null || snap === undefined) return empty;
				/* 官方 Chat 快照: order = 可见节点(按展示序), nodes = 键→节点存储。
				   只遍历 order 可见节点, 保证每个 item.key 都有对应 DOM 锚点
				   (data-chat-anchor-key = node.key)。被 turn-process 折叠隐藏的
				   "助手:调用工具" 等隐藏节点(无锚点)不再产生不可跳转的死行。 */
				const order = snap.order;
				const nodesMap = snap.nodes;
				if (!Array.isArray(order) || nodesMap === undefined || nodesMap === null || typeof nodesMap.get !== "function") return empty;
				function turnOfNode(node) {
					const loc = node !== null && node !== undefined ? node.location : undefined;
					if (loc === undefined || loc === null || typeof loc !== "object") return null;
					if (loc.kind === "turn" || loc.kind === "step") {
						const t = loc.turn;
						return t !== undefined && t !== null && typeof t.turn === "number" ? t.turn : null;
					}
					return null;
				}
				const groups = [];
				const byKey = {};
				let current = null;
				let count = 0;
				for (const key of order) {
					const node = nodesMap.get(key);
					if (node === undefined || node === null) continue;
					const meta = KIND_META_NEW[node.kind] || KIND_META_NEW.unknown;
					const item = {
						key: String(node.key !== undefined && node.key !== null ? node.key : node.anchorSeq),
						kind: node.kind,
						label: translate(meta.labelKey),
						cls: meta.cls,
						preview: previewForNew(node),
						search: dialogueText(node),
						full: fullDialogueText(node),
						time: fmtTime(timeOf(node)),
					};
					const turn = turnOfNode(node);
					if (turn === null) {
						groups.push({ turn: null, items: [item], gid: "x" + groups.length });
						count += 1;
						current = null;
						continue;
					}
					if (current === null || current.turn !== turn) {
						current = { turn: turn, items: [], gid: "t" + turn };
						groups.push(current);
					}
					current.items.push(item);
					count += 1;
				}
				for (const g of groups) {
					/* 轮次组头必须是人类消息(user): 官方节点序里 system-prompt / turn-process
					   的 anchorSeq 可能早于 user 而排在前面, 直接把 items[0] 当轮头会把
					   "系统提示"错当轮次主体。把首个 user 稳定提到最前, headKey/标题/
					   步次(slice(1)) 才能都对准用户消息。 */
					if (g.turn !== null) {
						const ui = g.items.findIndex((it) => it.kind === "user");
						if (ui > 0) {
							const u = g.items.splice(ui, 1)[0];
							g.items.unshift(u);
						}
					}
					const first = g.items[0];
					if (g.turn === null) {
						g.title = first.label;
						g.subtitle = truncate(first.preview || "", 60);
						g.headKey = first.key;
						g.headIsUser = false;
					} else {
						g.title = turnTitle(g.turn);
						const head = first.kind === "user" ? first : null;
						g.headKey = head ? head.key : first.key;
						g.headIsUser = head !== null;
						g.subtitle = truncate((head ? head.preview : first.preview) || "", 60);
					}
					for (const it of g.items) byKey[it.key] = g.gid;
				}
				return { groups: groups, count: count, byKey: byKey };
			}
			/* 投影合并:官方 turnOutline 投影(全会话 {turn, seq, prompt, response} 摘要),
			   与官方 rail 的 mergeTurnRailItems 同源。用它为缺失用户消息的轮次补一个
			   合成"你"条目, 并为加载窗口外的轮次生成纯投影分组。 */
			function mergeOutlineWithProjection(outline, proj) {
				if (outline === null || outline === undefined) return null;
				if (!Array.isArray(proj) || proj.length === 0) return null;
				const byTurn = {};
				for (const e of proj) {
					if (e === null || typeof e !== "object") continue;
					if (typeof e.turn !== "number" || !Number.isSafeInteger(e.turn)) continue;
					byTurn[e.turn] = e;
				}
				const groups = [];
				const byKey = {};
				let count = 0;
				let changed = false;
				for (const g of outline.groups) {
					const items = g.items.slice();
					const projE = byTurn[g.turn];
					const headIsUser = items.length > 0 && (items[0].kind === "user" || items[0].kind === "input-message");
					if (projE !== undefined && typeof projE.prompt === "string" && projE.prompt !== "" && !headIsUser) {
						items.unshift({
							key: "proj-" + g.turn + "-user",
							kind: "user", label: translate("你"), cls: "traj-user",
							preview: truncate(projE.prompt, 120),
							search: projE.prompt,
							full: projE.prompt,
							time: null, seq: null, synthetic: true,
						});
						changed = true;
					}
					const first = items[0];
					const ng = {
						turn: g.turn, items: items, gid: g.gid,
						title: g.turn === null ? (first !== undefined ? first.label : g.title) : turnTitle(g.turn),
						headKey: first !== undefined ? first.key : g.headKey,
						headIsUser: first !== undefined && (first.kind === "user" || first.kind === "input-message"),
						subtitle: truncate((first ? first.preview : null) || "", 60),
					};
					groups.push(ng);
					count += ng.items.length;
				}
				for (const numStr of Object.keys(byTurn)) {
					const num = Number(numStr);
					if (groups.some((g) => g.turn === num)) continue;
					const projE = byTurn[num];
					const items = [];
					if (typeof projE.prompt === "string" && projE.prompt !== "") {
						items.push({ key: "proj-" + num + "-user", kind: "user", label: translate("你"), cls: "traj-user", preview: truncate(projE.prompt, 120), search: projE.prompt, full: projE.prompt, time: null, seq: null, synthetic: true });
					}
					if (typeof projE.response === "string" && projE.response !== "") {
						items.push({ key: "proj-" + num + "-resp", kind: "assistant", label: translate("助手"), cls: "traj-assistant", preview: truncate(projE.response, 120), search: projE.response, full: projE.response, time: null, seq: null, synthetic: true });
					}
					if (items.length === 0) continue;
					const first = items[0];
					groups.push({ turn: num, items: items, gid: "t" + num, title: turnTitle(num), headKey: first.key, headIsUser: true, subtitle: truncate(first.preview || "", 60) });
					count += items.length;
					changed = true;
				}
				if (!changed) return null;
				groups.sort((a, b) => a.turn - b.turn);
				for (const g of groups) for (const it of g.items) byKey[it.key] = g.gid;
				return { groups: groups, count: count, byKey: byKey };
			}
			/* 新宿主 chat target 订阅:随 loadOlder 等更新自动重派生大纲 */
			let chatUnsub = null;
			let projUnsub = null;
			let refreshOutline = null;
			let latestUseProj = undefined;

			/* 监听 DSH 语言切换与异步 Host 偏好回填: 重派生大纲并触发按钮与面板重渲染 */
			if (locale !== undefined && locale !== null && typeof locale.subscribe === "function") {
				ctx.effect(() => locale.subscribe(() => {
					const nextRev = typeof locale.getSnapshot === "function" ? locale.getSnapshot().revision : currentLocaleRev + 1;
					if (nextRev === currentLocaleRev) return;
					currentLocaleRev = nextRev;
					if (typeof refreshOutline === "function") {
						state = Object.assign({}, state, { localeRev: nextRev });
						refreshOutline();
					} else if (!isNewHostNow() && cacheKey !== null) {
						setState({ localeRev: nextRev, outline: selectOutline(cacheKey) });
					} else {
						setState({ localeRev: nextRev });
					}
				}), "cnvnav: locale sync");
			}

			/* ---------- DOM helpers: jump + position tracking ---------- */
			function findAnchor(key) {
				const rows = document.querySelectorAll("[data-chat-anchor-key]");
				for (const row of rows) {
					if (row.getAttribute("data-chat-anchor-key") === key) return row;
				}
				return null;
			}
			let lastActive = null;
						/* ---------- 会话正文内的命中定位(点击搜索命中后把关键词标在正文里) ---------- */
			const FIND_STEPS = 28;     /* 淡出用的预置层数(层名 cnvnav-find-s0 … s27) */
			const FIND_HOT_PCT = 55;   /* 命中瞬间的背景浓度(%) */
			const FIND_DIM_PCT = 22;   /* 最终常驻的淡色浓度(%) */
			const FIND_HOLD_MS = 300;  /* 最亮保持时长 */
			const FIND_FADE_MS = 900;  /* 变淡时长(easeOutCubic 逐帧换层) */
			const FIND_MAX_RANGES = 200;
			const FIND_BLOCK_TAGS = { P: 1, DIV: 1, LI: 1, UL: 1, OL: 1, PRE: 1, BLOCKQUOTE: 1, TD: 1, TH: 1, TR: 1, TABLE: 1, SECTION: 1, ARTICLE: 1, H1: 1, H2: 1, H3: 1, H4: 1, H5: 1, H6: 1 };
			let findRaf = null;    /* 淡出动画句柄 */
			let findStep = null;   /* 当前注册的层号 */
			let findMark = null;   /* 当前高亮的 Highlight 对象(各层共用同一份 Range) */
			function findLayerName(step) {
				return "cnvnav-find-s" + step;
			}
			function findAlphaPct(step) {
				const k = FIND_STEPS <= 1 ? 1 : step / (FIND_STEPS - 1);
				return FIND_HOT_PCT + (FIND_DIM_PCT - FIND_HOT_PCT) * k;
			}
			/* ::highlight 伪元素不支持 transition/animation, 只能预置多层不同浓度逐帧切换 */
			function findFadeCss() {
				let out = "\n/* 会话正文内的命中高亮: 逐帧换层实现平滑淡出(::highlight 不支持 transition) */";
				for (let i = 0; i < FIND_STEPS; i++) {
					out += "\n::highlight(" + findLayerName(i) + ") {\n  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary, #f59e0b) " + findAlphaPct(i).toFixed(1) + "%, transparent);\n  color: inherit;\n}";
				}
				return out;
			}
			(function injectFindFadeCss() {
				try {
					const el = document.createElement("style");
					el.textContent = findFadeCss();
					document.head.appendChild(el);
				} catch (err) { console.error(err); }
			})();
			/* 模块顶部的 const CSS 是插件自己的样式字符串, 会遮蔽浏览器全局 CSS, 故走 globalThis */
			function highlightApi() {
				try {
					const api = typeof globalThis === "undefined" ? undefined : globalThis.CSS;
					if (api === undefined || api === null || api.highlights === undefined) return null;
					return api.highlights;
				} catch (err) { return null; }
			}
			function highlightCtor() {
				try {
					return typeof globalThis === "undefined" ? undefined : globalThis.Highlight;
				} catch (err) { return undefined; }
			}
			function dropFindLayer() {
				const store = highlightApi();
				if (store !== null && findStep !== null) store.delete(findLayerName(findStep));
				findStep = null;
			}
			function showFindStep(step) {
				const store = highlightApi();
				if (store === null || findMark === null) return;
				const next = Math.max(0, Math.min(FIND_STEPS - 1, step));
				if (next === findStep) return;
				if (findStep !== null) store.delete(findLayerName(findStep));
				store.set(findLayerName(next), findMark);
				findStep = next;
			}
			function stopFindFade() {
				if (findRaf !== null) {
					if (typeof cancelAnimationFrame === "function") cancelAnimationFrame(findRaf);
					findRaf = null;
				}
			}
			function startFindFade() {
				stopFindFade();
				if (typeof requestAnimationFrame !== "function") { showFindStep(FIND_STEPS - 1); return; }
				const now = () => (typeof performance !== "undefined" && typeof performance.now === "function" ? performance.now() : Date.now());
				const started = now();
				const tick = () => {
					const t = now() - started;
					if (t <= FIND_HOLD_MS) showFindStep(0);
					else if (t >= FIND_HOLD_MS + FIND_FADE_MS) { showFindStep(FIND_STEPS - 1); findRaf = null; return; }
					else {
						const u = (t - FIND_HOLD_MS) / FIND_FADE_MS;
						const eased = 1 - Math.pow(1 - u, 3); /* easeOutCubic */
						showFindStep(Math.round(eased * (FIND_STEPS - 1)));
					}
					findRaf = requestAnimationFrame(tick);
				};
				findRaf = requestAnimationFrame(tick);
			}
			function clearFindHighlight() {
				try {
					stopFindFade();
					dropFindLayer();
					findMark = null;
				} catch (err) { console.error(err); }
			}
			/* 最近的块级祖先: 跨块边界补一个分隔符, 避免两段文字被误判成一个词 */
			function findBlockOf(node) {
				let el = node.parentElement;
				while (el !== null && el !== undefined) {
					if (FIND_BLOCK_TAGS[el.tagName] === 1) return el;
					el = el.parentElement;
				}
				return null;
			}
			/* 收集锚点子树内可见的文本节点(跳过脚本/样式) */
			function collectFindTextNodes(root) {
				const out = [];
				const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
					acceptNode(node) {
						const text = node.nodeValue;
						if (text === null || text === "" || text.trim() === "") return NodeFilter.FILTER_REJECT;
						const parent = node.parentElement;
						if (parent === null || parent === undefined) return NodeFilter.FILTER_REJECT;
						const tag = parent.tagName;
						if (tag === "SCRIPT" || tag === "STYLE" || tag === "NOSCRIPT" || tag === "TEXTAREA") return NodeFilter.FILTER_REJECT;
						return NodeFilter.FILTER_ACCEPT;
					},
				});
				for (let node = walker.nextNode(); node !== null; node = walker.nextNode()) out.push(node);
				return out;
			}
			/* 归一化索引: 连续空白折叠成单个空格; map[i] = [文本节点, 节点内偏移] */
			function buildFindIndex(root) {
				const nodes = collectFindTextNodes(root);
				let text = "";
				const map = [];
				let prevBlock = null;
				let pendingSpace = false;
				for (const node of nodes) {
					const value = node.nodeValue;
					const block = findBlockOf(node);
					if (text !== "" && (block === null || block !== prevBlock)) pendingSpace = true;
					prevBlock = block;
					for (let i = 0; i < value.length; i++) {
						const ch = value.charAt(i);
						if (ch === " " || ch === "\t" || ch === "\n" || ch === "\r" || ch === "\f" || ch === "\v") { pendingSpace = text !== ""; continue; }
						if (pendingSpace) { text += " "; map.push([node, i]); pendingSpace = false; }
						text += ch;
						map.push([node, i]);
					}
				}
				return { text, map };
			}
			function findNeedle(kw) {
				return String(kw).replace(/\s+/g, " ").trim().toLowerCase();
			}
			/* 关键词在 DOM 里的每一处出现 → Range(最多 FIND_MAX_RANGES 处) */
			function findKeywordRanges(root, needle) {
				const ranges = [];
				if (needle === "") return ranges;
				const index = buildFindIndex(root);
				if (index.text === "") return ranges;
				let hay = index.text.toLowerCase();
				if (hay.length !== index.text.length) hay = index.text; /* 极端 Unicode 大小写长度变化时退回原串 */
				let from = 0;
				for (;;) {
					const at = hay.indexOf(needle, from);
					if (at === -1) break;
					const start = index.map[at];
					const end = index.map[at + needle.length - 1];
					if (start !== undefined && end !== undefined) {
						try {
							const range = document.createRange();
							range.setStart(start[0], start[1]);
							range.setEnd(end[0], end[1] + 1);
							ranges.push(range);
						} catch (err) { /* 节点已被宿主重渲染替换: 跳过这一处 */ }
					}
					from = at + needle.length;
					if (ranges.length >= FIND_MAX_RANGES) break;
				}
				return ranges;
			}
			/* 把首个命中滚到视口偏上处(而不是消息顶部) */
			function scrollRangeIntoView(range) {
				try {
					const rect = range.getBoundingClientRect();
					const scrollport = document.querySelector("[data-conversation-scroll]");
					if (scrollport !== null && scrollport !== undefined) {
						const box = scrollport.getBoundingClientRect();
						const delta = rect.top - box.top - Math.max(72, box.height * 0.32);
						if (typeof scrollport.scrollBy === "function") scrollport.scrollBy({ top: delta, behavior: "smooth" });
						else scrollport.scrollTop += delta;
						return;
					}
					const host = range.startContainer;
					const el = host.nodeType === 1 ? host : host.parentElement;
					if (el !== null && el !== undefined && typeof el.scrollIntoView === "function") el.scrollIntoView({ behavior: "smooth", block: "center" });
				} catch (err) { console.error(err); }
			}
			/* 正文内定位并高亮: 先最亮, 再 easeOut 逐帧变淡到常驻淡色; 返回是否成功 */
			function locateInConversation(row, kw) {
				clearFindHighlight();
				try {
					const store = highlightApi();
					const Ctor = highlightCtor();
					if (store === null || typeof Ctor !== "function") return false;
					const needle = findNeedle(kw);
					const ranges = findKeywordRanges(row, needle);
					if (ranges.length === 0) return false;
					findMark = new Ctor(...ranges);
					showFindStep(0);
					startFindFade();
					scrollRangeIntoView(ranges[0]);
					return true;
				} catch (err) {
					console.error(err);
					clearFindHighlight();
					return false;
				}
			}
			function jumpTo(key, kw) {
				try {
					const el = findAnchor(key);
					if (el === null) return false;
					lastActive = key;
					setState({ activeKey: key });
					/* 搜索命中: 直接定位到关键词所在处并在正文里高亮; 其余情况退回消息顶部 */
					if (typeof kw === "string" && kw !== "" && locateInConversation(el, kw)) return true;
					clearFindHighlight();
					el.scrollIntoView({ behavior: "smooth", block: "start" });
					return true;
				} catch (err) {
					console.error(err);
					return false;
				}
			}
			function computeActiveKey() {
				try {
					const scrollport = document.querySelector("[data-conversation-scroll]");
					if (scrollport === null) return null;
					const vp = scrollport.getBoundingClientRect();
					const rows = document.querySelectorAll("[data-chat-anchor-key]");
					let found = null;
					for (const row of rows) {
						const rect = row.getBoundingClientRect();
						if (rect.bottom > vp.top) { found = row; break; }
					}
					if (found === null && rows.length > 0) found = rows[rows.length - 1];
					return found === null ? null : found.getAttribute("data-chat-anchor-key");
				} catch (err) {
					console.error(err);
					return null;
				}
			}

			let panelEl = null;
			let listEl = null;
			let dragMove = null;
			let resizeStart = null; /* { x, y, w, h, docked } for the corner grip */
			const itemEls = {};
			const groupEls = {};

			/* ---------- header toggle button ---------- */
			function ToggleButton(props) {
				const snap = useStore();
				const outline = props.useSession(selectOutline);
				const hasMore = props.useSession((s) => s.hasMore);
				const loadingOlder = props.useSession((s) => s.loadingOlder);
				/* 投影通道 B:slot 标准 props 的 useProjection(官方 rail 同款) */
				const turnOutlineProj = typeof props.useProjection === "function" ? props.useProjection("turnOutline") : undefined;
				React.useEffect(() => {
					latestUseProj = Array.isArray(turnOutlineProj) && turnOutlineProj.length > 0 ? turnOutlineProj : undefined;
					if (!NEW_HOST || latestUseProj === undefined) return;
					try {
						const merged = mergeOutlineWithProjection(state.outline, latestUseProj);
						if (merged !== null) setState({ outline: merged });
					} catch (err) {
						console.error("[cnvnav] projection(use) merge failed", err);
					}
				}, [turnOutlineProj]);
				React.useEffect(() => {
					/* 旧宿主:大纲来自 useSession 的 chat 快照;新宿主:大纲由下方
					   chat target 订阅独立驱动,此处只同步会话级字段。 */
					setState(Object.assign({
						sessionId: props.sessionId, hasMore: hasMore, loadingOlder: loadingOlder,
					}, NEW_HOST ? {} : { outline: outline }));
				}, [outline, props.sessionId, hasMore, loadingOlder]);
				React.useEffect(() => {
					/* 实时重查宿主(apply 时 uiConversation 可能尚未物化, 不依赖 NEW_HOST 常量) */
					if (getUiConv() === undefined) {
						/* 旧宿主:大纲由上方 effect 的 props.useSession 派生, 无需此处订阅 */
						return;
					}
					if (chatUnsub !== null) { chatUnsub(); chatUnsub = null; }
					if (projUnsub !== null) { projUnsub(); projUnsub = null; }
					refreshOutline = null;
					/* 会话恢复的时序竞争修复:binding/target 未物化时不再静默放弃,
					   订阅 sessions.list + 定时兜底自动重试(重启后导航空的根因) */
					const trySubscribe = () => {
						if (props.sessionId == null || sessions === undefined) {
							setState({ outline: null });
							return true; /* 无会话:状态已处理,无需重试 */
						}
						try {
							const binding = sessions.binding(props.sessionId);
							if (binding === undefined) {
								return false;
							}
							const uiConv = getUiConv(); /* 兜底重查, 不依赖 apply 时刻的快照 */
							if (uiConv === undefined) {
								return false;
							}
							const target = uiConv.binding(binding).target("chat");
							if (target === undefined) {
								return false;
							}
						/* 投影兜底:官方 turnOutline 投影(全会话轮次摘要, 含加载窗口外轮次)
						   与官方 rail 的 mergeTurnRailItems 同源 —— 用它补上被组装器
						   漏掉的用户消息与窗口外轮次。 */
						const projStore = sessions.projectionStore !== undefined && typeof sessions.projectionStore === "function"
							? sessions.projectionStore(props.sessionId) : undefined;
						const mergeProj = () => {
							try {
								const rawProj = projStore !== undefined ? projStore.get("turnOutline") : undefined;
								const proj = Array.isArray(rawProj) && rawProj.length > 0 ? rawProj : latestUseProj;
								const merged = mergeOutlineWithProjection(state.outline, proj);
								if (merged !== null) setState({ outline: merged });
							} catch (err) {
								console.error("[cnvnav] projection merge failed", err);
							}
						};
						const update = () => {
							try {
								const snap = target.getSnapshot();
								const outline = deriveOutlineNew(snap);
								setState({ outline: outline });
								mergeProj();
							} catch (err) {
								console.error("[cnvnav] derive failed", err);
								setState({ outline: null });
							}
						};
						refreshOutline = update;
						chatUnsub = target.subscribe(update);
						update();
						if (projStore !== undefined) projUnsub = projStore.subscribeAny(mergeProj);
						mergeProj();
						return true;
						} catch (err) {
							console.error("[cnvnav] subscribe failed", err);
							return false;
						}
					};
					if (trySubscribe()) return;
					let dispose = null;
					let timer = null;
					let stopped = false;
					const retry = () => {
						if (stopped || chatUnsub !== null) return;
						if (trySubscribe()) cleanup();
					};
					const cleanup = () => {
						stopped = true;
						if (dispose !== null) { dispose(); dispose = null; }
						if (timer !== null) { window.clearInterval(timer); timer = null; }
					};
					dispose = sessions.list.subscribe(retry);
					timer = window.setInterval(retry, 400);
					return cleanup;
				}, [props.sessionId]);
				React.useEffect(() => {
					if (state.sessionId !== null && state.sessionId !== props.sessionId) {
						lastActive = null;
						setState({ activeKey: null, expanded: {} });
					}
				}, [props.sessionId]);
				return React.createElement(Tooltip, {
					label: snap.open ? translate("收起会话导航") : translate("打开会话导航"),
					side: "bottom",
					delayMs: 500,
				},
					React.createElement("span", null,
						React.createElement(Button, {
							variant: snap.open ? "primary" : "ghost",
							size: "sm",
							icon: React.createElement(ToggleIcon),
							"aria-pressed": snap.open,
							onClick: () => setState({ open: !snap.open }),
						}, translate("导航")),
					),
				);
			}

			/* ---------- floating navigator panel ---------- */
			function Panel() {
				const snap = useStore();
				const [filter, setFilter] = React.useState("");
				/* 新宿主搜索优先:面板打开时搜索框常驻;旧宿主保持隐藏搜索图标 */
				const [searchOpen, setSearchOpen] = React.useState(false);
				const viewMode = snap.viewMode; /* full | hidden | minimal-left (极简·右已注释) */
				const turnsHidden = viewMode !== "full";
				function nextModeLabel() {
					return viewMode === "full" ? translate("隐藏轮次") : viewMode === "hidden" ? translate("极简·左") : translate("显示轮次");
				}
				function cycleMode() {
					const next = viewMode === "full" ? "hidden" : viewMode === "hidden" ? "minimal-left" : "full";
					setState({ viewMode: next });
					persistUi();
				}
				function toggleSearch() {
					if (searchOpen) setFilter("");
					clearFindHighlight();
					setSearchOpen(!searchOpen);
				}
				/* ---------- 拖动定位(仅面板形式, 极简条不参与) ---------- */
				function startDrag(e) {
					if (e.button !== 0) return;
					if (typeof e.target.closest === "function" && e.target.closest("button") !== null) return;
					const el = panelEl;
					if (el === null) return;
					dragMove = { startX: e.clientX, startY: e.clientY, baseLeft: el.offsetLeft, baseTop: el.offsetTop, el: el, dragging: false };
					try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) { /* 忽略捕获失败 */ }
				}
				function moveDrag(e) {
					const d = dragMove;
					if (d === null) return;
					const dx = e.clientX - d.startX;
					const dy = e.clientY - d.startY;
					if (!d.dragging && (Math.abs(dx) > 3 || Math.abs(dy) > 3)) {
						d.dragging = true;
						d.el.classList.add("cnvnav-dragging");
					}
					if (!d.dragging) return;
					const vw = document.documentElement.clientWidth || 1000;
					const vh = document.documentElement.clientHeight || 800;
					const w = d.el.offsetWidth || 288;
					const h = d.el.offsetHeight || 200;
					const left = Math.min(Math.max(8, d.baseLeft + dx), Math.max(8, vw - w - 8));
					const top = Math.min(Math.max(8, d.baseTop + dy), Math.max(8, vh - h - 8));
					d.el.style.left = Math.round(left) + "px";
					d.el.style.top = Math.round(top) + "px";
				}
				function endDrag() {
					const d = dragMove;
					dragMove = null;
					if (d === null || !d.dragging) return;
					d.el.classList.remove("cnvnav-dragging");
					const r = d.el.getBoundingClientRect();
					/* 拖完同步封顶(与 place() 浮动分支一致): 上边缘固定, 高度至多半屏 */
					const vh = document.documentElement.clientHeight || 800;
					d.el.style.maxHeight = Math.max(160, Math.round(Math.min(vh / 2, vh - Math.max(8, Math.round(r.top)) - 8))) + "px";
					setState({ docked: false, userPos: { left: Math.round(r.left), top: Math.round(r.top) } });
					persistUi();
				}
				/* ---------- 左下角拖拽缩放(仅普通面板) ---------- */
				/* 语义化最小高度: 固定区(头部/顶部按钮栏/底部栏) + 至少 3 行轮次 + 内边距余量,
				   不用固定 px, 任何主题/字号下都能看到对话内容 */
				function minPanelH() {
					const p = panelEl;
					if (p === null) return 240;
					let fixed = 0;
					const head = p.querySelector(".cnvnav-head");
					const topbar = p.querySelector(".cnvnav-topbar");
					const footer = p.querySelector(".cnvnav-footer");
					if (head !== null) fixed += head.offsetHeight;
					if (topbar !== null) fixed += topbar.offsetHeight;
					if (footer !== null) fixed += footer.offsetHeight;
					const row = p.querySelector(".cnvnav-group-row") || p.querySelector(".cnvnav-item");
					const rowH = row !== null ? row.offsetHeight : 34;
					return Math.ceil(fixed + rowH * 3 + 26);
				}
				function startResize(e) {
					if (e.button !== 0) return;
					if (resizeStart !== null) return;
					const el = panelEl;
					if (el === null) return;
					/* 锚定拖动开始时的右边缘/上边缘: 之后每帧都基于它换算 left/高度上限。
					   绝不能用实时 rect 反推(老实现如此), 否则「请求宽度 ≠ 实际渲染宽度」的
					   差值会逐帧累积, 表现为任何方向的鼠标位移都把面板往右推。 */
					const rect = el.getBoundingClientRect();
					resizeStart = {
						startX: e.clientX, startY: e.clientY,
						baseW: el.offsetWidth || 288,
						baseH: el.offsetHeight || 200,
						anchorRight: rect.right,
						anchorTop: rect.top,
						el: el,
					};
					try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) { /* 忽略 */ }
				}
				function moveResize(e) {
					const d = resizeStart;
					if (d === null) return;
					const vh = document.documentElement.clientHeight || 800;
					const dx = e.clientX - d.startX;
					const dy = e.clientY - d.startY;
					/* 高度用 maxHeight + height:auto: 实际高度 = min(内容, 上限)。
					   以拖拽起点为基准线性跟随鼠标(无漂移/无状态跳变):
					   拖小立即压缩出滚动, 拖大在内容充足时线性恢复更多行;
					   内容不足时面板保持内容高(拖动无感, 属预期)。 */
					const sp = document.querySelector("[data-conversation-scroll]");
					/* 上限必须与 place() 各分支一致, 否则松手后会被 place 压回造成跳变:
					   docked/常规 = min(容器高-24, vh-40); 自由位置 = vh-顶-8 */
					const sr = sp !== null ? sp.getBoundingClientRect() : null;
					const cap = Math.max(minPanelH(), Math.round(
						state.docked && sr !== null
							? Math.min(sr.height - 24, vh - 40)
							: vh - d.anchorTop - 8
					));
					const nw = Math.min(Math.max(240, d.baseW - dx), 560);
					/* 目标上限 = 起点可见高 + 总位移, 线性且可逆 */
					const nMaxH = Math.min(Math.max(minPanelH(), d.baseH + dy), cap);
					/* 右边缘钉在起点位置(而不是实时 rect): 拖动过程中面板绝不平移 */
					const left = Math.max(8, Math.round(d.anchorRight - nw));
					d.el.style.width = Math.round(nw) + "px";
					d.el.style.left = left + "px";
					d.el.style.height = "";
					d.el.style.maxHeight = Math.round(nMaxH) + "px";
				}
				function endResize() {
					const d = resizeStart;
					resizeStart = null;
					if (d === null) return;
					const el = d.el;
					const rect = el.getBoundingClientRect();
					const nw = el.offsetWidth;
					const parsed = parseInt(el.style.maxHeight, 10);
					const nh = Number.isFinite(parsed) && parsed > 0 ? parsed : null;
					if (state.docked) {
						setState({ panelWidth: Math.round(nw), panelHeight: nh });
					} else {
						setState({ panelWidth: Math.round(nw), panelHeight: nh, userPos: { left: Math.round(rect.left), top: Math.round(rect.top) } });
					}
					persistUi();
				}

				React.useEffect(() => {
					if (!snap.open) return;
					let lastKey = null;
					let stableTicks = 0;
					let misses = 0;
					function place() {
						const panel = panelEl;
						if (panel === null) return false;
						if (dragMove !== null) return true;
						/* 缩放中同样不接管: place() 会按"持久化的旧宽高"重写 width/left/maxHeight,
						   若在拖拽缩放过程中触发(400ms 复查 / ResizeObserver / window.resize),
						   就会把用户正在拖的几何值顶掉。 */
						if (resizeStart !== null) return true;
						const vw = document.documentElement.clientWidth || 1000;
						const vh = document.documentElement.clientHeight || 800;
						/* 新宿主 dock 右侧需让出官方 rail 的 28px 竖带(right: calc(12px - clearance) + width:28px),
						   留 40px 总避让;旧宿主维持 12px。运行时实时重查, 不依赖 apply 时刻的检测结果。 */
						const railClearance = isNewHostNow() ? 40 : 12;
						const mini = /* viewMode === "minimal" || */ viewMode === "minimal-left";
						const alignLeft = viewMode === "minimal-left";
						const width = (state.panelWidth || 288);
						/* 面板宽度对非极简模式统一生效, 确保拖动(未停靠)状态下也能实时刷新 */
						if (!mini) panel.style.width = width + "px";
						/* 面板被拖走后不再自动停靠: 夹进视口、上边缘固定, 展开高度至多半屏以便下方留白 */
						if (!mini && !state.docked && state.userPos !== null) {
							const w = panel.offsetWidth || 288;
							const h = panel.offsetHeight || 200;
							const left = Math.min(Math.max(8, Math.round(state.userPos.left)), Math.max(8, vw - w - 8));
							const top = Math.min(Math.max(8, Math.round(state.userPos.top)), Math.max(8, vh - h - 8));
							const fh = state.panelHeight;
							const cap = Math.max(minPanelH(), Math.round(vh - top - 8));
							const def = Math.max(minPanelH(), Math.round(Math.min(vh / 2, vh - top - 8)));
							panel.style.height = "";
							panel.style.maxHeight = Math.max(minPanelH(), Math.min(typeof fh === "number" && fh > 0 ? fh : def, cap)) + "px";
							panel.style.left = left + "px";
							panel.style.top = top + "px";
							panel.classList.remove("cnvnav-panel-unplaced");
							return true;
						}
						const sp = document.querySelector("[data-conversation-scroll]");
						const MINI_H = 220;
						if (sp === null) {
							/* 会话视图可能尚未挂载(刷新/重启/切会话时面板先就位);
							   非会话页(设置页等)则永远没有该容器。
							   连续 15 次(约 6s)仍未出现才回退到视口定位, 否则保持隐藏等待校准。 */
							misses += 1;
							if (misses >= 15) {
								if (mini) {
									/* 极简: 与普通面板共用同一 DOM 根, 必须先清除非极简 resize 残留的宽高,
									   极简的宽度完全由 CSS 决定(收起 18px / 悬停 288px) */
									panel.style.width = "";
									panel.style.height = "";
									/* 水平锚定, 右对齐由 CSS right 负责, 左对齐钉在视口左侧 */
									if (alignLeft) {
										panel.style.left = "12px";
										panel.style.right = "auto";
									} else {
										panel.style.left = "";
										panel.style.right = "";
									}
									panel.style.top = Math.max(8, Math.round((vh - MINI_H) / 2)) + "px";
									panel.style.maxHeight = MINI_H + "px";
								} else {
									panel.style.left = Math.max(8, vw - width - railClearance) + "px";
									panel.style.top = Math.max(8, 60) + "px";
									const fh = state.panelHeight;
									const cap = Math.round(vh - 90);
									const def = cap;
									panel.style.height = "";
									panel.style.maxHeight = Math.max(minPanelH(), Math.min(typeof fh === "number" && fh > 0 ? fh : def, cap)) + "px";
								}
								panel.classList.remove("cnvnav-panel-unplaced");
								return true;
							}
							return false;
						}
						const r = sp.getBoundingClientRect();
						const key = mini
							? [Math.round(r.left), Math.round(r.top), Math.round(r.height), Math.round(vh)].join("|")
							: [Math.round(r.top), Math.round(r.height), Math.round(vw), Math.round(vh)].join("|");
						if (key !== lastKey) {
							lastKey = key;
							if (mini) {
								/* 极简: 与普通面板共用同一 DOM 根, 必须先清除非极简 resize 残留的宽高,
								   极简的宽度完全由 CSS 决定(收起 18px / 悬停 288px) */
								panel.style.width = "";
								panel.style.height = "";
								/* 右对齐由 CSS(right)锚定视口右缘, 左对齐钉在对话区左缘 */
								if (alignLeft) {
									panel.style.left = Math.max(8, Math.round(r.left + 12)) + "px";
									panel.style.right = "auto";
								} else {
									panel.style.left = "";
									panel.style.right = "";
								}
								panel.style.top = Math.max(8, Math.round(r.top + (r.height - MINI_H) / 2)) + "px";
								panel.style.maxHeight = MINI_H + "px";
							} else {
								panel.style.left = Math.max(8, vw - width - railClearance) + "px";
								panel.style.top = Math.max(8, Math.round(r.top + 8)) + "px";
								const fh = state.panelHeight;
								const cap = Math.max(minPanelH(), Math.round(Math.min(r.height - 24, vh - 40)));
								const def = cap;
								panel.style.height = "";
								panel.style.maxHeight = Math.max(minPanelH(), Math.min(typeof fh === "number" && fh > 0 ? fh : def, cap)) + "px";
							}
						}
						panel.classList.remove("cnvnav-panel-unplaced");
						return true;
					}
					place();
					/* 每 400ms 复查: 容器出现即校准; 布局连续 3 次无变化后停止 */
					let id = setInterval(() => {
						const before = lastKey;
						if (!place()) return;
						if (lastKey !== null && lastKey === before) {
							stableTicks += 1;
							if (stableTicks >= 3) clearInterval(id);
						} else {
							stableTicks = 0;
						}
					}, 400);
					window.addEventListener("resize", place);
					/* 左对齐极简条需跟随左侧栏展开/折叠: 对话区宽度变化时重新校准 */
					let ro = null;
					const roTarget = document.querySelector("[data-conversation-scroll]");
					if (typeof ResizeObserver === "function" && roTarget !== null) {
						ro = new ResizeObserver(() => { place(); });
						ro.observe(roTarget);
					}
					return () => {
						clearInterval(id);
						window.removeEventListener("resize", place);
						if (ro !== null) ro.disconnect();
					};
				}, [snap.open, snap.sessionId, viewMode, state.docked, state.userPos, state.panelWidth, state.panelHeight]);

				React.useEffect(() => {
					if (!snap.open) return;
					const run = () => {
						const key = computeActiveKey();
						if (key !== lastActive) {
							lastActive = key;
							setState({ activeKey: key });
						}
					};
					const update = timer !== undefined ? timer.throttle(run, 120) : run;
					document.addEventListener("scroll", update, true);
					window.addEventListener("resize", update);
					run();
					return () => {
						document.removeEventListener("scroll", update, true);
						window.removeEventListener("resize", update);
						if (timer !== undefined && typeof update.dispose === "function") update.dispose();
					};
				}, [snap.open]);

				React.useEffect(() => {
					if (!snap.open || snap.activeKey === null) return;
					let target = itemEls[snap.activeKey];
					if (target === undefined || target === null || (typeof target.closest === "function" && target.closest(".cnvnav-steps-collapsed") !== null)) {
						const gid = snap.outline !== null ? snap.outline.byKey[snap.activeKey] : undefined;
						if (gid !== undefined) target = groupEls[gid];
					}
					const list = listEl;
					if (target !== undefined && target !== null && list !== null) {
						const lr = list.getBoundingClientRect();
						const er = target.getBoundingClientRect();
						const rel = er.top - lr.top + list.scrollTop;
						if (rel < list.scrollTop || rel + er.height > list.scrollTop + list.clientHeight) {
							list.scrollTo({ top: Math.max(0, rel - list.clientHeight / 2), behavior: "smooth" });
						}
					}
				}, [snap.open, snap.activeKey]);

				const groups = snap.outline !== null ? snap.outline.groups : [];
				const count = snap.outline !== null ? snap.outline.count : 0;
				const hasExpanded = Object.keys(snap.expanded).some((k) => snap.expanded[k] === true);

				/* ---------- 极简模式(左对齐): 只保留定位 (极简·右已注释,待共存方案) ---------- */
				if (/* viewMode === "minimal" || */ viewMode === "minimal-left") {
					const miniRows = [];
					for (const g of groups) {
						if (g.turn === null) continue;
						miniRows.push({
							key: g.headKey,
							text: g.subtitle,
							full: g.headIsUser && g.items.length > 0 ? g.items[0].full : null,
							active: g.items.some((it) => it.key === snap.activeKey),
						});
					}
					return React.createElement("div", {
						ref: (el) => { panelEl = el; },
						className: "cnvnav-mini-wrap" + (viewMode === "minimal-left" ? " cnvnav-mini-wrap-left" : "") + " cnvnav-panel-unplaced" + (snap.open ? "" : " cnvnav-panel-hidden"),
						role: "complementary",
						"aria-label": translate("会话导航"),
						"aria-hidden": !snap.open,
					},
						React.createElement(Tooltip, {
							label: nextModeLabel(),
							side: "top",
							delayMs: 500,
						},
							React.createElement("span", { className: "cnvnav-mini-fab" },
								React.createElement(Button, {
									variant: "ghost",
									size: "sm",
									icon: React.createElement(SwitchTurnsIcon),
									"aria-pressed": true,
									onClick: () => cycleMode(),
								}),
							),
						),
						React.createElement("div", { className: "cnvnav-mini-panel" },
							React.createElement("div", {
								ref: (el) => { listEl = el; },
								className: "cnvnav-mini-list",
							},
								groups.length === 0
									? React.createElement("div", { className: "cnvnav-empty" }, translate("当前会话暂无对话节点"))
									: miniRows.map((r) => React.createElement(Tooltip, {
										key: r.key,
										label: r.full !== null ? r.full : translate("跳转到此位置"),
										side: "top",
										delayMs: 500,
										maxWidth: 340,
									},
										React.createElement("button", {
											type: "button",
											ref: (el) => { itemEls[r.key] = el; },
											className: "cnvnav-mini-item" + (r.active ? " cnvnav-mini-item-active" : ""),
											onClick: () => jumpTo(r.key),
										}, r.text),
									)),
							),
						),
					);
				}

				const kw = filter.trim().toLowerCase();
				const filtering = kw !== "";
				function hit(text) {
					return typeof text === "string" && text !== "" && text.toLowerCase().indexOf(kw) !== -1;
				}
				/* Split text into nodes, wrapping every case-insensitive keyword match in a <mark>. */
				function highlightedNodes(text, kw) {
					if (typeof text !== "string" || kw === "") return [text];
					const lower = text.toLowerCase();
					const out = [];
					let i = 0;
					let m = 0;
					for (;;) {
						const idx = lower.indexOf(kw, i);
						if (idx === -1) { if (i < text.length) out.push(text.slice(i)); break; }
						if (idx > i) out.push(text.slice(i, idx));
						out.push(React.createElement("mark", { key: "m" + (m++), className: "cnvnav-hl" }, text.slice(idx, idx + kw.length)));
						i = idx + kw.length;
					}
					return out;
				}
				/* Window the text around the first keyword match (so the keyword is visible,
				   not hidden behind head-truncation), then highlight every occurrence. */
				function snippetNodes(text, kw, before, after) {
					if (typeof text !== "string") return [text];
					const idx = text.toLowerCase().indexOf(kw);
					if (idx === -1) return highlightedNodes(text, kw);
					const start = Math.max(0, idx - before);
					const end = Math.min(text.length, idx + kw.length + after);
					const s = text.slice(start, end);
					const parts = [];
					if (start > 0) parts.push("…");
					parts.push(...highlightedNodes(s, kw));
					if (end < text.length) parts.push("…");
					return parts;
				}
				function renderItem(item, staggerMs) {
					const useSnippet = filtering && hit(item.search);
					const preview = useSnippet ? snippetNodes(item.search, kw, 5, 60) : item.preview;
					const hasPreview = preview !== null && preview !== "" && (!Array.isArray(preview) || preview.length > 0);
					return React.createElement("button", {
						key: item.key,
						type: "button",
						ref: (el) => { itemEls[item.key] = el; },
						className: "cnvnav-item" + (item.key === snap.activeKey ? " cnvnav-item-active" : "") + (staggerMs !== undefined ? " cnvnav-fade-item" : ""),
						style: staggerMs !== undefined ? { animationDelay: staggerMs + "ms" } : undefined,
						onClick: () => jumpTo(item.key, filtering && hit(item.search) ? kw : null),
					},
						React.createElement("span", { className: "cnvnav-badge cnvnav-badge-" + item.cls }, item.label),
						hasPreview
							? React.createElement("span", { className: "cnvnav-item-preview" }, preview)
							: null,
						item.time !== ""
							? React.createElement("span", { className: "cnvnav-item-time" }, item.time)
							: null,
					);
				}
				function renderGroupHead(g, groupActive, chevron) {
					const headSearch = g.items.length > 0 ? g.items[0].search : null;
					const headFull = g.headIsUser && g.items.length > 0 ? g.items[0].full : null;
					const useSnippet = filtering && hit(headSearch);
					const sub = useSnippet ? snippetNodes(headSearch, kw, 5, 55) : g.subtitle;
					const hasSub = sub !== "" && (!Array.isArray(sub) || sub.length > 0);
					/* 组头自身命中时, 点击同样在正文里定位关键词 */
					const headKw = filtering && g.headIsUser && g.items.length > 0 && hit(g.items[0].search) ? kw : null;
					/* 标题策略:
					   显示轮次: 轮次行 = 加粗「第 N 轮」; 压缩等非轮次行 = 加粗类型标签, 视作轮次同级
					   隐藏轮次: 每行统一轨迹徽标 — 轮次头 = 「用户」业务蓝(助手开头则助手紫), 非轮次行 = 各自徽标(压缩=中性灰) */
					let titleNode = null;
					if (g.turn === null) {
						if (turnsHidden && g.items.length > 0) {
							const headItem = g.items[0];
							titleNode = React.createElement("span", {
								className: "cnvnav-badge cnvnav-badge-" + headItem.cls,
							}, headItem.label);
						} else {
							titleNode = React.createElement("span", { className: "cnvnav-group-title" }, g.title);
						}
					} else if (!turnsHidden) {
						titleNode = React.createElement("span", { className: "cnvnav-group-title" }, g.title);
					} else if (g.items.length > 0) {
						/* 组头徽标优先取用户节点(官方节点顺序里 turn-process 常在 user 之前,
						   直接取 items[0] 会显示「过程」而非「用户」) */
						const headItem = g.items.find((it) => it.kind === "user" || it.kind === "input-message") ?? g.items[0];
						titleNode = React.createElement("span", {
							className: "cnvnav-badge cnvnav-badge-" + headItem.cls,
						}, headItem.kind === "user" ? translate("用户") : headItem.label);
					}
					return React.createElement("div", {
						ref: (el) => { groupEls[g.gid] = el; },
						className: "cnvnav-group-row" + (groupActive ? " cnvnav-group-row-active" : ""),
					},
						React.createElement(Tooltip, {
							label: headFull !== null ? headFull : translate("跳转到此位置"), maxWidth: 340,
							side: "top",
							delayMs: 500,
						},
							React.createElement("span", { className: "cnvnav-group-head-wrap" },
								React.createElement("button", {
									type: "button",
									className: "cnvnav-group-head",
									onClick: () => jumpTo(g.headKey, headKw),
								},
									titleNode,
									hasSub
										? React.createElement("span", { className: "cnvnav-group-sub" }, sub)
										: null,
								),
							),
						),
						chevron !== undefined ? chevron : null,
					);
				}

				let groupNodes;
				if (filtering) {
					groupNodes = [];
					for (const g of groups) {
						const headHit = g.headIsUser && g.items.length > 0 && hit(g.items[0].search);
						const hits = g.items.filter((it, i) =>
							(it.kind === "user" || it.kind === "assistant-step") &&
							hit(it.search) &&
							!(i === 0 && g.headIsUser)
						);
						if (!headHit && hits.length === 0) continue;
						const groupActive = g.items.some((it) => it.key === snap.activeKey);
						groupNodes.push(React.createElement("div", {
							key: g.gid,
							className: "cnvnav-group cnvnav-fade-item",
							style: { animationDelay: (groupNodes.length * 18) + "ms" },
						},
							renderGroupHead(g, groupActive, null),
							hits.length > 0
								? React.createElement("div", { className: "cnvnav-steps" },
									React.createElement("div", { className: "cnvnav-steps-inner" },
										hits.map((it, i) => renderItem(it, i * 20)),
									),
								)
								: null,
						));
					}
				} else {
					groupNodes = groups.map((g) => {
						const expanded = snap.expanded[g.gid] === true;
						const isTurnGroup = g.turn !== null;
						const stepItems = isTurnGroup ? (g.headIsUser ? g.items.slice(1) : g.items) : [];
						const hasSteps = stepItems.length > 0;
						const groupActive = g.items.some((it) => it.key === snap.activeKey);
						const chevron = hasSteps
							? React.createElement(Tooltip, {
								label: expanded ? translate("折叠步次") : translate("展开步次"),
								side: "top",
								delayMs: 500,
							},
								React.createElement("span", { className: "cnvnav-chevron-wrap" },
									React.createElement("button", {
										type: "button",
										className: "cnvnav-chevron",
										"aria-expanded": expanded,
										onClick: (e) => {
											e.stopPropagation();
											setState({ expanded: Object.assign({}, state.expanded, { [g.gid]: !expanded }) });
										},
									},
										React.createElement("svg", {
										className: "cnvnav-chevron-icon",
										viewBox: "0 0 24 24", width: 12, height: 12, fill: "none",
										stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round",
										"aria-hidden": true,
									},
										React.createElement("path", { d: "m9 18 6-6-6-6" }),
									),
									expanded ? null : React.createElement("span", { className: "cnvnav-chevron-count" }, String(stepItems.length)),
									),
								),
							)
							: null;
						return React.createElement("div", { key: g.gid, className: "cnvnav-group" },
							renderGroupHead(g, groupActive, chevron),
							hasSteps
								? React.createElement("div", {
									className: "cnvnav-steps" + (expanded ? "" : " cnvnav-steps-collapsed"),
									"aria-hidden": !expanded,
								},
									React.createElement("div", { className: "cnvnav-steps-inner" },
										stepItems.map(renderItem),
									),
								)
								: null,
						);
					});
				}

				return React.createElement("div", {
					ref: (el) => { panelEl = el; },
					className: "cnvnav-panel cnvnav-panel-unplaced" + (snap.open ? "" : " cnvnav-panel-hidden"),
					role: "complementary",
					"aria-label": translate("会话导航"),
					"aria-hidden": !snap.open,
				},
					React.createElement("div", {
						className: "cnvnav-head",
						onPointerDown: startDrag,
						onPointerMove: moveDrag,
						onPointerUp: endDrag,
						onPointerCancel: endDrag,
					},
						React.createElement(Tooltip, {
							label: searchOpen ? translate("收起搜索") : translate("搜索关键词"),
							side: "bottom",
							delayMs: 500,
						},
							React.createElement("span", { className: "cnvnav-search" },
								React.createElement(Button, {
									variant: "ghost",
									size: "sm",
									icon: React.createElement(IconSearchOutline, { size: 14 }),
									onClick: () => toggleSearch(),
								}),
							),
						),
						searchOpen
							? null
							: React.createElement(Tooltip, {
								label: nextModeLabel(),
								side: "bottom",
								delayMs: 500,
							},
								React.createElement("span", { className: "cnvnav-turns-toggle" },
									React.createElement(Button, {
										variant: "ghost",
										size: "sm",
										className: viewMode !== "full" ? "cnvnav-toggle-on" : "",
										icon: React.createElement(SwitchTurnsIcon),
										"aria-pressed": viewMode !== "full",
										onClick: () => cycleMode(),
									}),
								),
							),
						searchOpen
							? React.createElement("input", {
								type: "text",
								className: "cnvnav-filter",
								placeholder: translate("请输入关键词"),
								value: filter,
								autoFocus: true,
								onChange: (e) => { clearFindHighlight(); setFilter(e.target.value); },
							})
							: null,
						searchOpen
							? null
							: React.createElement(Tooltip, {
									label: snap.docked ? translate("解除停靠(拖动头部定位)") : translate("停靠回右侧"),
									side: "bottom",
									delayMs: 500,
								},
									React.createElement("span", null,
										React.createElement(Button, {
											variant: snap.docked ? "primary" : "ghost",
											size: "sm",
											icon: React.createElement(PinIcon),
											"aria-pressed": snap.docked,
											onClick: () => {
												if (snap.docked) {
													const el = panelEl;
													const r = el !== null ? el.getBoundingClientRect() : null;
													setState({ docked: false, userPos: r !== null ? { left: Math.round(r.left), top: Math.round(r.top) } : null });
												} else {
													setState({ docked: true });
												}
												persistUi();
											},
										}),
									),
								),
						React.createElement("span", { className: "cnvnav-count" }, (filtering ? groupNodes.length + " / " : "") + String(count) + translate(" 条")),
						React.createElement(Tooltip, {
							label: translate("收起面板"),
							side: "bottom",
							delayMs: 500,
						},
							React.createElement("span", { className: "cnvnav-close" },
								React.createElement(Button, {
									variant: "ghost",
									size: "sm",
									icon: React.createElement(IconCloseOutline, { size: 14 }),
									onClick: () => setState({ open: false }),
								}),
							),
						),
					),
					React.createElement("div", { className: "cnvnav-topbar" },
						React.createElement(Tooltip, {
							label: translate("加载更早的一批轮次"),
							side: "bottom",
							delayMs: 500,
							disabled: !snap.hasMore || snap.loadingOlder,
						},
							React.createElement("span", { className: "cnvnav-bar-btn" },
								React.createElement(Button, {
									variant: "ghost",
									size: "sm",
									className: "cnvnav-bar-fill",
									icon: React.createElement(LoadEarlierIcon),
									disabled: !snap.hasMore || snap.loadingOlder,
									onClick: () => loadOlderPage(),
								}, translate("加载更早")),
							),
						),
						React.createElement(Tooltip, {
							label: translate("加载全部历史轮次"),
							side: "bottom",
							delayMs: 500,
							disabled: !snap.hasMore || snap.loadingOlder || snap.loadingAll,
						},
							React.createElement("span", { className: "cnvnav-bar-btn" },
								React.createElement(Button, {
									variant: "ghost",
									size: "sm",
									className: "cnvnav-bar-fill",
									icon: React.createElement(LoadAllIcon),
									disabled: !snap.hasMore || snap.loadingOlder || snap.loadingAll,
									onClick: () => loadAllPages(),
								}, translate("加载全部")),
							),
						),
					),
					React.createElement("div", {
						ref: (el) => { listEl = el; },
						className: "cnvnav-list",
					},
						groups.length === 0
							? React.createElement("div", { className: "cnvnav-empty" }, translate("当前会话暂无对话节点"))
							: (filtering && groupNodes.length === 0
								? React.createElement("div", { className: "cnvnav-empty" }, translate("无匹配结果"))
								: groupNodes),
					),
					React.createElement("div", { className: "cnvnav-footer" },
						React.createElement(Tooltip, {
							label: translate("回到对话最新位置"),
							side: "top",
							delayMs: 500,
						},
							React.createElement("span", { className: "cnvnav-bar-btn" },
								React.createElement(Button, {
									variant: "ghost",
									size: "sm",
									className: "cnvnav-bar-fill",
									icon: React.createElement(JumpLatestIcon),
									onClick: () => {
										const gs = snap.outline !== null ? snap.outline.groups : [];
										if (gs.length === 0) return;
										const lastGroup = gs[gs.length - 1];
										const lastItem = lastGroup.items[lastGroup.items.length - 1];
										if (lastItem !== undefined) jumpTo(lastItem.key);
									},
								}, translate("回到最新")),
							),
						),
						React.createElement(Tooltip, {
							label: hasExpanded ? translate("折叠所有已展开的轮次") : translate("当前无展开的轮次"),
							side: "top",
							delayMs: 500,
							disabled: !hasExpanded,
						},
							React.createElement("span", { className: "cnvnav-bar-btn" },
								React.createElement(Button, {
									variant: "ghost",
									size: "sm",
									className: "cnvnav-bar-fill",
									icon: React.createElement(CollapseAllIcon),
									disabled: !hasExpanded,
									onClick: () => setState({ expanded: {} }),
								}, translate("全部折叠")),
							),
						),
					),
					React.createElement("span", {
						className: "cnvnav-resize-grip",
						onPointerDown: startResize,
						onPointerMove: moveResize,
						onPointerUp: endResize,
						onPointerCancel: endResize,
						"aria-hidden": true,
					}),
				);
			}

			/* ---------- register ---------- */
			slots.inject("conversation.session.header.utilities", () => slots.register(
				{ name: "conversation.session.header.utilities", id: "conversation-navigator-toggle", order: 20, label: () => translate("会话导航") },
				(props) => React.createElement(ToggleButton, props),
			));
			slots.inject("shell.overlay", () => slots.register(
				{ name: "shell.overlay", id: "conversation-navigator-panel", order: 10, label: () => translate("会话导航") },
				() => React.createElement(Panel),
			));
		}

		const inject = ["slots", "sessions", "uiConversation", "locale"];
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});
