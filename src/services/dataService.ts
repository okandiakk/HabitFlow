// dataService.ts
import type { Habit, UserProfile, StoredData, HabitCompletion } from "@/types";

class DataService {
  private readonly DATA_VERSION = "1.0.0";

  // 🔑 ключ ТІЛЬКИ з uid
  private getStorageKey(userId: string) {
    return `habitflow_data_${userId}`;
  }

  // ========================
  // CORE
  // ========================

  async getData(userId: string): Promise<StoredData> {
    try {
      const key = this.getStorageKey(userId);
      const stored = localStorage.getItem(key);

      if (stored) {
        const data: StoredData = JSON.parse(stored);
        if (this.validateData(data)) return data;
      }

      return this.getDefaultData();
    } catch {
      return this.getDefaultData();
    }
  }

  async saveData(userId: string, data: StoredData): Promise<void> {
    const key = this.getStorageKey(userId);

    localStorage.setItem(
      key,
      JSON.stringify({
        ...data,
        lastSync: new Date().toISOString(),
        version: this.DATA_VERSION,
      })
    );
  }

  async clearData(userId: string): Promise<void> {
    localStorage.removeItem(this.getStorageKey(userId));
  }

  // ========================
  // HABITS
  // ========================

async getAllCompletions(userId: string) {
  const data = await this.getData(userId);
  return data.habitCompletions || [];
}


  async getHabits(userId: string): Promise<Habit[]> {
    const data = await this.getData(userId);
    return data.habits;
  }

  async saveHabits(userId: string, habits: Habit[]): Promise<void> {
    const data = await this.getData(userId);
    data.habits = habits;
    await this.saveData(userId, data);
  }

  async addHabit(userId: string, habit: Habit): Promise<void> {
    const data = await this.getData(userId);

    habit.startDate ??= this.formatDate(new Date());
    habit.completed = false;
    habit.streak = 0;
    habit.current = 0;

    data.habits.push(habit);
    await this.saveData(userId, data);
  }

  async updateHabit(
    userId: string,
    habitId: string,
    updates: Partial<Habit>
  ): Promise<void> {
    const data = await this.getData(userId);
    const index = data.habits.findIndex(h => h.id === habitId);

    if (index === -1) return;

    data.habits[index] = { ...data.habits[index], ...updates };
    await this.saveData(userId, data);
  }

  async deleteHabit(userId: string, habitId: string): Promise<void> {
    const data = await this.getData(userId);

    data.habits = data.habits.filter(h => h.id !== habitId);
    data.habitCompletions = data.habitCompletions?.filter(
      c => c.habitId !== habitId
    );

    await this.saveData(userId, data);
  }

  // ========================
  // COMPLETIONS
  // ========================

  async toggleHabitCompletion(
    userId: string,
    habitId: string,
    date: string
  ): Promise<void> {
    const data = await this.getData(userId);
    data.habitCompletions ??= [];

    const record = data.habitCompletions.find(
      c => c.habitId === habitId && c.date === date
    );

    if (record) {
      record.completed = !record.completed;
    } else {
      data.habitCompletions.push({
        habitId,
        date,
        completed: true,
        completedAt: new Date().toISOString(),
      });
    }

    await this.saveData(userId, data);
  }

  // ========================
  // PROFILE
  // ========================

  async getUserProfile(userId: string): Promise<UserProfile | null> {
    const data = await this.getData(userId);
    return data.userProfile;
  }

  async saveUserProfile(
    userId: string,
    profile: UserProfile
  ): Promise<void> {
    const data = await this.getData(userId);
    data.userProfile = profile;
    await this.saveData(userId, data);
  }

  async updateUserProfile(
    userId: string,
    updates: Partial<UserProfile>
  ): Promise<UserProfile> {
    const data = await this.getData(userId);

    if (!data.userProfile) throw new Error("Profile not found");

    data.userProfile = { ...data.userProfile, ...updates };
    await this.saveData(userId, data);

    return data.userProfile;
  }

  async createUserProfileFromFirebase(
    userId: string,
    firebaseUser: {
      displayName?: string | null;
      email?: string | null;
      photoURL?: string | null;
    }
  ): Promise<UserProfile> {
    const profile: UserProfile = {
      id: userId,
      name: firebaseUser.displayName ?? "User",
      email: firebaseUser.email ?? "",
      avatar: firebaseUser.photoURL ?? "",
      bio: "Формування послідовних звичок, день за днем.",
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString(),
    };

    await this.saveUserProfile(userId, profile);
    return profile;
  }

  // ========================
  // HELPERS
  // ========================

  private getDefaultData(): StoredData {
    return {
      habits: [],
      userProfile: null,
      habitCompletions: [],
      lastSync: new Date().toISOString(),
      version: this.DATA_VERSION,
    };
  }

  private formatDate(date: Date): string {
    return date.toISOString().split("T")[0];
  }

  private validateData(data: unknown): data is StoredData {
    return (
      typeof data === "object" &&
      data !== null &&
      "habits" in data &&
      Array.isArray((data as StoredData).habits)
    );
  }
}

export const dataService = new DataService();
