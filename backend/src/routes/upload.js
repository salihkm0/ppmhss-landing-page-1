const express = require("express");
const multer = require("multer");
const sharp = require("sharp");
const ffmpeg = require("fluent-ffmpeg");
const ffmpegInstaller = require("@ffmpeg-installer/ffmpeg");
const {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
  ListObjectsV2Command,
  DeleteObjectCommand,
} = require("@aws-sdk/client-s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");
const fs = require("fs");
const path = require("path");
const os = require("os");
const crypto = require("crypto");
const { requireAuth, ALL_SECTIONS } = require("../middleware/auth");
const { logAudit } = require("./audit");
const {
  MediaAsset,
  NewsEvent,
  Award,
  GalleryItem,
  LeadershipMessage,
  Faculty,
  Facility,
  ResourceItem,
  AlumniProfile,
} = require("../models");

ffmpeg.setFfmpegPath(ffmpegInstaller.path);

const router = express.Router();

const s3Client = new S3Client({
  region: process.env.AWS_REGION || "ap-south-1",
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || "",
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || "",
  },
});

const upload = multer({
  dest: path.join(os.tmpdir(), "ppmhss-uploads"),
  limits: {
    fileSize: 100 * 1024 * 1024, // 100 MB max
  },
  fileFilter: (req, file, cb) => {
    if (
      file.mimetype.startsWith("image/") ||
      file.mimetype.startsWith("video/") ||
      file.mimetype === "application/pdf"
    ) {
      cb(null, true);
    } else {
      cb(new Error("Only image, video, and PDF files are allowed."));
    }
  },
});

function compressVideo(inputPath, outputPath) {
  return new Promise((resolve, reject) => {
    ffmpeg(inputPath)
      .outputOptions([
        "-c:v libx264",
        "-crf 26",
        "-preset fast",
        "-vf scale='min(1280,iw)':-2",
        "-movflags +faststart",
        "-c:a aac",
        "-b:a 128k",
      ])
      .format("mp4")
      .on("end", () => resolve(outputPath))
      .on("error", (err) => reject(err))
      .save(outputPath);
  });
}

function requireUploadPermission(req, res, next) {
  const admin = req.admin;
  if (!admin) return res.status(401).json({ error: "Unauthorized" });
  if (admin.role === "Super Admin" || (admin.permissions || []).includes("*")) {
    return next();
  }
  const folder = String(req.query.folder || req.body?.folder || "")
    .toLowerCase()
    .replace(/[^a-z0-9-_]/g, "");

  const rules = admin.rules || {};
  if (folder && ALL_SECTIONS.includes(folder)) {
    const r = rules[folder];
    if (r && (r.add || r.edit)) return next();
    return res.status(403).json({
      error: `Forbidden: Role "${admin.role}" cannot upload media to "${folder}".`,
    });
  }

  const hasAnyWrite = Object.values(rules).some((r) => r && (r.add || r.edit));
  if (hasAnyWrite) return next();
  return res.status(403).json({
    error: `Forbidden: Read-only role "${admin.role}" cannot upload files.`,
  });
}

