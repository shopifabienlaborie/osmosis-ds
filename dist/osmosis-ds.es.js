import { jsx as e, jsxs as g } from "react/jsx-runtime";
import p from "react";
const _ = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_1_133)'%3e%3cpath%20d='M10.1812%200.686096C11.5148%200.328756%2012.8862%201.12011%2013.2437%202.45367L15.314%2010.1812C15.6713%2011.5148%2014.8799%2012.8863%2013.5464%2013.2437L5.81885%2015.314C4.48528%2015.6714%203.11383%2014.8799%202.75635%2013.5464L0.686035%205.81891C0.3287%204.48531%201.12007%203.11385%202.45361%202.75641L10.1812%200.686096ZM12.2769%202.71246C12.0623%201.91251%2011.24%201.43754%2010.4399%201.65192L2.7124%203.72223C1.91233%203.93673%201.43746%204.75999%201.65186%205.56012L3.72217%2013.2877C3.93671%2014.0877%204.75996%2014.5626%205.56006%2014.3482L13.2876%2012.2769C14.0875%2012.0623%2014.5625%2011.24%2014.3481%2010.44L12.2769%202.71246ZM6.42627%208.99664C7.07825%208.82195%207.74859%209.20895%207.92334%209.8609C8.09805%2010.5129%207.7111%2011.1833%207.05908%2011.358C6.4071%2011.5326%205.73671%2011.1457%205.56201%2010.4937C5.38733%209.84177%205.77438%209.17143%206.42627%208.99664ZM9.86084%208.07672C10.5129%207.90201%2011.1832%208.28897%2011.3579%208.94098C11.5325%209.59292%2011.1456%2010.2634%2010.4937%2010.438C9.84176%2010.6127%209.17142%2010.2256%208.99658%209.57379C8.82189%208.92182%209.2089%208.25148%209.86084%208.07672ZM5.50635%205.56207C6.15826%205.38748%206.82865%205.77447%207.00342%206.42633C7.1781%207.07826%206.79103%207.74859%206.13916%207.9234C5.48715%208.09811%204.8168%207.71116%204.64209%207.05914C4.46744%206.40716%204.85436%205.73677%205.50635%205.56207ZM8.94092%204.64215C9.59286%204.46759%2010.2633%204.85447%2010.438%205.50641C10.6126%206.15827%2010.2255%206.82866%209.57373%207.00348C8.9218%207.17816%208.25147%206.79108%208.07666%206.13922C7.90195%205.48721%208.2889%204.81686%208.94092%204.64215Z'%20fill='%233B3B3B'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_1_133'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", ce = ({
  variant: n = "plain",
  size: s = "default",
  iconBefore: c = !1,
  iconAfter: r = !1,
  label: i = "Label",
  onClick: h,
  disabled: u = !1,
  fullWidth: V = !1,
  active: v = !1,
  className: f = ""
}) => {
  const o = () => /* @__PURE__ */ e("img", { src: _, alt: "", width: "16", height: "16", style: { display: "block" } }), H = (d) => d === !0 ? /* @__PURE__ */ e(o, {}) : d === !1 ? null : d;
  return /* @__PURE__ */ e(
    "button",
    {
      className: `button-component ${s === "large" ? "large" : ""} ${V ? "full-width" : ""} ${v ? "active" : ""} ${f}`,
      onClick: h,
      disabled: u,
      type: "button",
      children: /* @__PURE__ */ e("div", { className: "button-outer", children: /* @__PURE__ */ g("div", { className: "button-inner", children: [
        c && /* @__PURE__ */ e("span", { className: "button-icon", children: H(c) }),
        i && /* @__PURE__ */ e("span", { className: "button-label", children: i }),
        r && /* @__PURE__ */ e("span", { className: "button-icon", children: H(r) })
      ] }) })
    }
  );
}, be = ({
  label: n = "Label",
  description: s = "",
  helperText: c = "",
  children: r,
  className: i = ""
}) => /* @__PURE__ */ g("div", { className: `control-component ${i}`, children: [
  /* @__PURE__ */ g("div", { className: "control-label-row", children: [
    /* @__PURE__ */ g("div", { className: "control-label-half control-label-half-left", children: [
      /* @__PURE__ */ e("div", { className: "control-label-spacer" }),
      /* @__PURE__ */ g("div", { className: "control-label-bracket", children: [
        /* @__PURE__ */ e("div", { className: "control-label-bracket-top" }),
        /* @__PURE__ */ e("div", { className: "control-label-bracket-bottom" })
      ] })
    ] }),
    /* @__PURE__ */ g("div", { className: "control-label-half control-label-half-right", children: [
      /* @__PURE__ */ g("div", { className: "control-label-bracket", children: [
        /* @__PURE__ */ e("div", { className: "control-label-bracket-top" }),
        /* @__PURE__ */ e("div", { className: "control-label-bracket-bottom" })
      ] }),
      /* @__PURE__ */ e("div", { className: "control-label-spacer" })
    ] }),
    /* @__PURE__ */ e("span", { className: "control-label-text", children: n })
  ] }),
  /* @__PURE__ */ e("div", { className: "control-content", children: r }),
  s && /* @__PURE__ */ e("div", { className: "control-description", children: s }),
  c && /* @__PURE__ */ e("div", { className: "control-helper-text", children: c })
] }), Ne = ({
  spacing: n = "md",
  className: s = ""
}) => /* @__PURE__ */ e("div", { className: `divider-wrapper ${{
  sm: "divider-spacing-sm",
  md: "divider-spacing-md",
  lg: "divider-spacing-lg"
}[n]} ${s}`, children: /* @__PURE__ */ e("div", { className: "divider-line" }) }), ie = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_1_131)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M1.5%2010.5H2.5V11.5H10.793L8.29297%209L9%208.29297L12.707%2012L9%2015.707L8.29297%2015L10.793%2012.5H1.5V11.5H0.5V7.5H1.5V10.5ZM7.70703%201L5.20703%203.5H14.5V4.5H15.5V8.5H14.5V5.5H13.5V4.5H5.20703L7.70703%207L7%207.70703L3.29297%204L7%200.292969L7.70703%201Z'%20fill='%233B3B3B'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_1_131'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", re = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M13.5%202.5H14.5V14.5H1.5V1.5H13.5V2.5ZM2.5%2013.5H4.79297L11%207.29297L13.5%209.79297V3.5H12.5V2.5H2.5V13.5ZM6.20703%2013.5H13.5V11.207L11%208.70703L6.20703%2013.5ZM6.5%204.5C7.60457%204.5%208.5%205.39543%208.5%206.5C8.5%207.60457%207.60457%208.5%206.5%208.5C5.39543%208.5%204.5%207.60457%204.5%206.5C4.5%205.39543%205.39543%204.5%206.5%204.5ZM6.5%205.5C5.94772%205.5%205.5%205.94772%205.5%206.5C5.5%207.05228%205.94772%207.5%206.5%207.5C7.05228%207.5%207.5%207.05228%207.5%206.5C7.5%205.94772%207.05228%205.5%206.5%205.5Z'%20fill='%233B3B3B'/%3e%3c/svg%3e", oe = ({
  imageSrc: n = "",
  fileName: s = "No image selected",
  onImageChange: c,
  onReset: r,
  accept: i = "image/*",
  disabled: h = !1,
  className: u = ""
}) => {
  const [V, v] = p.useState(!1), [f, o] = p.useState(n), [H, d] = p.useState(s), b = p.useRef(null);
  p.useEffect(() => {
    o(n);
  }, [n]), p.useEffect(() => {
    d(s);
  }, [s]);
  const t = (a) => {
    if (!a) return "No image selected";
    if (a.length <= 32) return a;
    const C = a.lastIndexOf(".");
    if (C > 0 && a.length - C <= 5) {
      const m = a.substring(C);
      return `${a.substring(0, C).substring(0, 32 - m.length - 3)}...${m}`;
    }
    return a.substring(0, 29) + "...";
  }, M = () => /* @__PURE__ */ e("img", { src: ie, alt: "", width: "16", height: "16", style: { display: "block" } }), N = () => {
    !h && b.current && b.current.click();
  }, w = (a) => {
    var k;
    const C = (k = a.target.files) == null ? void 0 : k[0];
    if (!C) return;
    const m = URL.createObjectURL(C);
    o(m), d(C.name), c && c(C, m), a.target.value = "";
  }, y = (a) => {
    a.stopPropagation(), o(""), d("No image selected"), r && r();
  };
  return /* @__PURE__ */ g(
    "div",
    {
      className: `image-replacer ${V ? "hover" : ""} ${h ? "disabled" : ""} ${u}`,
      onMouseEnter: () => !h && v(!0),
      onMouseLeave: () => v(!1),
      onClick: N,
      children: [
        /* @__PURE__ */ e(
          "input",
          {
            ref: b,
            type: "file",
            accept: i,
            onChange: w,
            disabled: h,
            style: { display: "none" },
            "aria-label": "Upload image"
          }
        ),
        /* @__PURE__ */ g("div", { className: "image-replacer-thumbnail", children: [
          f ? /* @__PURE__ */ e(
            "img",
            {
              src: f,
              alt: H,
              className: "image-replacer-image"
            }
          ) : /* @__PURE__ */ e("div", { className: "image-replacer-placeholder", children: /* @__PURE__ */ e("img", { src: re, alt: "", width: "20", height: "20", style: { display: "block" } }) }),
          /* @__PURE__ */ e("div", { className: "image-replacer-thumbnail-shadow" })
        ] }),
        /* @__PURE__ */ e("div", { className: "image-replacer-filename", children: t(H) }),
        f && /* @__PURE__ */ e(
          "button",
          {
            className: "image-replacer-reset",
            onClick: y,
            disabled: h,
            type: "button",
            "aria-label": "Replace image",
            children: /* @__PURE__ */ e(M, {})
          }
        ),
        V && /* @__PURE__ */ e("div", { className: "image-replacer-hover-overlay" })
      ]
    }
  );
}, W = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M9%209L12%206L15%209'%20stroke='%233B3B3B'%20stroke-linecap='square'/%3e%3cpath%20d='M4%204V3.5H3.5V4H4ZM10%2012V11.5H9.5V12H10ZM4%2014H3.5V14.5H4V14ZM10%204.5H10.5V3.5H10V4V4.5ZM10%2014V14.5H10.5V14H10ZM4%2012H4.5V11.5H4V12ZM2%206V5.5H1.5V6H2ZM4%206V6.5H4.5V6H4ZM2%2012H1.5V12.5H2V12ZM12%2012V12.5H12.5V12H12ZM8%204V4.5H10V4V3.5H8V4ZM11%2012V11.5H10V12V12.5H11V12ZM10%2012H9.5V13H10H10.5V12H10ZM10%2013H9.5V14H10H10.5V13H10ZM4%2014H4.5V12H4H3.5V14H4ZM2%208H2.5V6H2H1.5V8H2ZM2%206V6.5H4V6V5.5H2V6ZM4%206H4.5V4H4H3.5V6H4ZM4%2012V11.5H2V12V12.5H4V12ZM2%2012H2.5V8H2H1.5V12H2ZM12%206H11.5V12H12H12.5V6H12ZM12%2012V11.5H11V12V12.5H12V12ZM10%2014V13.5H4V14V14.5H10V14ZM4%204V4.5H8V4V3.5H4V4Z'%20fill='%233B3B3B'/%3e%3c/svg%3e", we = ({
  label: n = "Label",
  value: s = 50,
  min: c = 0,
  max: r = 100,
  step: i = 1,
  defaultValue: h,
  onChange: u,
  showPercentage: V = !1,
  disabled: v = !1,
  loading: f = !1,
  className: o = ""
}) => {
  const [H, d] = p.useState(!1), [b, t] = p.useState(!1), [M, N] = p.useState(!1), [w, y] = p.useState(""), [a, C] = p.useState(null), m = p.useRef(null), k = p.useRef(null), A = b && a !== null ? a : s, F = -133, K = 133 - F, S = r !== c ? (A - c) / (r - c) : 0, O = F + S * K, T = 10, Y = p.useMemo(() => {
    const l = [];
    for (let L = 0; L <= T; L++) {
      const R = L / T, E = F + R * K, $ = (E - 90) * Math.PI / 180, D = 28;
      l.push({
        x: 32 + D * Math.cos($),
        y: 32 + D * Math.sin($),
        angle: E,
        lit: S > 0 && R <= S
      });
    }
    return l;
  }, [S]), Z = (l) => {
    l = Math.round(l / i) * i;
    const L = (String(i).split(".")[1] || "").length;
    return l = parseFloat(l.toFixed(L)), Math.max(c, Math.min(r, l));
  }, x = (l) => {
    u && u(l);
  }, B = f && !b, I = v || B, q = !B && (H || b), G = (l) => {
    if (I) return;
    l.preventDefault(), t(!0);
    const L = l.clientY, R = s, E = r - c, $ = (ne) => {
      const se = L - ne.clientY, ae = E / 150, U = Z(R + se * ae);
      C(U), x(U);
    }, D = () => {
      C(null), t(!1), window.removeEventListener("pointermove", $), window.removeEventListener("pointerup", D);
    };
    window.addEventListener("pointermove", $), window.addEventListener("pointerup", D);
  }, z = (l) => {
    if (I) return;
    l.preventDefault();
    const L = l.deltaY < 0 ? i : -i;
    x(Z(s + L));
  }, J = (l) => {
    I || (l.key === "ArrowUp" || l.key === "ArrowRight" ? (l.preventDefault(), x(Z(s + i))) : (l.key === "ArrowDown" || l.key === "ArrowLeft") && (l.preventDefault(), x(Z(s - i))));
  }, Q = (l) => {
    l.stopPropagation(), x(h !== void 0 ? h : c);
  }, X = () => {
    I || (N(!0), y(String(s)), setTimeout(() => k.current && k.current.focus(), 0));
  }, P = () => {
    N(!1);
    const l = parseFloat(w.replace(/%/g, ""));
    isNaN(l) || x(Z(l));
  }, ee = (l) => {
    l.key === "Enter" || l.key === "Tab" ? (l.preventDefault(), P()) : l.key === "Escape" && N(!1);
  };
  p.useEffect(() => {
    !H && !b && N(!1);
  }, [H, b]);
  const te = () => /* @__PURE__ */ e("img", { src: W, alt: "", width: "16", height: "16", style: { display: "block" } }), le = [
    "knob-component",
    v ? "disabled" : "",
    b ? "dragging" : "",
    f && !b ? "loading" : "",
    o
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ g(
    "div",
    {
      className: le,
      onMouseEnter: () => d(!0),
      onMouseLeave: () => d(!1),
      children: [
        /* @__PURE__ */ g("div", { className: "knob-body", children: [
          /* @__PURE__ */ e("svg", { className: "knob-dots", viewBox: "0 0 64 64", width: "64", height: "64", children: Y.map((l, L) => /* @__PURE__ */ e(
            "rect",
            {
              x: l.x - 1,
              y: l.y - 2,
              width: "2",
              height: "4",
              rx: "1",
              transform: `rotate(${l.angle}, ${l.x}, ${l.y})`,
              className: l.lit ? "dot-lit" : "dot-unlit"
            },
            L
          )) }),
          /* @__PURE__ */ e(
            "div",
            {
              className: "knob-handle",
              ref: m,
              onPointerDown: G,
              onWheel: z,
              onKeyDown: J,
              tabIndex: I ? -1 : 0,
              role: "slider",
              "aria-valuenow": s,
              "aria-valuemin": c,
              "aria-valuemax": r,
              "aria-label": n,
              "aria-busy": B,
              children: /* @__PURE__ */ e("div", { className: "knob-outer", children: /* @__PURE__ */ e("div", { className: "knob-inner", children: /* @__PURE__ */ e("div", { className: "knob-indicator", style: { transform: `rotate(${O}deg)` }, children: /* @__PURE__ */ e("div", { className: "knob-bar" }) }) }) })
            }
          )
        ] }),
        /* @__PURE__ */ g("div", { className: `knob-value-field ${q ? "active" : ""}`, children: [
          /* @__PURE__ */ e("span", { className: `knob-label-layer ${B ? "knob-label-loading" : ""}`, children: B ? /* @__PURE__ */ e("span", { className: "knob-loading-text", children: "Workin' on it" }) : n }),
          /* @__PURE__ */ g("div", { className: "knob-value-layer", children: [
            /* @__PURE__ */ g("div", { className: "knob-value-content", children: [
              M ? /* @__PURE__ */ e(
                "input",
                {
                  ref: k,
                  type: "text",
                  className: "knob-edit-input",
                  value: w,
                  onChange: (l) => y(l.target.value.replace(/%/g, "")),
                  onBlur: P,
                  onKeyDown: ee
                }
              ) : /* @__PURE__ */ e("span", { className: "knob-value-text", onClick: X, children: String(A) }),
              V && /* @__PURE__ */ e("span", { className: "knob-suffix", children: "%" })
            ] }),
            /* @__PURE__ */ e("button", { className: "knob-reset", onClick: Q, type: "button", "aria-label": "Reset", children: /* @__PURE__ */ e(te, {}) })
          ] })
        ] })
      ]
    }
  );
}, de = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_67_2967)'%3e%3cpath%20d='M8.5%2015.5H7.5V13.5H8.5V15.5ZM4.46484%2012.2422L3.0498%2013.6572L2.34277%2012.9502L3.75781%2011.5352L4.46484%2012.2422ZM13.6572%2012.9502L12.9502%2013.6572L11.5352%2012.2422L12.2422%2011.5352L13.6572%2012.9502ZM8%204.5C9.933%204.5%2011.5%206.067%2011.5%208C11.5%209.933%209.933%2011.5%208%2011.5C6.067%2011.5%204.5%209.933%204.5%208C4.5%206.067%206.067%204.5%208%204.5ZM8%205.5C6.61929%205.5%205.5%206.61929%205.5%208C5.5%209.38071%206.61929%2010.5%208%2010.5C9.38071%2010.5%2010.5%209.38071%2010.5%208C10.5%206.61929%209.38071%205.5%208%205.5ZM2.5%208.5H0.5V7.5H2.5V8.5ZM15.5%208.5H13.5V7.5H15.5V8.5ZM4.46484%203.75781L3.75781%204.46484L2.34277%203.0498L3.0498%202.34277L4.46484%203.75781ZM13.6572%203.0498L12.2422%204.46484L11.5352%203.75781L12.9502%202.34277L13.6572%203.0498ZM8.5%202.5H7.5V0.5H8.5V2.5Z'%20fill='%233B3B3B'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_67_2967'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", he = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M8.72856%203.05957C8.21998%204.51875%208.32493%206.18026%209.15727%207.62207C9.98964%209.06377%2011.3764%209.9852%2012.8946%2010.2744L13.6592%2010.4199L13.209%2011.0537C12.765%2011.6802%2012.1836%2012.2264%2011.4747%2012.6357C8.84413%2014.1543%205.48073%2013.2525%203.96196%2010.6221C2.44322%207.99153%203.34421%204.62822%205.97466%203.10938C6.6831%202.70035%207.44609%202.46787%208.21098%202.39648L8.9854%202.32324L8.72856%203.05957ZM7.5645%203.52441C7.19169%203.62381%206.82506%203.77232%206.47466%203.97461C4.32241%205.21721%203.58472%207.96978%204.82719%2010.1221C6.0698%2012.2743%208.82236%2013.012%2010.9747%2011.7695C11.3252%2011.5672%2011.6367%2011.3234%2011.9092%2011.0498C10.437%2010.5711%209.12764%209.5693%208.29204%208.12207C7.45628%206.6745%207.24268%205.03929%207.5645%203.52441ZM15%206H14V5H15V6ZM13%205H12V4H13V5ZM12%204H11V3H12V4ZM14%204H13V3H14V4ZM12.9991%202L13%203H12V1.99902L12.9991%202Z'%20fill='%233B3B3B'/%3e%3c/svg%3e", j = ({
  items: n = [
    { label: "Option 1", value: "option1" },
    { label: "Option 2", value: "option2" }
  ],
  value: s,
  onChange: c,
  disabled: r = !1,
  fullWidth: i = !1,
  showDot: h = !0,
  className: u = ""
}) => {
  const V = () => /* @__PURE__ */ e("img", { src: _, alt: "", width: "16", height: "16", style: { display: "block" } }), v = (t) => t === !0 ? /* @__PURE__ */ e(V, {}) : t === !1 || !t ? null : t, [f, o] = p.useState(!1), H = (t) => {
    !r && c && c(t);
  }, d = (t) => n.length === 1 || t === 0 ? "position-first" : t === n.length - 1 ? "position-last" : "position-middle", b = (t) => {
    if (s === n[t].value) return "";
    const M = t > 0 && n[t - 1].value !== s, N = t < n.length - 1 && n[t + 1].value !== s;
    return M && N ? "clip-both" : M ? "clip-left" : N ? "clip-right" : "";
  };
  return /* @__PURE__ */ e(
    "div",
    {
      className: `segmented-control ${i ? "full-width" : ""} ${r ? "disabled" : ""} ${f ? "pressing-active" : ""} ${u}`,
      role: "radiogroup",
      onMouseUp: () => o(!1),
      onMouseLeave: () => o(!1),
      children: n.map((t, M) => {
        const N = s === t.value, w = t.iconBefore !== void 0 && t.iconBefore !== !1, y = t.iconAfter !== void 0 && t.iconAfter !== !1, a = d(M), C = b(M);
        return /* @__PURE__ */ e(
          "button",
          {
            className: `segmented-control-item ${N ? "active" : ""} ${a} ${C}`,
            onClick: () => H(t.value),
            onMouseDown: N ? () => o(!0) : void 0,
            disabled: r,
            type: "button",
            role: "radio",
            "aria-checked": N,
            children: /* @__PURE__ */ g("div", { className: "sc-item-inner", children: [
              h && /* @__PURE__ */ e("span", { className: "sc-active-dot" }),
              w && /* @__PURE__ */ e("span", { className: "segmented-control-icon", children: v(t.iconBefore) }),
              t.label && /* @__PURE__ */ e("span", { className: "segmented-control-label", children: t.label }),
              y && /* @__PURE__ */ e("span", { className: "segmented-control-icon", children: v(t.iconAfter) })
            ] })
          },
          t.value
        );
      })
    }
  );
}, ue = () => /* @__PURE__ */ e("img", { src: de, alt: "", width: "16", height: "16", style: { display: "block" } }), fe = () => /* @__PURE__ */ e("img", { src: he, alt: "", width: "16", height: "16", style: { display: "block" } }), ge = () => /* @__PURE__ */ e("img", { src: W, alt: "", width: "16", height: "16", style: { display: "block" } }), Ce = ({
  imageSrc: n = "",
  fileName: s = "img_name.jpg",
  onImageChange: c,
  onImageReset: r,
  onReset: i,
  selectedView: h = "grid",
  onViewChange: u,
  hideViewToggle: V = !1,
  theme: v = "light",
  onThemeChange: f,
  disabled: o = !1,
  className: H = ""
}) => /* @__PURE__ */ e("div", { className: `navbar-component ${o ? "disabled" : ""} ${H}`, children: /* @__PURE__ */ e("div", { className: "navbar-outer", children: /* @__PURE__ */ g("div", { className: "navbar-inner", children: [
  /* @__PURE__ */ e("div", { className: "navbar-left", children: /* @__PURE__ */ e(
    oe,
    {
      imageSrc: n,
      fileName: s,
      onImageChange: c,
      onReset: r,
      disabled: o
    }
  ) }),
  !V && /* @__PURE__ */ e("div", { className: "navbar-center", children: /* @__PURE__ */ e(
    j,
    {
      items: [
        { value: "grid", label: "Stretch" },
        { value: "free", label: "Scatter" },
        { value: "palette", label: "Stain" }
      ],
      value: h,
      onChange: u,
      disabled: o
    }
  ) }),
  /* @__PURE__ */ g("div", { className: "navbar-right", children: [
    i && /* @__PURE__ */ e(
      ce,
      {
        iconBefore: /* @__PURE__ */ e(ge, {}),
        label: "",
        onClick: i,
        disabled: o
      }
    ),
    /* @__PURE__ */ e(
      j,
      {
        items: [
          { value: "light", iconBefore: /* @__PURE__ */ e(ue, {}) },
          { value: "dark", iconBefore: /* @__PURE__ */ e(fe, {}) }
        ],
        value: v,
        onChange: f,
        disabled: o
      }
    )
  ] }),
  /* @__PURE__ */ e("div", { className: "navbar-inner-shadow" })
] }) }) }), ve = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M6.70703%204L3.20703%207.5H12.5V4.5H13.5V11.5H12.5V8.5H3.20703L6.70703%2012L6%2012.707L1.29297%208L6%203.29297L6.70703%204Z'%20fill='%233B3B3B'/%3e%3c/svg%3e", Me = ({
  label: n = "Section title",
  level: s = 1,
  defaultOpened: c = !0,
  onToggle: r,
  onClick: i,
  className: h = ""
}) => {
  const [u, V] = p.useState(c), v = () => {
    if (s === 2) {
      i && i();
      return;
    }
    const d = !u;
    V(d), r && r(d);
  }, f = (d) => {
    (d.key === "Enter" || d.key === " ") && (d.preventDefault(), v());
  }, o = () => /* @__PURE__ */ e("svg", { width: "16", height: "16", viewBox: "0 0 16 16", fill: "none", children: /* @__PURE__ */ e(
    "path",
    {
      d: "M5.5 6.5H6.5V7.5H7.5V8.5H8.5V7.5H9.5V6.5H10.5V5.5H11.5V7.5H10.5V8.5H9.5V9.5H8.5V10.5H7.5V9.5H6.5V8.5H5.5V7.5H4.5V5.5H5.5V6.5Z",
      fill: "currentColor"
    }
  ) }), H = () => /* @__PURE__ */ e("img", { src: ve, alt: "", width: "16", height: "16", style: { display: "block" } });
  return s === 2 ? /* @__PURE__ */ g(
    "div",
    {
      className: `section-title-component level-2 ${h}`,
      onClick: v,
      onKeyDown: f,
      role: "button",
      tabIndex: 0,
      "aria-label": n,
      children: [
        /* @__PURE__ */ e("div", { className: "section-title-icon", children: /* @__PURE__ */ e(H, {}) }),
        /* @__PURE__ */ e("span", { className: "section-title-label", children: n })
      ]
    }
  ) : /* @__PURE__ */ g(
    "div",
    {
      className: `section-title-component ${u ? "opened" : "closed"} ${h}`,
      onClick: v,
      onKeyDown: f,
      role: "button",
      tabIndex: 0,
      "aria-expanded": u,
      "aria-label": n,
      children: [
        /* @__PURE__ */ e("span", { className: "section-title-label", children: n }),
        /* @__PURE__ */ e("div", { className: "section-title-icon", children: /* @__PURE__ */ e(o, {}) })
      ]
    }
  );
}, pe = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M7.5%2010.5H8.5V9.5H10.5V10.5H9.5V11.5H8.5V12.5H7.5V11.5H6.5V10.5H5.5V9.5H7.5V10.5ZM8.5%204.5H9.5V5.5H10.5V6.5H8.5V5.5H7.5V6.5H5.5V5.5H6.5V4.5H7.5V3.5H8.5V4.5Z'%20fill='%233B3B3B'/%3e%3c/svg%3e", ye = ({
  value: n = "",
  onChange: s,
  options: c = [],
  placeholder: r = "Select...",
  icon: i = !1,
  iconDynamic: h = !1,
  iconOnly: u = !1,
  disabled: V = !1,
  fullWidth: v = !1,
  className: f = ""
}) => {
  const o = p.useRef(null), H = () => /* @__PURE__ */ e("img", { src: _, alt: "", width: "16", height: "16", style: { display: "block" } }), d = () => /* @__PURE__ */ e("img", { src: pe, alt: "", width: "16", height: "16", style: { display: "block" } }), b = (a) => a === !0 ? /* @__PURE__ */ e(H, {}) : a === !1 || !a ? null : a, t = c.find((a) => a.value === n), M = t ? t.displayLabel || t.label : r, N = !t, w = h && (t != null && t.icon) ? t.icon : i, y = (a) => {
    !V && s && s(a.target.value);
  };
  return /* @__PURE__ */ g("div", { className: `select-component ${v ? "full-width" : ""} ${u ? "icon-only" : ""} ${V ? "disabled" : ""} ${f}`, children: [
    /* @__PURE__ */ e("div", { className: "select-outer", children: /* @__PURE__ */ g("div", { className: "select-inner", children: [
      w && /* @__PURE__ */ e("span", { className: "select-icon", children: b(w) }),
      !u && /* @__PURE__ */ e("span", { className: `select-label ${N ? "placeholder" : ""}`, children: M }),
      !u && /* @__PURE__ */ e("span", { className: "select-icon", children: /* @__PURE__ */ e(d, {}) })
    ] }) }),
    /* @__PURE__ */ g(
      "select",
      {
        ref: o,
        value: n,
        onChange: y,
        disabled: V,
        className: "select-native",
        children: [
          r && !n && /* @__PURE__ */ e("option", { value: "", disabled: !0, children: r }),
          c.map((a) => /* @__PURE__ */ e("option", { value: a.value, children: a.label }, a.value))
        ]
      }
    )
  ] });
}, Le = ({
  value: n = 50,
  min: s = 0,
  max: c = 100,
  step: r = 1,
  onChange: i,
  showPercentage: h = !1,
  disabled: u = !1,
  className: V = "",
  TextField: v
}) => {
  const [f, o] = p.useState(String(n)), [H, d] = p.useState(!1);
  p.useEffect(() => {
    const w = String(n);
    o(w), d(!1);
  }, [n, h]);
  const b = (w) => {
    if (!u && i) {
      const y = Number(w.target.value);
      i(y);
    }
  }, t = (w) => {
    o(w.replace(/%/g, "")), d(!1);
  }, M = () => {
    if (!u && i) {
      let w = f.replace(/%/g, "").trim();
      const y = Number(w);
      if (isNaN(y) || w === "")
        o(String(n)), d(!0), setTimeout(() => d(!1), 1e3);
      else {
        const a = Math.max(s, Math.min(c, y));
        i(a), o(String(a));
      }
    }
  }, N = h ? `${f}%` : f;
  return /* @__PURE__ */ g("div", { className: `slider-component ${u ? "disabled" : ""} ${V}`, children: [
    /* @__PURE__ */ e("div", { className: "slider-track-container", children: /* @__PURE__ */ e(
      "input",
      {
        type: "range",
        min: s,
        max: c,
        step: r,
        value: n,
        onChange: b,
        disabled: u,
        className: "slider-input"
      }
    ) }),
    v ? /* @__PURE__ */ e("div", { className: "slider-text-field-wrapper", children: /* @__PURE__ */ e(
      v,
      {
        type: "text",
        value: f,
        onChange: t,
        onBlur: M,
        disabled: u,
        error: H,
        suffix: h ? "%" : "",
        className: "slider-text-field"
      }
    ) }) : /* @__PURE__ */ e("div", { className: "slider-value-container", children: /* @__PURE__ */ e("div", { className: "slider-value-display", children: N }) })
  ] });
}, ke = ({
  value: n = "",
  onChange: s,
  onBlur: c,
  placeholder: r = "",
  type: i = "text",
  iconBefore: h = !1,
  iconAfter: u = !1,
  suffix: V = "",
  disabled: v = !1,
  error: f = !1,
  dropdown: o = null,
  className: H = ""
}) => {
  const [d, b] = p.useState(!1), t = p.useRef(null), M = () => /* @__PURE__ */ e("img", { src: _, alt: "", width: "16", height: "16", style: { display: "block" } }), N = (m) => m === !0 ? /* @__PURE__ */ e(M, {}) : m === !1 || !m ? null : m, w = (m) => {
    !v && s && s(m.target.value);
  }, y = () => {
    b(!0);
  }, a = (m) => {
    m.key === "Enter" && m.target.blur();
  }, C = (m) => {
    t.current && t.current.contains(m.relatedTarget) || (b(!1), c && c(m));
  };
  return /* @__PURE__ */ g("div", { ref: t, className: `text-field-component ${v ? "disabled" : ""} ${f ? "error" : ""} ${d ? "focused" : ""} ${o ? "has-dropdown" : ""} ${H}`, children: [
    /* @__PURE__ */ g("div", { className: "text-field-container", children: [
      /* @__PURE__ */ g("div", { className: "text-field-inner", children: [
        h && /* @__PURE__ */ e("div", { className: "text-field-icon", children: N(h) }),
        /* @__PURE__ */ e(
          "input",
          {
            type: i,
            value: n,
            onChange: w,
            onFocus: y,
            onBlur: C,
            onKeyDown: a,
            placeholder: r,
            disabled: v,
            className: "text-field-input"
          }
        ),
        V && /* @__PURE__ */ e("span", { className: "text-field-suffix", children: V }),
        u && /* @__PURE__ */ e("div", { className: "text-field-icon", children: N(u) })
      ] }),
      /* @__PURE__ */ e("div", { className: "text-field-shadow-overlay" })
    ] }),
    o && d && /* @__PURE__ */ e("div", { className: "text-field-dropdown", onMouseDown: (m) => m.preventDefault(), children: o }),
    f && typeof f == "string" && /* @__PURE__ */ e("div", { className: "text-field-error-message", children: f })
  ] });
};
export {
  ce as Button,
  be as Control,
  Ne as Divider,
  oe as ImageReplacer,
  we as Knob,
  Ce as Navbar,
  Me as SectionTitle,
  j as SegmentedControl,
  ye as Select,
  Le as Slider,
  ke as TextField
};
