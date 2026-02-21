import e from "react";
const S = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_1_133)'%3e%3cpath%20d='M10.1812%200.686096C11.5148%200.328756%2012.8862%201.12011%2013.2437%202.45367L15.314%2010.1812C15.6713%2011.5148%2014.8799%2012.8863%2013.5464%2013.2437L5.81885%2015.314C4.48528%2015.6714%203.11383%2014.8799%202.75635%2013.5464L0.686035%205.81891C0.3287%204.48531%201.12007%203.11385%202.45361%202.75641L10.1812%200.686096ZM12.2769%202.71246C12.0623%201.91251%2011.24%201.43754%2010.4399%201.65192L2.7124%203.72223C1.91233%203.93673%201.43746%204.75999%201.65186%205.56012L3.72217%2013.2877C3.93671%2014.0877%204.75996%2014.5626%205.56006%2014.3482L13.2876%2012.2769C14.0875%2012.0623%2014.5625%2011.24%2014.3481%2010.44L12.2769%202.71246ZM6.42627%208.99664C7.07825%208.82195%207.74859%209.20895%207.92334%209.8609C8.09805%2010.5129%207.7111%2011.1833%207.05908%2011.358C6.4071%2011.5326%205.73671%2011.1457%205.56201%2010.4937C5.38733%209.84177%205.77438%209.17143%206.42627%208.99664ZM9.86084%208.07672C10.5129%207.90201%2011.1832%208.28897%2011.3579%208.94098C11.5325%209.59292%2011.1456%2010.2634%2010.4937%2010.438C9.84176%2010.6127%209.17142%2010.2256%208.99658%209.57379C8.82189%208.92182%209.2089%208.25148%209.86084%208.07672ZM5.50635%205.56207C6.15826%205.38748%206.82865%205.77447%207.00342%206.42633C7.1781%207.07826%206.79103%207.74859%206.13916%207.9234C5.48715%208.09811%204.8168%207.71116%204.64209%207.05914C4.46744%206.40716%204.85436%205.73677%205.50635%205.56207ZM8.94092%204.64215C9.59286%204.46759%2010.2633%204.85447%2010.438%205.50641C10.6126%206.15827%2010.2255%206.82866%209.57373%207.00348C8.9218%207.17816%208.25147%206.79108%208.07666%206.13922C7.90195%205.48721%208.2889%204.81686%208.94092%204.64215Z'%20fill='%233B3B3B'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_1_133'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", ne = ({
  variant: a = "plain",
  size: n = "default",
  iconBefore: c = !1,
  iconAfter: o = !1,
  label: r = "Label",
  onClick: d,
  disabled: u = !1,
  fullWidth: p = !1,
  active: g = !1,
  className: f = ""
}) => {
  const i = () => /* @__PURE__ */ e.createElement("img", { src: S, alt: "", width: "16", height: "16", style: { display: "block" } }), h = (m) => m === !0 ? /* @__PURE__ */ e.createElement(i, null) : m === !1 ? null : m;
  return /* @__PURE__ */ e.createElement(
    "button",
    {
      className: `button-component ${n === "large" ? "large" : ""} ${p ? "full-width" : ""} ${g ? "active" : ""} ${f}`,
      onClick: d,
      disabled: u,
      type: "button"
    },
    /* @__PURE__ */ e.createElement("div", { className: "button-outer" }, /* @__PURE__ */ e.createElement("div", { className: "button-inner" }, c && /* @__PURE__ */ e.createElement("span", { className: "button-icon" }, h(c)), r && /* @__PURE__ */ e.createElement("span", { className: "button-label" }, r), o && /* @__PURE__ */ e.createElement("span", { className: "button-icon" }, h(o))))
  );
}, he = ({
  label: a = "Label",
  description: n = "",
  helperText: c = "",
  children: o,
  className: r = ""
}) => /* @__PURE__ */ e.createElement("div", { className: `control-component ${r}` }, /* @__PURE__ */ e.createElement("div", { className: "control-label-row" }, /* @__PURE__ */ e.createElement("div", { className: "control-label-half control-label-half-left" }, /* @__PURE__ */ e.createElement("div", { className: "control-label-spacer" }), /* @__PURE__ */ e.createElement("div", { className: "control-label-bracket" }, /* @__PURE__ */ e.createElement("div", { className: "control-label-bracket-top" }), /* @__PURE__ */ e.createElement("div", { className: "control-label-bracket-bottom" }))), /* @__PURE__ */ e.createElement("div", { className: "control-label-half control-label-half-right" }, /* @__PURE__ */ e.createElement("div", { className: "control-label-bracket" }, /* @__PURE__ */ e.createElement("div", { className: "control-label-bracket-top" }), /* @__PURE__ */ e.createElement("div", { className: "control-label-bracket-bottom" })), /* @__PURE__ */ e.createElement("div", { className: "control-label-spacer" })), /* @__PURE__ */ e.createElement("span", { className: "control-label-text" }, a)), /* @__PURE__ */ e.createElement("div", { className: "control-content" }, o), n && /* @__PURE__ */ e.createElement("div", { className: "control-description" }, n), c && /* @__PURE__ */ e.createElement("div", { className: "control-helper-text" }, c)), Ee = ({
  spacing: a = "md",
  className: n = ""
}) => {
  const c = {
    sm: "divider-spacing-sm",
    md: "divider-spacing-md",
    lg: "divider-spacing-lg"
  };
  return /* @__PURE__ */ e.createElement("div", { className: `divider-wrapper ${c[a]} ${n}` }, /* @__PURE__ */ e.createElement("div", { className: "divider-line" }));
}, se = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_1_131)'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M1.5%2010.5H2.5V11.5H10.793L8.29297%209L9%208.29297L12.707%2012L9%2015.707L8.29297%2015L10.793%2012.5H1.5V11.5H0.5V7.5H1.5V10.5ZM7.70703%201L5.20703%203.5H14.5V4.5H15.5V8.5H14.5V5.5H13.5V4.5H5.20703L7.70703%207L7%207.70703L3.29297%204L7%200.292969L7.70703%201Z'%20fill='%233B3B3B'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_1_131'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", ce = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M13.5%202.5H14.5V14.5H1.5V1.5H13.5V2.5ZM2.5%2013.5H4.79297L11%207.29297L13.5%209.79297V3.5H12.5V2.5H2.5V13.5ZM6.20703%2013.5H13.5V11.207L11%208.70703L6.20703%2013.5ZM6.5%204.5C7.60457%204.5%208.5%205.39543%208.5%206.5C8.5%207.60457%207.60457%208.5%206.5%208.5C5.39543%208.5%204.5%207.60457%204.5%206.5C4.5%205.39543%205.39543%204.5%206.5%204.5ZM6.5%205.5C5.94772%205.5%205.5%205.94772%205.5%206.5C5.5%207.05228%205.94772%207.5%206.5%207.5C7.05228%207.5%207.5%207.05228%207.5%206.5C7.5%205.94772%207.05228%205.5%206.5%205.5Z'%20fill='%233B3B3B'/%3e%3c/svg%3e", re = ({
  imageSrc: a = "",
  fileName: n = "No image selected",
  onImageChange: c,
  onReset: o,
  accept: r = "image/*",
  disabled: d = !1,
  className: u = ""
}) => {
  const [p, g] = e.useState(!1), [f, i] = e.useState(a), [h, m] = e.useState(n), E = e.useRef(null);
  e.useEffect(() => {
    i(a);
  }, [a]), e.useEffect(() => {
    m(n);
  }, [n]);
  const t = (s) => {
    if (!s) return "No image selected";
    if (s.length <= 32) return s;
    const b = s.lastIndexOf(".");
    if (b > 0 && s.length - b <= 5) {
      const v = s.substring(b);
      return `${s.substring(0, b).substring(0, 32 - v.length - 3)}...${v}`;
    }
    return s.substring(0, 29) + "...";
  }, N = () => /* @__PURE__ */ e.createElement("img", { src: se, alt: "", width: "16", height: "16", style: { display: "block" } }), V = () => {
    !d && E.current && E.current.click();
  }, H = (s) => {
    var M;
    const b = (M = s.target.files) == null ? void 0 : M[0];
    if (!b) return;
    const v = URL.createObjectURL(b);
    i(v), m(b.name), c && c(b, v), s.target.value = "";
  }, w = (s) => {
    s.stopPropagation(), i(""), m("No image selected"), o && o();
  };
  return /* @__PURE__ */ e.createElement(
    "div",
    {
      className: `image-replacer ${p ? "hover" : ""} ${d ? "disabled" : ""} ${u}`,
      onMouseEnter: () => !d && g(!0),
      onMouseLeave: () => g(!1),
      onClick: V
    },
    /* @__PURE__ */ e.createElement(
      "input",
      {
        ref: E,
        type: "file",
        accept: r,
        onChange: H,
        disabled: d,
        style: { display: "none" },
        "aria-label": "Upload image"
      }
    ),
    /* @__PURE__ */ e.createElement("div", { className: "image-replacer-thumbnail" }, f ? /* @__PURE__ */ e.createElement(
      "img",
      {
        src: f,
        alt: h,
        className: "image-replacer-image"
      }
    ) : /* @__PURE__ */ e.createElement("div", { className: "image-replacer-placeholder" }, /* @__PURE__ */ e.createElement("img", { src: ce, alt: "", width: "20", height: "20", style: { display: "block" } })), /* @__PURE__ */ e.createElement("div", { className: "image-replacer-thumbnail-shadow" })),
    /* @__PURE__ */ e.createElement("div", { className: "image-replacer-filename" }, t(h)),
    f && /* @__PURE__ */ e.createElement(
      "button",
      {
        className: "image-replacer-reset",
        onClick: w,
        disabled: d,
        type: "button",
        "aria-label": "Replace image"
      },
      /* @__PURE__ */ e.createElement(N, null)
    ),
    p && /* @__PURE__ */ e.createElement("div", { className: "image-replacer-hover-overlay" })
  );
}, U = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M9%209L12%206L15%209'%20stroke='%233B3B3B'%20stroke-linecap='square'/%3e%3cpath%20d='M4%204V3.5H3.5V4H4ZM10%2012V11.5H9.5V12H10ZM4%2014H3.5V14.5H4V14ZM10%204.5H10.5V3.5H10V4V4.5ZM10%2014V14.5H10.5V14H10ZM4%2012H4.5V11.5H4V12ZM2%206V5.5H1.5V6H2ZM4%206V6.5H4.5V6H4ZM2%2012H1.5V12.5H2V12ZM12%2012V12.5H12.5V12H12ZM8%204V4.5H10V4V3.5H8V4ZM11%2012V11.5H10V12V12.5H11V12ZM10%2012H9.5V13H10H10.5V12H10ZM10%2013H9.5V14H10H10.5V13H10ZM4%2014H4.5V12H4H3.5V14H4ZM2%208H2.5V6H2H1.5V8H2ZM2%206V6.5H4V6V5.5H2V6ZM4%206H4.5V4H4H3.5V6H4ZM4%2012V11.5H2V12V12.5H4V12ZM2%2012H2.5V8H2H1.5V12H2ZM12%206H11.5V12H12H12.5V6H12ZM12%2012V11.5H11V12V12.5H12V12ZM10%2014V13.5H4V14V14.5H10V14ZM4%204V4.5H8V4V3.5H4V4Z'%20fill='%233B3B3B'/%3e%3c/svg%3e", Ve = ({
  label: a = "Label",
  value: n = 50,
  min: c = 0,
  max: o = 100,
  step: r = 1,
  defaultValue: d,
  onChange: u,
  showPercentage: p = !1,
  disabled: g = !1,
  loading: f = !1,
  className: i = ""
}) => {
  const [h, m] = e.useState(!1), [E, t] = e.useState(!1), [N, V] = e.useState(!1), [H, w] = e.useState(""), [s, b] = e.useState(null), v = e.useRef(null), M = e.useRef(null), R = E && s !== null ? s : n, _ = -133, A = 133 - _, I = o !== c ? (R - c) / (o - c) : 0, W = _ + I * A, F = 10, O = e.useMemo(() => {
    const l = [];
    for (let C = 0; C <= F; C++) {
      const $ = C / F, D = _ + $ * A, Z = (D - 90) * Math.PI / 180, B = 28;
      l.push({
        x: 32 + B * Math.cos(Z),
        y: 32 + B * Math.sin(Z),
        angle: D,
        lit: I > 0 && $ <= I
      });
    }
    return l;
  }, [I]), k = (l) => {
    l = Math.round(l / r) * r;
    const C = (String(r).split(".")[1] || "").length;
    return l = parseFloat(l.toFixed(C)), Math.max(c, Math.min(o, l));
  }, y = (l) => {
    u && u(l);
  }, L = f && !E, x = g || L, Y = !L && (h || E), j = (l) => {
    if (x) return;
    l.preventDefault(), t(!0);
    const C = l.clientY, $ = n, D = o - c, Z = (te) => {
      const le = C - te.clientY, ae = D / 150, T = k($ + le * ae);
      b(T), y(T);
    }, B = () => {
      b(null), t(!1), window.removeEventListener("pointermove", Z), window.removeEventListener("pointerup", B);
    };
    window.addEventListener("pointermove", Z), window.addEventListener("pointerup", B);
  }, q = (l) => {
    if (x) return;
    l.preventDefault();
    const C = l.deltaY < 0 ? r : -r;
    y(k(n + C));
  }, G = (l) => {
    x || (l.key === "ArrowUp" || l.key === "ArrowRight" ? (l.preventDefault(), y(k(n + r))) : (l.key === "ArrowDown" || l.key === "ArrowLeft") && (l.preventDefault(), y(k(n - r))));
  }, z = (l) => {
    l.stopPropagation(), y(d !== void 0 ? d : c);
  }, J = () => {
    x || (V(!0), w(String(n)), setTimeout(() => M.current && M.current.focus(), 0));
  }, K = () => {
    V(!1);
    const l = parseFloat(H.replace(/%/g, ""));
    isNaN(l) || y(k(l));
  }, Q = (l) => {
    l.key === "Enter" || l.key === "Tab" ? (l.preventDefault(), K()) : l.key === "Escape" && V(!1);
  };
  e.useEffect(() => {
    !h && !E && V(!1);
  }, [h, E]);
  const X = () => /* @__PURE__ */ e.createElement("img", { src: U, alt: "", width: "16", height: "16", style: { display: "block" } }), ee = [
    "knob-component",
    g ? "disabled" : "",
    E ? "dragging" : "",
    f && !E ? "loading" : "",
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ e.createElement(
    "div",
    {
      className: ee,
      onMouseEnter: () => m(!0),
      onMouseLeave: () => m(!1)
    },
    /* @__PURE__ */ e.createElement("div", { className: "knob-body" }, /* @__PURE__ */ e.createElement("svg", { className: "knob-dots", viewBox: "0 0 64 64", width: "64", height: "64" }, O.map((l, C) => /* @__PURE__ */ e.createElement(
      "rect",
      {
        key: C,
        x: l.x - 1,
        y: l.y - 2,
        width: "2",
        height: "4",
        rx: "1",
        transform: `rotate(${l.angle}, ${l.x}, ${l.y})`,
        className: l.lit ? "dot-lit" : "dot-unlit"
      }
    ))), /* @__PURE__ */ e.createElement(
      "div",
      {
        className: "knob-handle",
        ref: v,
        onPointerDown: j,
        onWheel: q,
        onKeyDown: G,
        tabIndex: x ? -1 : 0,
        role: "slider",
        "aria-valuenow": n,
        "aria-valuemin": c,
        "aria-valuemax": o,
        "aria-label": a,
        "aria-busy": L
      },
      /* @__PURE__ */ e.createElement("div", { className: "knob-outer" }, /* @__PURE__ */ e.createElement("div", { className: "knob-inner" }, /* @__PURE__ */ e.createElement("div", { className: "knob-indicator", style: { transform: `rotate(${W}deg)` } }, /* @__PURE__ */ e.createElement("div", { className: "knob-bar" }))))
    )),
    /* @__PURE__ */ e.createElement("div", { className: `knob-value-field ${Y ? "active" : ""}` }, /* @__PURE__ */ e.createElement("span", { className: `knob-label-layer ${L ? "knob-label-loading" : ""}` }, L ? /* @__PURE__ */ e.createElement("span", { className: "knob-loading-text" }, "Workin' on it") : a), /* @__PURE__ */ e.createElement("div", { className: "knob-value-layer" }, /* @__PURE__ */ e.createElement("div", { className: "knob-value-content" }, N ? /* @__PURE__ */ e.createElement(
      "input",
      {
        ref: M,
        type: "text",
        className: "knob-edit-input",
        value: H,
        onChange: (l) => w(l.target.value.replace(/%/g, "")),
        onBlur: K,
        onKeyDown: Q
      }
    ) : /* @__PURE__ */ e.createElement("span", { className: "knob-value-text", onClick: J }, String(R)), p && /* @__PURE__ */ e.createElement("span", { className: "knob-suffix" }, "%")), /* @__PURE__ */ e.createElement("button", { className: "knob-reset", onClick: z, type: "button", "aria-label": "Reset" }, /* @__PURE__ */ e.createElement(X, null))))
  );
}, oe = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20clip-path='url(%23clip0_67_2967)'%3e%3cpath%20d='M8.5%2015.5H7.5V13.5H8.5V15.5ZM4.46484%2012.2422L3.0498%2013.6572L2.34277%2012.9502L3.75781%2011.5352L4.46484%2012.2422ZM13.6572%2012.9502L12.9502%2013.6572L11.5352%2012.2422L12.2422%2011.5352L13.6572%2012.9502ZM8%204.5C9.933%204.5%2011.5%206.067%2011.5%208C11.5%209.933%209.933%2011.5%208%2011.5C6.067%2011.5%204.5%209.933%204.5%208C4.5%206.067%206.067%204.5%208%204.5ZM8%205.5C6.61929%205.5%205.5%206.61929%205.5%208C5.5%209.38071%206.61929%2010.5%208%2010.5C9.38071%2010.5%2010.5%209.38071%2010.5%208C10.5%206.61929%209.38071%205.5%208%205.5ZM2.5%208.5H0.5V7.5H2.5V8.5ZM15.5%208.5H13.5V7.5H15.5V8.5ZM4.46484%203.75781L3.75781%204.46484L2.34277%203.0498L3.0498%202.34277L4.46484%203.75781ZM13.6572%203.0498L12.2422%204.46484L11.5352%203.75781L12.9502%202.34277L13.6572%203.0498ZM8.5%202.5H7.5V0.5H8.5V2.5Z'%20fill='%233B3B3B'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_67_2967'%3e%3crect%20width='16'%20height='16'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e", ie = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M8.72856%203.05957C8.21998%204.51875%208.32493%206.18026%209.15727%207.62207C9.98964%209.06377%2011.3764%209.9852%2012.8946%2010.2744L13.6592%2010.4199L13.209%2011.0537C12.765%2011.6802%2012.1836%2012.2264%2011.4747%2012.6357C8.84413%2014.1543%205.48073%2013.2525%203.96196%2010.6221C2.44322%207.99153%203.34421%204.62822%205.97466%203.10938C6.6831%202.70035%207.44609%202.46787%208.21098%202.39648L8.9854%202.32324L8.72856%203.05957ZM7.5645%203.52441C7.19169%203.62381%206.82506%203.77232%206.47466%203.97461C4.32241%205.21721%203.58472%207.96978%204.82719%2010.1221C6.0698%2012.2743%208.82236%2013.012%2010.9747%2011.7695C11.3252%2011.5672%2011.6367%2011.3234%2011.9092%2011.0498C10.437%2010.5711%209.12764%209.5693%208.29204%208.12207C7.45628%206.6745%207.24268%205.03929%207.5645%203.52441ZM15%206H14V5H15V6ZM13%205H12V4H13V5ZM12%204H11V3H12V4ZM14%204H13V3H14V4ZM12.9991%202L13%203H12V1.99902L12.9991%202Z'%20fill='%233B3B3B'/%3e%3c/svg%3e", P = ({
  items: a = [
    { label: "Option 1", value: "option1" },
    { label: "Option 2", value: "option2" }
  ],
  value: n,
  onChange: c,
  disabled: o = !1,
  fullWidth: r = !1,
  showDot: d = !0,
  className: u = ""
}) => {
  const p = () => /* @__PURE__ */ e.createElement("img", { src: S, alt: "", width: "16", height: "16", style: { display: "block" } }), g = (t) => t === !0 ? /* @__PURE__ */ e.createElement(p, null) : t === !1 || !t ? null : t, [f, i] = e.useState(!1), h = (t) => {
    !o && c && c(t);
  }, m = (t) => a.length === 1 || t === 0 ? "position-first" : t === a.length - 1 ? "position-last" : "position-middle", E = (t) => {
    if (n === a[t].value) return "";
    const N = t > 0 && a[t - 1].value !== n, V = t < a.length - 1 && a[t + 1].value !== n;
    return N && V ? "clip-both" : N ? "clip-left" : V ? "clip-right" : "";
  };
  return /* @__PURE__ */ e.createElement(
    "div",
    {
      className: `segmented-control ${r ? "full-width" : ""} ${o ? "disabled" : ""} ${f ? "pressing-active" : ""} ${u}`,
      role: "radiogroup",
      onMouseUp: () => i(!1),
      onMouseLeave: () => i(!1)
    },
    a.map((t, N) => {
      const V = n === t.value, H = t.iconBefore !== void 0 && t.iconBefore !== !1, w = t.iconAfter !== void 0 && t.iconAfter !== !1, s = m(N), b = E(N);
      return /* @__PURE__ */ e.createElement(
        "button",
        {
          key: t.value,
          className: `segmented-control-item ${V ? "active" : ""} ${s} ${b}`,
          onClick: () => h(t.value),
          onMouseDown: V ? () => i(!0) : void 0,
          disabled: o,
          type: "button",
          role: "radio",
          "aria-checked": V
        },
        /* @__PURE__ */ e.createElement("div", { className: "sc-item-inner" }, d && /* @__PURE__ */ e.createElement("span", { className: "sc-active-dot" }), H && /* @__PURE__ */ e.createElement("span", { className: "segmented-control-icon" }, g(t.iconBefore)), t.label && /* @__PURE__ */ e.createElement("span", { className: "segmented-control-label" }, t.label), w && /* @__PURE__ */ e.createElement("span", { className: "segmented-control-icon" }, g(t.iconAfter)))
      );
    })
  );
}, me = () => /* @__PURE__ */ e.createElement("img", { src: oe, alt: "", width: "16", height: "16", style: { display: "block" } }), de = () => /* @__PURE__ */ e.createElement("img", { src: ie, alt: "", width: "16", height: "16", style: { display: "block" } }), ue = () => /* @__PURE__ */ e.createElement("img", { src: U, alt: "", width: "16", height: "16", style: { display: "block" } }), He = ({
  imageSrc: a = "",
  fileName: n = "img_name.jpg",
  onImageChange: c,
  onImageReset: o,
  onReset: r,
  selectedView: d = "grid",
  onViewChange: u,
  hideViewToggle: p = !1,
  theme: g = "light",
  onThemeChange: f,
  disabled: i = !1,
  className: h = ""
}) => /* @__PURE__ */ e.createElement("div", { className: `navbar-component ${i ? "disabled" : ""} ${h}` }, /* @__PURE__ */ e.createElement("div", { className: "navbar-outer" }, /* @__PURE__ */ e.createElement("div", { className: "navbar-inner" }, /* @__PURE__ */ e.createElement("div", { className: "navbar-left" }, /* @__PURE__ */ e.createElement(
  re,
  {
    imageSrc: a,
    fileName: n,
    onImageChange: c,
    onReset: o,
    disabled: i
  }
)), !p && /* @__PURE__ */ e.createElement("div", { className: "navbar-center" }, /* @__PURE__ */ e.createElement(
  P,
  {
    items: [
      { value: "grid", label: "Stretch" },
      { value: "free", label: "Scatter" },
      { value: "palette", label: "Stain" }
    ],
    value: d,
    onChange: u,
    disabled: i
  }
)), /* @__PURE__ */ e.createElement("div", { className: "navbar-right" }, r && /* @__PURE__ */ e.createElement(
  ne,
  {
    iconBefore: /* @__PURE__ */ e.createElement(ue, null),
    label: "",
    onClick: r,
    disabled: i
  }
), /* @__PURE__ */ e.createElement(
  P,
  {
    items: [
      { value: "light", iconBefore: /* @__PURE__ */ e.createElement(me, null) },
      { value: "dark", iconBefore: /* @__PURE__ */ e.createElement(de, null) }
    ],
    value: g,
    onChange: f,
    disabled: i
  }
)), /* @__PURE__ */ e.createElement("div", { className: "navbar-inner-shadow" })))), fe = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M6.70703%204L3.20703%207.5H12.5V4.5H13.5V11.5H12.5V8.5H3.20703L6.70703%2012L6%2012.707L1.29297%208L6%203.29297L6.70703%204Z'%20fill='%233B3B3B'/%3e%3c/svg%3e", be = ({
  label: a = "Section title",
  level: n = 1,
  defaultOpened: c = !0,
  onToggle: o,
  onClick: r,
  className: d = ""
}) => {
  const [u, p] = e.useState(c), g = () => {
    if (n === 2) {
      r && r();
      return;
    }
    const m = !u;
    p(m), o && o(m);
  }, f = (m) => {
    (m.key === "Enter" || m.key === " ") && (m.preventDefault(), g());
  }, i = () => /* @__PURE__ */ e.createElement("svg", { width: "16", height: "16", viewBox: "0 0 16 16", fill: "none" }, /* @__PURE__ */ e.createElement(
    "path",
    {
      d: "M5.5 6.5H6.5V7.5H7.5V8.5H8.5V7.5H9.5V6.5H10.5V5.5H11.5V7.5H10.5V8.5H9.5V9.5H8.5V10.5H7.5V9.5H6.5V8.5H5.5V7.5H4.5V5.5H5.5V6.5Z",
      fill: "currentColor"
    }
  )), h = () => /* @__PURE__ */ e.createElement("img", { src: fe, alt: "", width: "16", height: "16", style: { display: "block" } });
  return n === 2 ? /* @__PURE__ */ e.createElement(
    "div",
    {
      className: `section-title-component level-2 ${d}`,
      onClick: g,
      onKeyDown: f,
      role: "button",
      tabIndex: 0,
      "aria-label": a
    },
    /* @__PURE__ */ e.createElement("div", { className: "section-title-icon" }, /* @__PURE__ */ e.createElement(h, null)),
    /* @__PURE__ */ e.createElement("span", { className: "section-title-label" }, a)
  ) : /* @__PURE__ */ e.createElement(
    "div",
    {
      className: `section-title-component ${u ? "opened" : "closed"} ${d}`,
      onClick: g,
      onKeyDown: f,
      role: "button",
      tabIndex: 0,
      "aria-expanded": u,
      "aria-label": a
    },
    /* @__PURE__ */ e.createElement("span", { className: "section-title-label" }, a),
    /* @__PURE__ */ e.createElement("div", { className: "section-title-icon" }, /* @__PURE__ */ e.createElement(i, null))
  );
}, ge = "data:image/svg+xml,%3csvg%20width='16'%20height='16'%20viewBox='0%200%2016%2016'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M7.5%2010.5H8.5V9.5H10.5V10.5H9.5V11.5H8.5V12.5H7.5V11.5H6.5V10.5H5.5V9.5H7.5V10.5ZM8.5%204.5H9.5V5.5H10.5V6.5H8.5V5.5H7.5V6.5H5.5V5.5H6.5V4.5H7.5V3.5H8.5V4.5Z'%20fill='%233B3B3B'/%3e%3c/svg%3e", Ne = ({
  value: a = "",
  onChange: n,
  options: c = [],
  placeholder: o = "Select...",
  icon: r = !1,
  iconDynamic: d = !1,
  iconOnly: u = !1,
  disabled: p = !1,
  fullWidth: g = !1,
  className: f = ""
}) => {
  const i = e.useRef(null), h = () => /* @__PURE__ */ e.createElement("img", { src: S, alt: "", width: "16", height: "16", style: { display: "block" } }), m = () => /* @__PURE__ */ e.createElement("img", { src: ge, alt: "", width: "16", height: "16", style: { display: "block" } }), E = (s) => s === !0 ? /* @__PURE__ */ e.createElement(h, null) : s === !1 || !s ? null : s, t = c.find((s) => s.value === a), N = t ? t.displayLabel || t.label : o, V = !t, H = d && (t != null && t.icon) ? t.icon : r, w = (s) => {
    !p && n && n(s.target.value);
  };
  return /* @__PURE__ */ e.createElement("div", { className: `select-component ${g ? "full-width" : ""} ${u ? "icon-only" : ""} ${p ? "disabled" : ""} ${f}` }, /* @__PURE__ */ e.createElement("div", { className: "select-outer" }, /* @__PURE__ */ e.createElement("div", { className: "select-inner" }, H && /* @__PURE__ */ e.createElement("span", { className: "select-icon" }, E(H)), !u && /* @__PURE__ */ e.createElement("span", { className: `select-label ${V ? "placeholder" : ""}` }, N), !u && /* @__PURE__ */ e.createElement("span", { className: "select-icon" }, /* @__PURE__ */ e.createElement(m, null)))), /* @__PURE__ */ e.createElement(
    "select",
    {
      ref: i,
      value: a,
      onChange: w,
      disabled: p,
      className: "select-native"
    },
    o && !a && /* @__PURE__ */ e.createElement("option", { value: "", disabled: !0 }, o),
    c.map((s) => /* @__PURE__ */ e.createElement("option", { key: s.value, value: s.value }, s.label))
  ));
}, we = ({
  value: a = 50,
  min: n = 0,
  max: c = 100,
  step: o = 1,
  onChange: r,
  showPercentage: d = !1,
  disabled: u = !1,
  className: p = "",
  TextField: g
}) => {
  const [f, i] = e.useState(String(a)), [h, m] = e.useState(!1);
  e.useEffect(() => {
    const H = String(a);
    i(H), m(!1);
  }, [a, d]);
  const E = (H) => {
    if (!u && r) {
      const w = Number(H.target.value);
      r(w);
    }
  }, t = (H) => {
    i(H.replace(/%/g, "")), m(!1);
  }, N = () => {
    if (!u && r) {
      let H = f.replace(/%/g, "").trim();
      const w = Number(H);
      if (isNaN(w) || H === "")
        i(String(a)), m(!0), setTimeout(() => m(!1), 1e3);
      else {
        const s = Math.max(n, Math.min(c, w));
        r(s), i(String(s));
      }
    }
  }, V = d ? `${f}%` : f;
  return /* @__PURE__ */ e.createElement("div", { className: `slider-component ${u ? "disabled" : ""} ${p}` }, /* @__PURE__ */ e.createElement("div", { className: "slider-track-container" }, /* @__PURE__ */ e.createElement(
    "input",
    {
      type: "range",
      min: n,
      max: c,
      step: o,
      value: a,
      onChange: E,
      disabled: u,
      className: "slider-input"
    }
  )), g ? /* @__PURE__ */ e.createElement("div", { className: "slider-text-field-wrapper" }, /* @__PURE__ */ e.createElement(
    g,
    {
      type: "text",
      value: f,
      onChange: t,
      onBlur: N,
      disabled: u,
      error: h,
      suffix: d ? "%" : "",
      className: "slider-text-field"
    }
  )) : /* @__PURE__ */ e.createElement("div", { className: "slider-value-container" }, /* @__PURE__ */ e.createElement("div", { className: "slider-value-display" }, V)));
}, Ce = ({
  value: a = "",
  onChange: n,
  onBlur: c,
  placeholder: o = "",
  type: r = "text",
  iconBefore: d = !1,
  iconAfter: u = !1,
  suffix: p = "",
  disabled: g = !1,
  error: f = !1,
  dropdown: i = null,
  className: h = ""
}) => {
  const [m, E] = e.useState(!1), t = e.useRef(null), N = () => /* @__PURE__ */ e.createElement("img", { src: S, alt: "", width: "16", height: "16", style: { display: "block" } }), V = (v) => v === !0 ? /* @__PURE__ */ e.createElement(N, null) : v === !1 || !v ? null : v, H = (v) => {
    !g && n && n(v.target.value);
  }, w = () => {
    E(!0);
  }, s = (v) => {
    v.key === "Enter" && v.target.blur();
  }, b = (v) => {
    t.current && t.current.contains(v.relatedTarget) || (E(!1), c && c(v));
  };
  return /* @__PURE__ */ e.createElement("div", { ref: t, className: `text-field-component ${g ? "disabled" : ""} ${f ? "error" : ""} ${m ? "focused" : ""} ${i ? "has-dropdown" : ""} ${h}` }, /* @__PURE__ */ e.createElement("div", { className: "text-field-container" }, /* @__PURE__ */ e.createElement("div", { className: "text-field-inner" }, d && /* @__PURE__ */ e.createElement("div", { className: "text-field-icon" }, V(d)), /* @__PURE__ */ e.createElement(
    "input",
    {
      type: r,
      value: a,
      onChange: H,
      onFocus: w,
      onBlur: b,
      onKeyDown: s,
      placeholder: o,
      disabled: g,
      className: "text-field-input"
    }
  ), p && /* @__PURE__ */ e.createElement("span", { className: "text-field-suffix" }, p), u && /* @__PURE__ */ e.createElement("div", { className: "text-field-icon" }, V(u))), /* @__PURE__ */ e.createElement("div", { className: "text-field-shadow-overlay" })), i && m && /* @__PURE__ */ e.createElement("div", { className: "text-field-dropdown", onMouseDown: (v) => v.preventDefault() }, i), f && typeof f == "string" && /* @__PURE__ */ e.createElement("div", { className: "text-field-error-message" }, f));
};
export {
  ne as Button,
  he as Control,
  Ee as Divider,
  re as ImageReplacer,
  Ve as Knob,
  He as Navbar,
  be as SectionTitle,
  P as SegmentedControl,
  Ne as Select,
  we as Slider,
  Ce as TextField
};
