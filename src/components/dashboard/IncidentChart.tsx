"use client";

import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

const data = [
  { day: "จ.", reports: 12 },
  { day: "อ.", reports: 18 },
  { day: "พ.", reports: 9 },
  { day: "พฤ.", reports: 24 },
  { day: "ศ.", reports: 31 },
  { day: "ส.", reports: 27 },
  { day: "อา.", reports: 15 },
];

export function IncidentChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>รายงานรายวัน (7 วันล่าสุด)</CardTitle>
        <CardDescription>จำนวนรายงานน้ำท่วมที่เข้ามาในระบบ</CardDescription>
      </CardHeader>
      <CardContent className="h-64 p-2 pr-5">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorReports" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0F7A5C" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#0F7A5C" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5efe9" />
            <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#5b6b64" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: "#5b6b64" }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{ borderRadius: 8, border: "1px solid #cdebe0", fontSize: 12 }}
              labelStyle={{ fontWeight: 600 }}
            />
            <Area type="monotone" dataKey="reports" stroke="#0F7A5C" strokeWidth={2} fill="url(#colorReports)" name="รายงาน" />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
