import { RequestHandler } from "express";

type Mode = "create" | "replace" | "update";

// create  (POST)  : name required, completed optional
// replace (PUT)   : name + completed required
// update  (PATCH) : at least one of name / completed
export function validateTask(mode: Mode): RequestHandler {
  return (req, res, next) => {
    const { name, completed } = (req.body ?? {}) as {
      name?: unknown;
      completed?: unknown;
    };
    const errors: string[] = [];

    if (name === undefined) {
      if (mode !== "update") errors.push("name is required");
    } else if (typeof name !== "string" || name.trim().length === 0) {
      errors.push("name must be a non-empty string");
    } else if (name.length > 120) {
      errors.push("name must be 120 characters or fewer");
    }

    if (completed === undefined) {
      if (mode === "replace") errors.push("completed is required");
    } else if (typeof completed !== "boolean") {
      errors.push("completed must be a boolean");
    }

    if (mode === "update" && name === undefined && completed === undefined) {
      errors.push("provide at least one of: name, completed");
    }

    if (errors.length > 0) {
      return res.status(400).json({ message: "Validation failed", errors });
    }

    next();
  };
}
