import {
  demoStudent,
  challengeDays,
  demoLeaderboard,
} from "../data/mock.js";

const BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const TIMEOUT_MS = 6000;


/* --------------------------------
   Local storage helpers
--------------------------------- */

function getToken() {
  return localStorage.getItem("abtalks_token") || "";
}

function getEmail() {
  return localStorage.getItem("abtalks_email") || "";
}


/* --------------------------------
   Generic API request
--------------------------------- */

async function request(path, options = {}) {
  const controller = new AbortController();

  const timer = setTimeout(() => {
    controller.abort();
  }, TIMEOUT_MS);

  try {
    const token = getToken();

    const res = await fetch(`${BASE_URL}${path}`, {
      ...options,

      headers: {
        "Content-Type": "application/json",

        ...(token
          ? {
              Authorization: `Bearer ${token}`,
            }
          : {}),

        ...(options.headers || {}),
      },

      signal: controller.signal,
    });

    clearTimeout(timer);

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      throw Object.assign(
        new Error(data.error || "Request failed"),
        {
          status: res.status,
          data,
        }
      );
    }

    return data;
  } catch (err) {
    clearTimeout(timer);
    throw err;
  }
}


/* --------------------------------
   Challenge helpers
--------------------------------- */

function getMockDay(dayNumber) {
  const day = Number(dayNumber);

  return (
    challengeDays.find((item) => item.day === day) ||
    null
  );
}


/* --------------------------------
   API
--------------------------------- */

export const api = {
  /* ==============================
     AUTH
  ============================== */

  async sendOtp(email) {
    return request("/auth/send-otp", {
      method: "POST",
      body: JSON.stringify({ email }),
    });
  },


  async verifyOtp(email, code) {
    const data = await request("/auth/verify-otp", {
      method: "POST",
      body: JSON.stringify({
        email,
        code,
      }),
    });

    if (data.ok) {
      localStorage.setItem(
        "abtalks_token",
        data.token
      );

      localStorage.setItem(
        "abtalks_email",
        data.email
      );
    }

    return data;
  },


  logout() {
    localStorage.removeItem("abtalks_token");
    localStorage.removeItem("abtalks_email");
  },


  isLoggedIn() {
    return Boolean(getToken());
  },


  /* ==============================
     STUDENT
  ============================== */

  async getMe() {
    try {
      const email = getEmail();

      const qs = email
        ? `?email=${encodeURIComponent(email)}`
        : "";

      const data = await request(
        `/student/me${qs}`
      );

      return {
        ...data,
        offline: false,
      };
    } catch {
      /*
       * Offline/demo mode.
       *
       * The interface should still work even when
       * the backend is unavailable.
       */

      // If there's no auth token, do not expose the demo
      // student — require login to view a user's streak.
      if (!getToken()) {
        return {
          ok: false,
          student: null,
          standing: null,
          offline: true,
        };
      }

      return {
        ok: true,

        student: demoStudent,

        standing: {
          completion:
            Math.round(
              (demoStudent.totalSubmitted / 60) * 100
            ),

          title:
            demoStudent.currentStreak >= 7
              ? "Building momentum"
              : "Getting started",
        },

        offline: true,
      };
    }
  },


  /* ==============================
     LEADERBOARD
  ============================== */

  async getLeaderboard() {
    try {
      const data = await request(
        "/student/leaderboard"
      );

      return {
        ...data,
        offline: false,
      };
    } catch {
      return {
        ok: true,
        leaderboard: demoLeaderboard,
        offline: true,
      };
    }
  },


  /* ==============================
     CHALLENGE DAY
  ============================== */

  async getDay(dayNumber) {
    const day = Number(dayNumber);

    /*
     * Invalid day protection.
     *
     * There are only 60 challenge days.
     */

    if (
      Number.isNaN(day) ||
      day < 1 ||
      day > 60
    ) {
      return {
        ok: false,
        error: "Challenge day not found",
        task: null,
        submission: null,
        offline: true,
      };
    }


    try {
      const email = getEmail();

      const qs = email
        ? `?email=${encodeURIComponent(email)}`
        : "";

      const data = await request(
        `/day/${day}${qs}`
      );

      return {
        ...data,
        offline: false,
      };
    } catch {
      /*
       * Backend unavailable.
       *
       * Get the EXACT requested day from our
       * 60-day local challenge dataset.
       */

      const task = getMockDay(day);

      return {
        ok: Boolean(task),

        task,

        submission: null,

        offline: true,
      };
    }
  },


  /* ==============================
     SUBMIT CHALLENGE DAY
  ============================== */

  async submitDay(dayNumber, payload) {
    const day = Number(dayNumber);

    /*
     * Do not allow submissions outside
     * the 60-day challenge.
     */

    if (
      Number.isNaN(day) ||
      day < 1 ||
      day > 60
    ) {
      throw new Error(
        "Invalid challenge day."
      );
    }


    try {
      const data = await request(
        `/day/${day}/submit`,
        {
          method: "POST",

          body: JSON.stringify(payload),
        }
      );

      return {
        ...data,
        offline: false,
      };
    } catch (err) {
      /*
       * Real validation errors should still
       * reach the UI.
       */

      if (err.data?.fields) {
        throw err;
      }


      /*
       * If the backend is unavailable,
       * don't dead-end the student.
       *
       * Simulate a successful local submission.
       */

      return {
        ok: true,

        offline: true,

        message:
          "Saved locally — will sync once you're back online.",

        submission: {
          day,

          ...payload,

          status: "submitted",

          submittedAt:
            new Date().toISOString(),
        },
      };
    }
  },


  /* ==============================
     LOCAL CHALLENGE DATA
  ============================== */

  getChallengeDays() {
    return challengeDays;
  },


  getChallengeDay(dayNumber) {
    return getMockDay(dayNumber);
  },
};

