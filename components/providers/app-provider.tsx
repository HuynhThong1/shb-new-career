"use client";

import { useVersionRouter } from "@/components/version/vlink";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { getJob, JOBS } from "@/lib/data";

/* ---------------- Camie chat model ---------------- */

export type AskKind = "jobs" | "process" | "salary" | "cv" | "job" | "apply" | "alert";

export type ChatMessage =
  | { id: number; role: "user"; text: string }
  | { id: number; role: "file"; file: string; size: string; state: "up" | "done" }
  | {
      id: number;
      role: "bot";
      text: string;
      jobs?: string[];
      match?: Record<string, number>;
      replies?: string[];
      upload?: boolean;
      pool?: boolean;
    };

type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;
export type NewMessage = DistributiveOmit<ChatMessage, "id">;
type BotMessage = Extract<NewMessage, { role: "bot" }>;

type CamieState = { open: boolean; closing: boolean; view: "home" | "chat"; msgs: ChatMessage[]; typing: boolean };

type AppContextValue = {
  toast: (text: string) => void;
  camie: CamieState;
  openCamie: (view?: "home" | "chat") => void;
  closeCamie: () => void;
  setCamieView: (view: "home" | "chat") => void;
  /** Clears the conversation and goes back to Camie's home screen. */
  newCamieChat: () => void;
  ask: (text: string, kind?: AskKind) => void;
  uploadCvChat: () => void;
  /** Job the visitor is looking at, so "ask about this job" has context. */
  setCurrentJob: (id: string | null) => void;
  /** Set by Camie's "apply" shortcut; the job page opens the apply dialog with the CV attached. */
  pendingApply: boolean;
  consumePendingApply: () => void;
  teaserGone: boolean;
  dismissTeaser: () => void;
  /** Hides the launcher while a full-screen dialog is open. */
  setOverlayOpen: (open: boolean) => void;
  overlayOpen: boolean;
  /** Adds a bot message to the chat (used by the talent-pool card). */
  pushBot: (m: NewMessage) => void;
};

const AppContext = createContext<AppContextValue | null>(null);

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
}

/** Maps a quick-reply label to the kind of answer it triggers. */
export function replyKind(label: string): AskKind {
  if (/Ứng tuyển/.test(label)) return "apply";
  if (/thông báo/.test(label)) return "alert";
  if (/Lương/.test(label)) return "salary";
  if (/Quy trình/.test(label)) return "process";
  if (/CV/.test(label)) return "cv";
  return "jobs";
}

function botReply(text: string, kind: AskKind | undefined, jobId: string | null): BotMessage {
  const job = (jobId && getJob(jobId)) || JOBS[0];
  if (kind === "jobs" || (/tìm|việc|it|cntt|hà nội/i.test(text) && !kind)) {
    return { role: "bot", text: "Mình tìm được 3 vị trí phù hợp tại Hà Nội:", jobs: ["dev", "qa", "data"], replies: ["Lương & đãi ngộ?", "Quy trình phỏng vấn"] };
  }
  if (kind === "process" || /quy trình|vòng|phỏng vấn/i.test(text)) {
    return {
      role: "bot",
      text: "Quy trình tuyển dụng tại SHB gồm 4 bước:\n1. Nộp hồ sơ trực tuyến\n2. Sàng lọc & kiểm tra\n3. Phỏng vấn\n4. Nhận việc",
      replies: ["Tìm việc phù hợp", "Gửi CV để Camie gợi ý"],
    };
  }
  if (kind === "salary" || /lương|đãi ngộ/i.test(text)) {
    return {
      role: "bot",
      text: "SHB có thu nhập cạnh tranh, thưởng theo hiệu quả, bảo hiểm sức khoẻ và lộ trình thăng tiến rõ ràng. Mức lương cụ thể sẽ được trao đổi ở vòng phỏng vấn.",
      replies: ["Quy trình phỏng vấn", "Tìm việc phù hợp"],
    };
  }
  if (kind === "cv") {
    return { role: "bot", text: "Bạn tải CV lên ngay tại đây nhé – mình sẽ đọc và gợi ý vị trí phù hợp, đồng thời báo việc mới qua email. Không cần tạo tài khoản.", upload: true };
  }
  if (kind === "job") {
    return {
      role: "bot",
      text: `Vị trí ${job.title} tại ${job.loc}, hạn nộp ${job.deadline}. Bạn muốn biết thêm về yêu cầu, quyền lợi hay quy trình?`,
      replies: ["Lương & đãi ngộ?", "Quy trình phỏng vấn"],
    };
  }
  return { role: "bot", text: "Cảm ơn bạn! Mình đã ghi nhận câu hỏi. Bạn có thể chọn một chủ đề bên dưới hoặc liên hệ bộ phận tuyển dụng.", replies: ["Tìm việc phù hợp", "Quy trình phỏng vấn"] };
}

/* ---------------- Provider ---------------- */

