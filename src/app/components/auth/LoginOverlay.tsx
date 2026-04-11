import { useState } from "react";
import { LogIn } from "lucide-react";
import { toast } from "sonner";

interface LoginOverlayProps {
  onLogin: (email: string, password: string) => Promise<{
    email: {
      attempted: boolean;
      sent: boolean;
      message: string;
    };
  }>;
}

export function LoginOverlay({ onLogin }: LoginOverlayProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    try {
      setIsSubmitting(true);
      const result = await onLogin(email, password);
      toast.success(result.email.message);
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : "Login failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 flex items-center justify-center p-4"
      style={{
        background: "linear-gradient(180deg, #071022 0%, #071426 100%)"
      }}
    >
      <div className="w-full max-w-md bg-[#0b1220] rounded-xl shadow-2xl border border-slate-800/50 p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-semibold bg-gradient-to-r from-[#4f46e5] to-[#06b6d4] bg-clip-text text-transparent mb-2">
            Activities
          </h1>
          <p className="text-[#94a3b8] text-sm">
            Sign in to manage your events
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-[#E6EEF8] mb-2">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@erp.com"
              className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-lg text-[#E6EEF8] placeholder:text-[#94a3b8] focus:outline-none focus:border-[#4f46e5] transition-colors"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-[#E6EEF8] mb-2">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="admin123"
              className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700/50 rounded-lg text-[#E6EEF8] placeholder:text-[#94a3b8] focus:outline-none focus:border-[#4f46e5] transition-colors"
            />
            <p className="mt-1 text-xs text-[#94a3b8]">
              Demo: Use password <span className="text-[#4f46e5]">admin123</span>
            </p>
          </div>

          {error && (
            <div className="p-3 bg-[#ef4444]/10 border border-[#ef4444]/20 rounded-lg text-[#ef4444] text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-[#4f46e5] to-[#06b6d4] text-white font-medium rounded-lg hover:shadow-lg hover:scale-105 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
          >
            <LogIn className="w-5 h-5" />
            <span>{isSubmitting ? "Signing In..." : "Sign In"}</span>
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-[#94a3b8]">
          Demo app. Use any email with password: admin123
        </p>
      </div>
    </div>
  );
}
