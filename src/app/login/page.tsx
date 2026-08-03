"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CloudRain, Loader2 } from "lucide-react";
import { loginSchema, LoginFormValues } from "@/lib/validations";
import { useAuth } from "@/features/auth/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/toast";

const demoAccounts = [
  { role: "ประชาชน", email: "citizen@reporterrain.dev", password: "citizen123" },
  { role: "เจ้าหน้าที่", email: "officer@reporterrain.dev", password: "officer123" },
  { role: "ผู้ดูแลระบบ", email: "admin@reporterrain.dev", password: "admin123" },
];

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const { toast } = useToast();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (values: LoginFormValues) => {
    setServerError(null);
    try {
      await login(values.email, values.password);
      toast({ title: "เข้าสู่ระบบสำเร็จ", description: "ยินดีต้อนรับกลับ", variant: "success" });
      router.push("/dashboard");
    } catch (e) {
      setServerError(e instanceof Error ? e.message : "เกิดข้อผิดพลาด");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-sand px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary-500 text-white">
            <CloudRain className="h-6 w-6" />
          </div>
          <h1 className="font-display text-2xl font-semibold text-ink">เข้าสู่ระบบ Reporterrain</h1>
          <p className="mt-1 text-sm text-ink/60">แจ้งและติดตามสถานการณ์น้ำท่วมในพื้นที่ของคุณ</p>
        </div>

        <div className="rounded-xl border border-primary-100 bg-white p-6 shadow-sm">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <div>
              <Label htmlFor="email">อีเมล</Label>
              <Input id="email" type="email" placeholder="you@example.com" {...register("email")} />
              {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
            </div>
            <div>
              <Label htmlFor="password">รหัสผ่าน</Label>
              <Input id="password" type="password" placeholder="••••••••" {...register("password")} />
              {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>}
            </div>
            {serverError && (
              <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{serverError}</p>
            )}
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
              เข้าสู่ระบบ
            </Button>
          </form>

          <div className="mt-6 border-t border-primary-100 pt-4">
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-ink/40">บัญชีทดลองใช้งาน</p>
            <div className="flex flex-col gap-2">
              {demoAccounts.map((a) => (
                <button
                  key={a.email}
                  type="button"
                  onClick={() => {
                    setValue("email", a.email);
                    setValue("password", a.password);
                  }}
                  className="flex items-center justify-between rounded-md border border-primary-100 px-3 py-2 text-left text-xs hover:bg-primary-50"
                >
                  <span className="font-medium text-ink">{a.role}</span>
                  <span className="text-ink/50">{a.email}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-ink/40">
          <Link href="/" className="hover:text-primary-600">← กลับหน้าแรก</Link>
        </p>
      </div>
    </div>
  );
}
