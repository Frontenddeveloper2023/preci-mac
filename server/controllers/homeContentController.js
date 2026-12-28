import { HomeContent } from "../models/HomeContent.js";
import { ApiError, asyncHandler } from "../middleware/errorHandler.js";

const ALLOWED_SECTIONS = [
  "hero",
  "about",
  "capabilities",
  "productsSection",
  "strategicFocus",
  "activitiesSection",
  "customers",
];

function assertValidSection(section) {
  if (!ALLOWED_SECTIONS.includes(section)) {
    throw new ApiError(
      400,
      `Invalid section "${section}". Allowed: ${ALLOWED_SECTIONS.join(", ")}`
    );
  }
}

async function getOrCreateHomeDoc() {
  let doc = await HomeContent.findOne({ key: "home" });
  if (!doc) {
    doc = await HomeContent.create({ key: "home" });
  }
  return doc;
}

/**
 * GET /api/home
 * Public — Fetch complete homepage content.
 */
export const getHomeContent = asyncHandler(async (_req, res) => {
  const doc = await getOrCreateHomeDoc();
  res.status(200).json({
    success: true,
    data: doc,
  });
});

/**
 * GET /api/home/:section
 * Public — Fetch a single homepage section.
 */
export const getHomeSection = asyncHandler(async (req, res) => {
  const { section } = req.params;
  assertValidSection(section);

  const doc = await getOrCreateHomeDoc();
  res.status(200).json({
    success: true,
    section,
    data: doc[section],
  });
});

/**
 * PUT /api/home/:section
 * Admin only — Replace/update a single homepage section.
 */
export const updateHomeSection = asyncHandler(async (req, res) => {
  const { section } = req.params;
  assertValidSection(section);

  const payload = req.body;
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    throw new ApiError(400, "Request body must be a valid JSON object.");
  }

  const updated = await HomeContent.findOneAndUpdate(
    { key: "home" },
    { $set: { [section]: payload } },
    { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
  );

  res.status(200).json({
    success: true,
    message: `${section} updated successfully.`,
    section,
    data: updated[section],
  });
});

/**
 * PUT /api/home
 * Admin only — Update one or more allowed homepage sections at once.
 */
export const updateHomeContent = asyncHandler(async (req, res) => {
  const body = req.body;
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new ApiError(400, "Request body must be a valid JSON object.");
  }

  const updates = {};
  for (const section of ALLOWED_SECTIONS) {
    if (body[section] !== undefined) {
      updates[section] = body[section];
    }
  }

  if (Object.keys(updates).length === 0) {
    throw new ApiError(
      400,
      `No valid sections provided. Allowed: ${ALLOWED_SECTIONS.join(", ")}`
    );
  }

  const updated = await HomeContent.findOneAndUpdate(
    { key: "home" },
    { $set: updates },
    { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
  );

  res.status(200).json({
    success: true,
    message: "Home content updated successfully.",
    data: updated,
  });
});

