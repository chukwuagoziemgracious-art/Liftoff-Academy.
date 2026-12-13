import { G as __toESM, H as createLucideIcon, S as require_jsx_runtime, W as require_react, y as apiRequest } from "./index-CRAbiVVo.js";
import { t as Sun } from "./sun-aWQCbcwD.js";
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var BookHeart = createLucideIcon("book-heart", [["path", {
	d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",
	key: "k3hazp"
}], ["path", {
	d: "M8.62 9.8A2.25 2.25 0 1 1 12 6.836a2.25 2.25 0 1 1 3.38 2.966l-2.626 2.856a.998.998 0 0 1-1.507 0z",
	key: "9v40y5"
}]]);
// src/components/SundayReflectionView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function SundayReflectionView({ initialPassage = null }) {
	const [passage, setPassage] = (0, import_react.useState)(initialPassage);
	const [dateKey, setDateKey] = (0, import_react.useState)("");
	const [loading, setLoading] = (0, import_react.useState)(!initialPassage);
	(0, import_react.useEffect)(() => {
		let active = true;
		apiRequest("/api/sunday/passage").then((res) => {
			if (!active) return;
			setDateKey(res.dateKey);
			if (res.passage) setPassage(res.passage);
		}).catch(() => {}).finally(() => {
			if (active) setLoading(false);
		});
		return () => {
			active = false;
		};
	}, []);
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "bg-white border border-slate-200 rounded-2xl p-8 animate-pulse h-64" });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "max-w-3xl mx-auto space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "bg-amber-50/60 border border-amber-200 rounded-2xl p-6 sm:p-8 space-y-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-xs font-semibold text-amber-800",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Sunday Day of Rest · LiftOff Academy", dateKey ? ` · ${dateKey}` : ""] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-display text-2xl sm:text-3xl font-bold text-slate-900",
					children: "Rest, Reflect, and Renew Your Focus"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm sm:text-base text-slate-700 leading-relaxed",
					children: "Sundays at LiftOff Academy have zero academic lessons, reading timers, assignments, quizzes, or mock exams. Take time to rest and meditate on today’s passage before resuming your JAMB preparation on Monday."
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2.5 text-emerald-700",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookHeart, { className: "w-5 h-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-xs font-semibold uppercase tracking-wider",
					children: "Sunday Bible Passage"
				})]
			}), passage ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl sm:text-2xl font-bold text-slate-900",
					children: passage.reference
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", {
					className: "text-base sm:text-lg text-slate-800 leading-relaxed font-medium bg-slate-50 border border-slate-200 rounded-2xl p-5",
					children: [
						"“",
						passage.passageText,
						"”"
					]
				}),
				passage.reflectionNote && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1.5 pt-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs font-semibold text-slate-500 uppercase tracking-wider",
						children: "Reflection Note"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm sm:text-base text-slate-700 leading-relaxed",
						children: passage.reflectionNote
					})]
				})
			] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-slate-600",
				children: "No Sunday Bible passage has been published yet. Check back soon or enjoy a peaceful Sunday rest."
			})]
		})]
	});
}
export { SundayReflectionView };
