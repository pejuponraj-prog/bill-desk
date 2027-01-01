// Licensed under the Apache License, Version 2.0. See LICENSE.
// The page: the bills, what the checker on the other site says, and pay or hold.
import {CHECKER} from "../config.js";
import {BILLS} from "./bills.js";

const LABEL = {new: "Not decided", ready: "Ready to pay", hold: "On hold"};

function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

/** The amount the builder asks for: the last number on the last line. */
export function asked(bill) {
  return bill.calculation.trim().split("->").at(-1).trim();
}

export class Desk {
  static state = new Map(BILLS.map((b) => [b.id, {status: "new", note: "", result: null}]));
  static checker = null;

  /** One file from the other site. It runs here, and the bills are not sent anywhere. */
  static async load() {
    Desk.checker ??= await import(new URL("js/trace.js", CHECKER).href);
    return Desk.checker;
  }

  static getBills() {
    return {
      bills: BILLS.map((b) => ({...b, asks_for: asked(b), status: Desk.state.get(b.id).status, note: Desk.state.get(b.id).note})),
      made_up: "These builders and bills are made up.",
    };
  }

  static mark(id, status, note = "") {
    const wanted = String(id).trim().toUpperCase();
    if (!Desk.state.has(wanted)) {
      return {ok: false, reason: `There is no bill ${id}. The bills are ${BILLS.map((b) => b.id).join(", ")}.`};
    }
    if (!Object.hasOwn(LABEL, status)) {
      return {ok: false, reason: 'The status is "ready", "hold" or "new".'};
    }
    Object.assign(Desk.state.get(wanted), {status, note: String(note).slice(0, 300)});
    Desk.render();
    return {ok: true, id: wanted, status};
  }

  static async check(bill) {
    const entry = Desk.state.get(bill.id);
    try {
      entry.result = (await Desk.load()).check(bill.calculation);
    } catch (error) {
      console.error(error);
      entry.result = {failed: true};
    }
    Desk.render();
  }

  static card(bill) {
    const {status, note, result} = Desk.state.get(bill.id);
    const say = el("p", {className: "say"});
    if (result?.failed) {
      say.textContent = "Does It Add Up did not answer. Nothing was checked.";
    } else if (result) {
      const pay = result.fixes.find((f) => f.name === "To pay");
      say.className = `say ${result.ok ? "ok" : "bad"}`;
      say.textContent = result.ok ? result.verdict
        : `${result.verdict} ${pay ? `It asks for ${pay.from}. It should be ${pay.to}.` : ""}`;
    }
    const check = el("button", {type: "button", textContent: "Check the sums"});
    check.addEventListener("click", () => Desk.check(bill));
    const act = (label, to) => {
      const b = el("button", {type: "button", textContent: label, className: "quiet"});
      b.addEventListener("click", () => Desk.mark(bill.id, to));
      return b;
    };
    return el("article", {id: bill.id},
      el("header", {}, el("h3", {textContent: bill.builder}), el("span", {className: `tag ${status}`, textContent: LABEL[status]})),
      el("p", {className: "job", textContent: `${bill.id}. ${bill.job}`}),
      el("p", {className: "asks"}, "Asks for ", el("b", {textContent: asked(bill)})),
      el("details", {}, el("summary", {textContent: "The bill, line by line"}), el("pre", {textContent: bill.calculation})),
      el("div", {className: "row"}, check, act("Ready to pay", "ready"), act("Hold", "hold")),
      say,
      ...(note ? [el("p", {className: "note", textContent: `Note: ${note}`})] : []));
  }

  static render() {
    const open = new Set([...document.querySelectorAll("#bills details[open]")].map((d) => d.closest("article").id));
    document.querySelector("#bills").replaceChildren(...BILLS.map(Desk.card));
    for (const id of open) {
      document.getElementById(id).querySelector("details").open = true;
    }
  }
}

if (typeof document !== "undefined") {
  Desk.render();
}