router.post("/", requireAuth, requireUploadPermission, upload.single("file"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file provided." });
  }

  const bucket = process.env.AWS_S3_BUCKET;
  const basePath = (process.env.AWS_S3_BASE_PATH || "school-website-media").replace(
    /^\/+|\/+$/g,
    ""
  );
  const cloudfrontBase = (
    process.env.CLOUDFRONT_URL ||
    `https://${process.env.CLOUDFRONT_DOMAIN}`
  ).replace(/\/+$/, "");

  if (!bucket || !process.env.AWS_ACCESS_KEY_ID || !process.env.AWS_SECRET_ACCESS_KEY) {
    return res.status(500).json({ error: "AWS S3 credentials are not configured." });
  }

  const folder = String(req.body.folder || req.query.folder || "general")
    .toLowerCase()
    .replace(/[^a-z0-9-_]/g, "");

  const originalSize = req.file.size;
  const isVideo = req.file.mimetype.startsWith("video/");
  const isPdf = req.file.mimetype === "application/pdf";
  const tempInputPath = req.file.path;
  let tempOutputPath = null;

  try {
    let uploadBuffer;
    let contentType;
    let ext;

    if (isPdf) {
      uploadBuffer = await fs.promises.readFile(tempInputPath);
      contentType = "application/pdf";
      ext = "pdf";
    } else if (isVideo) {
      tempOutputPath = `${tempInputPath}-compressed.mp4`;
      await compressVideo(tempInputPath, tempOutputPath);
      uploadBuffer = await fs.promises.readFile(tempOutputPath);
      contentType = "video/mp4";
      ext = "mp4";
    } else {
      // Clarity-preserving WebP optimization via Sharp (no chroma subsampling blur)
      const isLargeImage = originalSize > 2 * 1024 * 1024;
      const maxWidth = isLargeImage ? 2560 : 2400;

      uploadBuffer = await sharp(tempInputPath)
        .rotate()
        .resize({
          width: maxWidth,
          withoutEnlargement: true,
          kernel: sharp.kernel.lanczos3,
        })
        .webp({
          quality: isLargeImage ? 93 : 92,
          alphaQuality: 100,
          smartSubsample: false,
          effort: 5,
        })
        .toBuffer();
      contentType = "image/webp";
      ext = "webp";
    }

    const visibility =
      String(req.body.visibility || req.query.visibility || "public").toLowerCase() ===
      "private"
        ? "private"
        : "public";

    const uniqueId = crypto.randomBytes(6).toString("hex");
    const s3Key =
      visibility === "private"
        ? `${basePath}/private/${folder}/${Date.now()}-${uniqueId}.${ext}`
        : `${basePath}/${folder}/${Date.now()}-${uniqueId}.${ext}`;

    await s3Client.send(
      new PutObjectCommand({
        Bucket: bucket,
        Key: s3Key,
        Body: uploadBuffer,
        ContentType: contentType,
        CacheControl:
          visibility === "private"
            ? "private, no-store"
            : "public, max-age=31536000, immutable",
      })
    );

    const compressedSize = uploadBuffer.length;
    const savedPct = Math.max(
      0,
      Math.round(((originalSize - compressedSize) / originalSize) * 100)
    );

    const fileUrl =
      visibility === "private"
        ? await getSignedUrl(
            s3Client,
            new GetObjectCommand({ Bucket: bucket, Key: s3Key }),
            { expiresIn: 900 }
          )
        : `${cloudfrontBase}/${s3Key}`;
    const mediaType = isPdf ? "pdf" : isVideo ? "video" : "image";

    await MediaAsset.findOneAndUpdate(
      { key: s3Key },
      {
        key: s3Key,
        url: fileUrl,
        fileName: req.file.originalname || s3Key.split("/").pop(),
        folder: folder || "general",
        type: mediaType,
        visibility,
        size: compressedSize,
      },
      { upsert: true, new: true }
    );

    await logAudit(req, {
      action: "UPLOAD",
      section: folder || "general",
      targetLabel: req.file.originalname || s3Key,
    });

    res.status(201).json({
      url: fileUrl,
      key: s3Key,
      type: mediaType,
      visibility,
      originalSize,
      compressedSize,
      compressionRatio: `${savedPct}%`,
    });
  } catch (err) {
    console.error("Upload/Compression error:", err);
    res.status(500).json({ error: err.message || "Media upload failed." });
  } finally {
    fs.promises.unlink(tempInputPath).catch(() => {});
    if (tempOutputPath) {
      fs.promises.unlink(tempOutputPath).catch(() => {});
    }
  }
});

function detectMediaType(key) {
  const lower = key.toLowerCase();
  if (lower.endsWith(".pdf")) return "pdf";
  if (lower.endsWith(".mp4") || lower.endsWith(".webm") || lower.endsWith(".mov")) {
    return "video";
  }
  return "image";
}

