import { jsxs as n, Fragment as s, jsx as e } from "react/jsx-runtime";
import { useState as d } from "react";
import './index.css';const l = () => /* @__PURE__ */ n(s, { children: [
  /* @__PURE__ */ e("div", { className: "decoration decoration_0" }),
  /* @__PURE__ */ e("div", { className: "decoration decoration_1" }),
  /* @__PURE__ */ e("div", { className: "decoration decoration_2" }),
  /* @__PURE__ */ e("div", { className: "decoration decoration_3" })
] }), m = ({
  className: t,
  ...c
}) => /* @__PURE__ */ e("button", { className: "button", ...c }), r = ({ title: t, children: c }) => /* @__PURE__ */ n("div", { className: "card", children: [
  /* @__PURE__ */ e("div", { className: "card_title", children: /* @__PURE__ */ e("h2", { children: t }) }),
  c
] }), h = ({
  setIsAccepted: t
}) => /* @__PURE__ */ e(r, { title: "Are you whitelisted?", children: /* @__PURE__ */ e("div", { className: "card_content_connect", children: /* @__PURE__ */ e(m, { onClick: () => {
  t(!0);
}, children: "Yes, Connect Wallet" }) }) }), u = () => /* @__PURE__ */ e(r, { title: "Sign Up for Beta" });
function p({ title: t, children: c, media: a }) {
  const [i, o] = d(!1);
  return i ? c : /* @__PURE__ */ n("div", { className: "wrapper", children: [
    /* @__PURE__ */ n("div", { className: "content", children: [
      /* @__PURE__ */ n("div", { className: "form", children: [
        /* @__PURE__ */ e("h1", { children: t }),
        /* @__PURE__ */ e(h, { setIsAccepted: o }),
        /* @__PURE__ */ e(u, {})
      ] }),
      /* @__PURE__ */ e(l, {})
    ] }),
    /* @__PURE__ */ e("div", { children: a })
  ] });
}
export {
  p as default
};