export function AppProvider({ children }: { children: ReactNode }) {
  const router = useVersionRouter();
  const [toastState, setToastState] = useState<{ n: number; text: string } | null>(null);
  const [camie, setCamie] = useState<CamieState>({ open: false, closing: false, view: "home", msgs: [], typing: false });
  const [pendingApply, setPendingApply] = useState(false);
  const [teaserGone, setTeaserGone] = useState(false);
  const [overlayOpen, setOverlayOpen] = useState(false);
  const jobRef = useRef<string | null>(null);
  const idRef = useRef(1);
  const busyRef = useRef(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const later = useCallback((fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms));
  }, []);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const nextId = () => idRef.current++;
  const push = useCallback((m: NewMessage | NewMessage[], typing = false) => {
    const list = (Array.isArray(m) ? m : [m]).map((x) => ({ ...x, id: nextId() }) as ChatMessage);
    setCamie((c) => ({ ...c, msgs: c.msgs.concat(list), typing }));
  }, []);

  const toast = useCallback(
    (text: string) => {
      setToastState((t) => {
        const n = (t?.n ?? 0) + 1;
        // Plain timeout: newCamieChat clears the chat timers, not this one.
        setTimeout(() => setToastState((cur) => (cur?.n === n ? null : cur)), 2200);
        return { n, text };
      });
    },
    [],
  );

  const openCamie = useCallback((view?: "home" | "chat") => {
    setTeaserGone(true);
    setCamie((c) => ({ ...c, open: true, closing: false, view: view ?? c.view }));
  }, []);

  const closeCamie = useCallback(() => {
    setCamie((c) => ({ ...c, closing: true }));
    later(() => setCamie((c) => ({ ...c, open: false, closing: false })), 230);
  }, [later]);

  const ask = useCallback(
    (text: string, kind?: AskKind) => {
      setTeaserGone(true);
      setCamie((c) => ({ ...c, open: true, closing: false, view: "chat", typing: kind !== "apply", msgs: c.msgs.concat({ id: nextId(), role: "user", text }) }));
      if (kind === "apply") {
        later(() => {
          closeCamie();
          setPendingApply(true);
          router.push("/viec-lam/rm");
        }, 350);
        return;
      }
      if (kind === "alert") {
        later(
          () =>
            push({
              role: "bot",
              text: "Đã bật thông báo! Khi có vị trí mới khớp với CV, mình sẽ gửi qua email bạn để lại. Bạn có thể huỷ bất cứ lúc nào.",
              replies: ["Tìm việc phù hợp", "Quy trình phỏng vấn"],
            }),
          900,
        );
        return;
      }
      const reply = botReply(text, kind, jobRef.current);
      later(() => push(reply), 1100);
    },
    [closeCamie, later, push, router],
  );

  const uploadCvChat = useCallback(() => {
    if (busyRef.current) return;
    busyRef.current = true;
    setTeaserGone(true);
    const fid = nextId();
    setCamie((c) => ({
      ...c,
      open: true,
      closing: false,
      view: "chat",
      msgs: c.msgs.map((m) => (m.role === "bot" && m.upload ? { ...m, upload: false } : m)).concat({ id: fid, role: "file", file: "NguyenVanA_CV.pdf", size: "1,2 MB", state: "up" }),
    }));
    later(() => setCamie((c) => ({ ...c, typing: true, msgs: c.msgs.map((m) => (m.id === fid ? { ...m, state: "done" } : m)) as ChatMessage[] })), 1400);
    later(() => {
      busyRef.current = false;
      push({
        role: "bot",
        text: "Mình đã đọc xong CV của bạn: 2 năm kinh nghiệm tư vấn tài chính, thế mạnh giao tiếp và chăm sóc khách hàng.\nĐây là 3 vị trí hợp nhất với bạn:",
        jobs: ["rm", "advisor", "corp"],
        match: { rm: 92, advisor: 88, corp: 76 },
        replies: ["Ứng tuyển vị trí phù hợp nhất"],
      });
    }, 3000);
    later(() => setCamie((c) => ({ ...c, typing: true })), 3600);
    later(() => push({ role: "bot", text: "Chưa sẵn sàng ứng tuyển? Bạn có thể để SHB lưu hồ sơ và liên hệ khi có vị trí phù hợp khác.", pool: true }), 4600);
  }, [later, push]);

  const value = useMemo<AppContextValue>(
    () => ({
      toast,
      camie,
      openCamie,
      closeCamie,
      setCamieView: (view) => setCamie((c) => ({ ...c, view })),
      newCamieChat: () => {
        timers.current.forEach(clearTimeout);
        timers.current = [];
        busyRef.current = false;
        setCamie((c) => ({ ...c, view: "home", msgs: [], typing: false }));
      },
      ask,
      uploadCvChat,
      setCurrentJob: (id) => {
        jobRef.current = id;
      },
      pendingApply,
      consumePendingApply: () => setPendingApply(false),
      teaserGone,
      dismissTeaser: () => setTeaserGone(true),
      setOverlayOpen,
      overlayOpen,
      pushBot: (m) => push(m),
    }),
    [toast, camie, openCamie, closeCamie, ask, uploadCvChat, pendingApply, teaserGone, overlayOpen, push],
  );

  return (
    <AppContext.Provider value={value}>
      {children}
      {toastState && (
        <div className="toast" style={{ bottom: 40 }} role="status" key={toastState.n}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#7BE0A6" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
            <path d="M5 12l5 5 9-10" />
          </svg>
          {toastState.text}
        </div>
      )}
    </AppContext.Provider>
  );
}
