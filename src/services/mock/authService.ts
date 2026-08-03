import { IAuthService } from "@/services/api/interfaces";
import { User } from "@/types";
import { mockUsers } from "@/mock/users";

const SESSION_KEY = "reporterrain_session";
const delay = (ms = 500) => new Promise((res) => setTimeout(res, ms));

class MockAuthService implements IAuthService {
  async login(email: string, password: string): Promise<User> {
    await delay(600);
    const found = mockUsers.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!found) {
      throw new Error("อีเมลหรือรหัสผ่านไม่ถูกต้อง");
    }
    const { password: _pw, ...user } = found;
    if (typeof window !== "undefined") {
      window.localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    }
    return user;
  }

  async logout(): Promise<void> {
    await delay(200);
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(SESSION_KEY);
    }
  }

  async getSession(): Promise<User | null> {
    if (typeof window === "undefined") return null;
    const raw = window.localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  }

  async updateProfile(userId: string, patch: Partial<User>): Promise<User> {
    await delay(400);
    const current = await this.getSession();
    if (!current || current.id !== userId) throw new Error("ไม่พบผู้ใช้งาน");
    const updated = { ...current, ...patch };
    if (typeof window !== "undefined") {
      window.localStorage.setItem(SESSION_KEY, JSON.stringify(updated));
    }
    return updated;
  }
}

export const authService = new MockAuthService();
