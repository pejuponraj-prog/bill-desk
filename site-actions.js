// Licensed under the Apache License, Version 2.0. See LICENSE.
// What the assistant on this page can do.
import {Desk} from "./js/app.js";

export function registerActions(actions) {
  actions.register({
    name: "get_bills",
    description: "Read the builders' bills on the page: id, builder, job, the calculation lines as sent, the amount asked for, and the status. Call it before you answer about any bill.",
    effect: "read",
    inputSchema: {type: "object", properties: {}, additionalProperties: false},
    execute: () => Desk.getBills(),
  });
  actions.register({
    name: "mark_bill",
    description: "Mark a bill as ready to pay, on hold, or undecided, with a short note. It pays nothing. Call it only when the visitor asks.",
    effect: "write",
    inputSchema: {
      type: "object",
      properties: {
        id: {type: "string", description: "The bill's id, such as WX-02."},
        status: {type: "string", enum: ["ready", "hold", "new"]},
        note: {type: "string", maxLength: 300, description: "Why, in one sentence."},
      },
      required: ["id", "status"],
      additionalProperties: false,
    },
    execute: ({id, status, note}) => Desk.mark(id, status, note),
  });
}
