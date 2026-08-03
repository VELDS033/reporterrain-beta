import { z } from "zod";

// Step 1 — "ระบุตำแหน่งครบถ้วน?" : requires either a pinned point OR a filled street+subDistrict
export const locationSchema = z
  .object({
    point: z.object({ lat: z.number(), lng: z.number() }).nullable(),
    street: z.string().max(120).optional().default(""),
    subDistrict: z.string().max(80).optional().default(""),
    district: z.string().max(80).optional().default(""),
  })
  .superRefine((val, ctx) => {
    const hasPoint = !!val.point;
    const hasText = val.street.trim().length > 0 && val.subDistrict.trim().length > 0;
    if (!hasPoint && !hasText) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "กรุณาปักหมุด หรือระบุชื่อถนนและตำบล/แขวงให้ครบถ้วน",
        path: ["street"],
      });
    }
  });

export type LocationFormValues = z.infer<typeof locationSchema>;

// Step 2 — "เลือกระดับน้ำและกรอกจำนวนแล้ว?"
export const waterLevelSchema = z.object({
  waterLevelTier: z.enum(["A", "B", "C"], {
    required_error: "กรุณาเลือกระดับน้ำ",
  }),
  waterLevelCm: z
    .number({ invalid_type_error: "กรุณากรอกความสูงของน้ำเป็นตัวเลข" })
    .min(1, "กรุณากรอกความสูงของน้ำ")
    .max(500, "ความสูงของน้ำต้องไม่เกิน 500 ซม."),
});

export type WaterLevelFormValues = z.infer<typeof waterLevelSchema>;

// Step 3 — photos optional (max 3) + details not required
export const photosSchema = z.object({
  photos: z.array(z.any()).max(3, "อัปโหลดได้สูงสุด 3 รูป"),
  details: z.string().max(1000, "รายละเอียดต้องไม่เกิน 1000 ตัวอักษร").optional().default(""),
});

export type PhotosFormValues = z.infer<typeof photosSchema>;

// Login
export const loginSchema = z.object({
  email: z.string().email("อีเมลไม่ถูกต้อง"),
  password: z.string().min(6, "รหัสผ่านอย่างน้อย 6 ตัวอักษร"),
});
export type LoginFormValues = z.infer<typeof loginSchema>;

// Profile
export const profileSchema = z.object({
  name: z.string().min(2, "กรุณากรอกชื่อ"),
  phone: z
    .string()
    .regex(/^0\d{8,9}$/, "เบอร์โทรไม่ถูกต้อง")
    .optional()
    .or(z.literal("")),
  district: z.string().optional().or(z.literal("")),
});
export type ProfileFormValues = z.infer<typeof profileSchema>;
