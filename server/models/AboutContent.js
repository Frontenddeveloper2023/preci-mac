import mongoose from "mongoose";

const StatCardSchema = new mongoose.Schema(
  {
    label: { type: String, default: "", trim: true },
    value: { type: String, default: "", trim: true },
    suffix: { type: String, default: "", trim: true },
    subtitle: { type: String, default: "", trim: true },
  },
  { _id: false }
);

const AboutContentSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: "about",
      unique: true,
      immutable: true,
    },
    overview: {
      isVisible: { type: Boolean, default: true },
      infoTag: { type: String, default: "", trim: true },
      heading: { type: String, default: "", trim: true },
      image: { type: String, default: "", trim: true },
      content: { type: String, default: "" }, // Tiptap HTML
      stat1: {
        type: StatCardSchema,
        default: () => ({
          label: "MANUFACTURING FLOOR SPACE",
          value: "17,000",
          suffix: "sq.ft.",
          subtitle: "Modern Facility",
        }),
      },
      stat2: {
        type: StatCardSchema,
        default: () => ({
          label: "EXPERIENCE",
          value: "25",
          suffix: "+",
          subtitle: "Years of Excellence",
        }),
      },
      stat3: {
        type: StatCardSchema,
        default: () => ({
          label: "MAJOR OEM CUSTOMERS SERVED",
          value: "7",
          suffix: "+",
          subtitle: "Trusted OEM Partners",
        }),
      },
    },
    principles: {
      isVisible: { type: Boolean, default: true },
      infoTag: { type: String, default: "", trim: true },
      heading: { type: String, default: "", trim: true },
      visionTitle: { type: String, default: "Our Vision", trim: true },
      visionDescription: { type: String, default: "", trim: true },
      missionTitle: { type: String, default: "Our Mission", trim: true },
      missionDescription: { type: String, default: "", trim: true },
      valuesTitle: { type: String, default: "Our Core Values", trim: true },
      valuesPoints: { type: [String], default: [] },
    },
    quality: {
      isVisible: { type: Boolean, default: true },
      infoTag: { type: String, default: "", trim: true },
      heading: { type: String, default: "", trim: true },
      description: { type: String, default: "", trim: true },
      points: { type: [String], default: [] },
      isoTag: { type: String, default: "", trim: true },
      isoTitle: { type: String, default: "", trim: true },
      isoBadge: { type: String, default: "", trim: true },
      mainImage: { type: String, default: "", trim: true },
      topImage: { type: String, default: "", trim: true },
      bottomImage: { type: String, default: "", trim: true },
    },
    facilities: {
      isVisible: { type: Boolean, default: true },
      infoTag: { type: String, default: "FACILITIES", trim: true },
      heading: { type: String, default: "Infrastructure Currently Installed", trim: true },
      description: {
        type: String,
        default:
          "Our state-of-the-art manufacturing setup is equipped with advanced machinery and spacious facilities to deliver precision and excellence.",
        trim: true,
      },
      image: { type: String, default: "", trim: true },
      unit1Title: { type: String, default: "Unit – I", trim: true },
      unit1Area: { type: String, default: "17,000", trim: true },
      unit1Label: { type: String, default: "SQ. FT. FLOOR SPACE", trim: true },
      unit2Title: { type: String, default: "Unit – II", trim: true },
      unit2Area: { type: String, default: "8,000", trim: true },
      unit2Label: { type: String, default: "SQ. FT. FLOOR SPACE", trim: true },
      totalTitle: { type: String, default: "TOTAL AREA IN OPERATION", trim: true },
      totalArea: { type: String, default: "25,000", trim: true },
      totalDescription: {
        type: String,
        default:
          "Sq. Feet across two manufacturing units, with additional capacity reserved for planned expansion.",
        trim: true,
      },
      capabilitiesHeading: {
        type: String,
        default: "Manufacturing Capabilities",
        trim: true,
      },
      machines: {
        type: [
          new mongoose.Schema(
            {
              count: { type: String, default: "", trim: true },
              title: { type: String, default: "", trim: true },
            },
            { _id: false }
          ),
        ],
        default: () => [
          { count: "20", title: "CNC Turning Centres" },
          { count: "8", title: "Vertical Machining Centres" },
          { count: "12", title: "Milling Machines" },
          {
            count: "13",
            title: "6- Surface Grinders, 4-Centerless grinding, 3- Cylindrical grinding",
          },
          { count: "12", title: "Drilling / Multi-head Units" },
          { count: "2", title: "Lapping Machines" },
        ],
      },
      tagline: {
        type: String,
        default:
          "At Preci-Mac, we maintain sufficient space for present activities and for any proposed expansion.",
        trim: true,
      },
    },
  },
  { timestamps: true }
);

if (
  mongoose.models.AboutContent &&
  (!mongoose.models.AboutContent.schema.path("overview.stat3") ||
    !mongoose.models.AboutContent.schema.path("facilities"))
) {
  delete mongoose.models.AboutContent;
}

export const AboutContent =
  mongoose.models.AboutContent ||
  mongoose.model("AboutContent", AboutContentSchema);