router.get("/library", requireAuth, async (req, res) => {
  const bucket = process.env.AWS_S3_BUCKET;
  const basePath = (process.env.AWS_S3_BASE_PATH || "school-website-media").replace(
    /^\/+|\/+$/g,
    ""
  );
  const cloudfrontBase = (
    process.env.CLOUDFRONT_URL ||
    `https://${process.env.CLOUDFRONT_DOMAIN}`
  ).replace(/\/+$/, "");

  try {
    const typeFilter = String(req.query.type || "all").toLowerCase();
    const q = String(req.query.q || "").toLowerCase().trim();
    const byUrl = new Map();

    // 1. Try S3 ListObjectsV2 if IAM allows s3:ListBucket
    if (bucket && process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY) {
      try {
        const resp = await s3Client.send(
          new ListObjectsV2Command({
            Bucket: bucket,
            Prefix: `${basePath}/`,
            MaxKeys: 250,
          })
        );
        for (const obj of resp.Contents || []) {
          if (!obj.Key || obj.Key.endsWith("/")) continue;
          const rel = obj.Key.slice(basePath.length + 1);
          const parts = rel.split("/");
          const folder = parts.length > 1 ? parts[0] : "general";
          const fileName = parts[parts.length - 1];
          const url = `${cloudfrontBase}/${obj.Key}`;
          byUrl.set(url, {
            key: obj.Key,
            url,
            fileName,
            folder,
            type: detectMediaType(obj.Key),
            size: obj.Size || 0,
            lastModified: obj.LastModified ? obj.LastModified.toISOString() : "",
          });
        }
      } catch {
        // IAM user may only have PutObject; fall back seamlessly to MongoDB MediaAsset + CMS URLs
      }
    }

    // 2. Merge MediaAsset records from MongoDB
    const assets = await MediaAsset.find().sort({ createdAt: -1 }).limit(250);
    for (const a of assets) {
      if (!byUrl.has(a.url)) {
        byUrl.set(a.url, {
          key: a.key,
          url: a.url,
          fileName: a.fileName,
          folder: a.folder,
          type: a.type,
          size: a.size || 0,
          lastModified: a.createdAt ? a.createdAt.toISOString() : "",
        });
      }
    }

    // 3. Also include any CloudFront/S3 URLs already saved in CMS collections
    const collections = await Promise.all([
      NewsEvent.find({}, "image title createdAt"),
      Award.find({}, "image title createdAt"),
      GalleryItem.find({}, "image title createdAt"),
      LeadershipMessage.find({}, "image name createdAt"),
      Faculty.find({}, "image name createdAt"),
      Facility.find({}, "image title createdAt"),
      ResourceItem.find({}, "fileUrl title createdAt"),
      AlumniProfile.find({}, "photo name createdAt"),
    ]);
    const folderNames = ["news", "awards", "gallery", "leadership", "faculty", "facilities", "resources", "alumni"];
    collections.forEach((docs, i) => {
      for (const doc of docs) {
        const u = doc.image || doc.photo || doc.fileUrl;
        if (!u || typeof u !== "string" || !u.startsWith("http")) continue;
        if (!byUrl.has(u)) {
          const cleanName = u.split("/").pop()?.split("?")[0] || doc.title || doc.name || "media";
          const extractedKey = u.includes(`${basePath}/`)
            ? u.slice(u.indexOf(`${basePath}/`))
            : u;
          byUrl.set(u, {
            key: extractedKey,
            url: u,
            fileName: cleanName,
            folder: folderNames[i],
            type: detectMediaType(u),
            size: 0,
            lastModified: doc.createdAt ? doc.createdAt.toISOString() : "",
          });
        }
      }
    });

    const items = Array.from(byUrl.values())
      .filter((item) => {
        if (typeFilter !== "all" && item.type !== typeFilter) return false;
        if (
          q &&
          !item.fileName.toLowerCase().includes(q) &&
          !item.folder.toLowerCase().includes(q)
        ) {
          return false;
        }
        return true;
      })
      .sort((a, b) => (b.lastModified || "").localeCompare(a.lastModified || ""));

    res.json({ items });
  } catch (err) {
    console.error("S3 library list error:", err);
    res.status(500).json({ error: err.message || "Failed to list S3 media." });
  }
});

