import { RequestHandler } from "express";

type Mode = "create" | "replace" | "update";

// create  (POST)  : name required, completed optional
// replace (PUT)   : name + completed required
// update  (PATCH) : at least one of name / completed
/** Return create/update middleware that checks submitted task fields and sends validation errors before the route reaches DynamoDB. */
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

/** Return middleware that validates required and optional product fields according to create or update mode. */
export function validateProduct(mode: "create" | "update"): RequestHandler {
  return (req, res, next) => {
    const { name, description, price, category, location, condition, status, imageKeys } = req.body ?? {};
    const errors: string[] = [];
    if (mode === "create" || name !== undefined) {
      if (typeof name !== "string" || !name.trim() || name.trim().length > 120) {
        errors.push("name must contain 1 to 120 characters");
      }
    }
    if (mode === "create" || description !== undefined) {
      if (typeof description !== "string" || description.length > 2000) {
        errors.push("description must be a string of up to 2000 characters");
      }
    }
    if (mode === "create" || price !== undefined) {
      if (typeof price !== "number" || !Number.isSafeInteger(price) || price < 0) {
        errors.push("price must be a non-negative integer in minor currency units");
      }
    }
    if (category !== undefined && !["mobile-phones", "cars", "electronics", "appliances", "bikes", "other"].includes(category)) errors.push("Invalid category");
    if (location !== undefined && (typeof location !== "string" || !location.trim() || location.length > 100)) errors.push("Invalid location");
    if (condition !== undefined && !["new", "like-new", "good", "fair"].includes(condition)) errors.push("Invalid condition");
    if (status !== undefined && !["draft", "available", "expired"].includes(status)) errors.push("Invalid listing status");
    if (status === "available" && (!category || !location || !condition)) errors.push("Published listings require category, location and condition");
    if (imageKeys !== undefined && (!Array.isArray(imageKeys) || imageKeys.length > 8 || new Set(imageKeys).size !== imageKeys.length || imageKeys.some((key: unknown) => typeof key !== "string" || !/^uploads\/[a-zA-Z0-9_-]+\/[a-f0-9-]{36}\.(jpg|png|webp|gif)$/.test(key)))) errors.push("Invalid image keys");
    if (mode === "update" && [name, description, price, category, location, condition, status, imageKeys].every(value => value === undefined)) {
      errors.push("provide at least one of: name, description, price");
    }
    if (errors.length) return res.status(400).json({ message: "Validation failed", errors });
    next();
  };
}

/** Return middleware that checks blog fields for the requested create/update operation before persistence. */
export function validateBlog(mode: "create" | "update"): RequestHandler {
  return (req, res, next) => {
    const { title, content, category, summary } = req.body ?? {};
    const errors: string[] = [];
    if (mode === "create" || title !== undefined) {
      if (typeof title !== "string" || !title.trim() || title.length > 200) errors.push("title must contain 1 to 200 characters");
    }
    if (mode === "create" || content !== undefined) {
      if (typeof content !== "string" || !content.trim() || content.length > 50000) errors.push("content must contain 1 to 50000 characters");
    }
    if (category !== undefined && (typeof category !== "string" || category.length > 100)) errors.push("category must be a string of up to 100 characters");
    if (summary !== undefined && (typeof summary !== "string" || summary.length > 1000)) errors.push("summary must be a string of up to 1000 characters");
    if (mode === "update" && [title, content, category, summary].every((field) => field === undefined)) errors.push("provide at least one blog field");
    if (errors.length) return res.status(400).json({ message: "Validation failed", errors });
    next();
  };
}
