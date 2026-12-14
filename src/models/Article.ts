import mongoose, { Schema, type Model, type InferSchemaType } from "mongoose";

const AuthorSchema = new Schema(
  {
    name: { type: String, required: true },
    nameBn: { type: String, required: true },
    role: { type: String, required: true },
    roleBn: { type: String, required: true },
    avatar: { type: String, required: true },
    bio: { type: String },
    bioBn: { type: String },
  },
  { _id: false }
);

const ArticleSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    titleBn: { type: String, required: true },
    subtitle: { type: String, required: true },
    subtitleBn: { type: String, required: true },
    excerpt: { type: String, required: true },
    excerptBn: { type: String, required: true },
    content: { type: [String], required: true },
    contentBn: { type: [String], required: true },
    pullQuote: { type: String },
    pullQuoteBn: { type: String },
    keyTakeaways: { type: [String], default: [] },
    keyTakeawaysBn: { type: [String], default: [] },
    category: {
      type: String,
      required: true,
      enum: [
        "national",
        "politics",
        "business",
        "world",
        "tech",
        "sports",
        "opinion",
        "culture",
        "video",
      ],
      index: true,
    },
    homepagePlacement: {
      type: String,
      enum: ["lead", "latest", "most-read", "spotlight", "category", "video"],
    },
    tags: { type: [String], default: [], index: true },
    author: { type: AuthorSchema, required: true },
    imageUrl: { type: String, required: true },
    imageCaption: { type: String, required: true },
    imageCaptionBn: { type: String, required: true },
    imageCredit: { type: String, required: true },
    publishedAt: { type: Date, default: Date.now, index: true },
    updatedAt: { type: Date, default: Date.now },
    readTimeMinutes: { type: Number, default: 4 },
    isBreaking: { type: Boolean, default: false, index: true },
    isFeatured: { type: Boolean, default: false, index: true },
    isSpotlight: { type: Boolean, default: false, index: true },
    isLive: { type: Boolean, default: false },
    views: { type: Number, default: 1000 },
    relatedSlugs: { type: [String], default: [] },
    videoDuration: { type: String },
    videoEmbedUrl: { type: String },
    status: {
      type: String,
      enum: ["published", "draft"],
      default: "published",
      index: true,
    },
  },
  {
    timestamps: false,
    collection: "articles",
  }
);

ArticleSchema.index({ title: "text", subtitle: "text", excerpt: "text", tags: "text" });

export type ArticleDocument = InferSchemaType<typeof ArticleSchema> & {
  _id: mongoose.Types.ObjectId;
};

export const ArticleModel: Model<ArticleDocument> =
  (mongoose.models.Article as Model<ArticleDocument>) ||
  mongoose.model<ArticleDocument>("Article", ArticleSchema);