router.delete("/library", requireAuth, requireUploadPermission, async (req, res) => {
  const bucket = process.env.AWS_S3_BUCKET;
  const basePath = (process.env.AWS_S3_BASE_PATH || "school-website-media").replace(
    /^\/+|\/+$/g,
    ""
  );
  const rawKey = String(req.query.key || req.body?.key || "").trim();

  if (!rawKey) {
    return res.status(400).json({ error: "Invalid S3 object key." });
  }

  // Extract clean S3 object key whether caller passed a key or full CloudFront/S3 URL
  let s3Key = decodeURIComponent(rawKey).replace(/^\/+/, "");
  if (s3Key.startsWith("http://") || s3Key.startsWith("https://")) {
    const idx = s3Key.indexOf(`${basePath}/`);
    if (idx !== -1) {
      s3Key = s3Key.slice(idx).split("?")[0];
    }
  }

  try {
    const isS3Object =
      Boolean(bucket) &&
      !s3Key.startsWith("http://") &&
      !s3Key.startsWith("https://") &&
      (s3Key.startsWith(`${basePath}/`) || !rawKey.startsWith("http"));

    if (isS3Object) {
      await s3Client.send(new DeleteObjectCommand({ Bucket: bucket, Key: s3Key }));
    }

    const escaped = s3Key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const matchRegex = new RegExp(escaped);

    await Promise.all([
      MediaAsset.deleteMany({ $or: [{ key: s3Key }, { key: rawKey }, { url: matchRegex }] }),
      GalleryItem.deleteMany({ image: matchRegex }),
      NewsEvent.updateMany({ image: matchRegex }, { $set: { image: "" } }),
      Award.updateMany({ image: matchRegex }, { $set: { image: "" } }),
      LeadershipMessage.updateMany({ image: matchRegex }, { $set: { image: "" } }),
      Faculty.updateMany({ image: matchRegex }, { $set: { image: "" } }),
      Facility.updateMany({ image: matchRegex }, { $set: { image: "" } }),
      ResourceItem.updateMany({ fileUrl: matchRegex }, { $set: { fileUrl: "" } }),
      AlumniProfile.updateMany({ photo: matchRegex }, { $set: { photo: "" } }),
    ]);

    await logAudit(req, {
      action: "DELETE",
      section: "media-library",
      targetLabel: s3Key.split("/").pop() || s3Key,
    });
    res.json({ ok: true, key: s3Key });
  } catch (err) {
    console.error("S3 delete error:", err);
    res.status(500).json({ error: err.message || "Failed to delete S3 object." });
  }
});

router.get("/signed-url", requireAuth, async (req, res) => {
  const bucket = process.env.AWS_S3_BUCKET;
  const basePath = (process.env.AWS_S3_BASE_PATH || "school-website-media").replace(
    /^\/+|\/+$/g,
    ""
  );
  const key = String(req.query.key || "");
  if (!bucket || !key || !key.startsWith(`${basePath}/`)) {
    return res.status(400).json({ error: "Invalid S3 object key." });
  }
  try {
    const signedUrl = await getSignedUrl(
      s3Client,
      new GetObjectCommand({ Bucket: bucket, Key: key }),
      { expiresIn: 900 }
    );
    res.json({ url: signedUrl, expiresIn: 900 });
  } catch (err) {
    res.status(500).json({ error: err.message || "Failed to generate signed URL." });
  }
});

module.exports = router;

