"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { User, onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { getUserInfo } from "@/lib/auth";
import { syncProgressOnLogin, clearLocalUserData } from "@/lib/progressSync";
import { UserProfile } from "@/types/user";
import { getUserProfile, createUserProfile, isPremiumPlan, canAccessLesson as checkLessonAccess } from "@/utils/subscription";
import { isAdminEmail } from "@/utils/admin";

interface AuthContextType {
  user: User | null;
  userId: string | null;
  displayName: string | null;
  contactEmail: string | null;
  loading: boolean;
  progressLoaded: boolean;
  userProfile: UserProfile | null;
  isPremium: boolean;
  canAccessLesson: (lessonNumber: number) => boolean;
  refreshUserInfo: () => Promise<void>;
  refreshUserProfile: () => Promise<void>;
}

// 引っ越しの画面（/move）では、進み具合の読みこみも消去もしない。ブラウザーの記録をそのまま渡すため
const isMovePath = () => typeof window !== "undefined" && /^\/move(\/|$)/.test(window.location.pathname);

const AuthContext = createContext<AuthContextType>({
  user: null,
  userId: null,
  displayName: null,
  contactEmail: null,
  loading: true,
  progressLoaded: false,
  userProfile: null,
  isPremium: false,
  canAccessLesson: () => false,
  refreshUserInfo: async () => {},
  refreshUserProfile: async () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [displayName, setDisplayName] = useState<string | null>(null);
  const [contactEmail, setContactEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [progressLoaded, setProgressLoaded] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  const refreshUserInfo = async () => {
    if (user) {
      const info = await getUserInfo(user.uid);
      setUserId(info.userId);
      setDisplayName(info.displayName);
      setContactEmail(info.contactEmail);
      
      // UserProfileも更新
      const profile = await getUserProfile(user.uid);
      if (profile) {
        setUserProfile(profile);
      }
    }
  };

  const refreshUserProfile = async () => {
    if (user) {
      const profile = await getUserProfile(user.uid);
      if (profile) {
        setUserProfile(profile);
      }
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      // /move で横に置いた記録は、画面を出す前に戻す
      // （/move のときだけ読みこむ。ほかの画面を重くしない）
      if (user && isMovePath()) (await import("@/lib/move/aside")).restoreAside(user.uid);
      setUser(user);
      setProgressLoaded(false);

      if (isMovePath()) {
        setLoading(false);
        return;
      }
      
      if (user) {
        const info = await getUserInfo(user.uid);
        setUserId(info.userId);
        setDisplayName(info.displayName);
        setContactEmail(info.contactEmail);
        
        // Firestoreからプロファイルを取得
        let profile = await getUserProfile(user.uid);
        
        // プロファイルがないとき：アカウントは管理画面からだけ作る（2026-10-26 依頼主）。
        // 管理者だけは自分のプロファイルを作る。それ以外で users の文書がない（管理画面を通らずにできたログイン）ならログアウトさせる。
        // （getUserInfo は読めなかったときは例外になるので、ここで userId が空なら「文書がない」）
        if (!profile && isAdminEmail(user.email)) {
          profile = await createUserProfile(
            user.uid,
            user.email || info.contactEmail || "",
            info.displayName || ""
          );
        } else if (!profile && info.userId === null) {
          await signOut(auth);
          return;
        }
        
        setUserProfile(profile);
        await syncProgressOnLogin(user.uid);
        setProgressLoaded(true);
      } else {
        setUserId(null);
        setDisplayName(null);
        setContactEmail(null);
        setUserProfile(null);
        setProgressLoaded(true);
        // ログアウト時にユーザー固有のデータをクリア
        clearLocalUserData();
        if (typeof window !== "undefined") {
          localStorage.setItem("furigana-enabled", "false");
          // カスタムイベントを発火してFuriganaContextに通知
          window.dispatchEvent(new Event("furigana-changed"));
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // ヘルパー関数
  const isPremium = userProfile ? isPremiumPlan(userProfile.subscription.plan) : false;

  const canAccessLesson = (lessonNumber: number): boolean => {
    if (!userProfile) return lessonNumber <= 3; // 未ログインは無料範囲のみ
    return checkLessonAccess(userProfile.subscription.plan, lessonNumber);
  };

  return (
    <AuthContext.Provider 
      value={{ 
        user, 
        userId, 
        displayName, 
        contactEmail, 
        loading, 
        progressLoaded, 
        userProfile,
        isPremium,
        canAccessLesson,
        refreshUserInfo,
        refreshUserProfile 
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

