"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Award, Loader2, ShieldCheck } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/features/auth/AuthContext";
import { profileSchema, ProfileFormValues } from "@/lib/validations";
import { useToast } from "@/components/ui/toast";

const roleLabel = { citizen: "ประชาชน", officer: "เจ้าหน้าที่", admin: "ผู้ดูแลระบบ" };

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: user?.name, phone: user?.phone ?? "", district: user?.district ?? "" },
  });

  const onSubmit = async (values: ProfileFormValues) => {
    await updateProfile(values);
    toast({ title: "บันทึกโปรไฟล์สำเร็จ", variant: "success" });
  };

  if (!user) return null;

  return (
    <ProtectedRoute>
      <AppShell>
        <div className="mx-auto max-w-2xl space-y-6 px-4 py-8 sm:px-6">
          <h1 className="font-display text-2xl font-semibold text-ink">โปรไฟล์และการตั้งค่า</h1>

          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-100 font-display text-xl font-semibold text-primary-700">
                {user.name.charAt(0)}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-ink">{user.name}</p>
                <p className="text-sm text-ink/50">{user.email}</p>
                <div className="mt-2 flex items-center gap-2">
                  <Badge variant="default">
                    <ShieldCheck className="mr-1 h-3 w-3" /> {roleLabel[user.role]}
                  </Badge>
                  <Badge variant="warning">
                    <Award className="mr-1 h-3 w-3" /> {user.points} คะแนน
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>แก้ไขข้อมูลส่วนตัว</CardTitle>
            </CardHeader>
            <CardContent className="p-6 pt-0">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                <div>
                  <Label htmlFor="name">ชื่อ-นามสกุล</Label>
                  <Input id="name" {...register("name")} />
                  {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>}
                </div>
                <div>
                  <Label htmlFor="phone">เบอร์โทรศัพท์</Label>
                  <Input id="phone" placeholder="08XXXXXXXX" {...register("phone")} />
                  {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>}
                </div>
                <div>
                  <Label htmlFor="district">อำเภอ</Label>
                  <Input id="district" {...register("district")} />
                </div>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  บันทึกการเปลี่ยนแปลง
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </AppShell>
    </ProtectedRoute>
  );
}
