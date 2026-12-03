"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, MessageSquare } from "lucide-react";
import { addCommentAction } from "@/lib/actions";

function formatDate(dateString) {
  try {
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(dateString));
  } catch {
    return "";
  }
}

export default function CommentSection({
  campaignId,
  slug,
  comments,
  isLoggedIn,
}) {
  const router = useRouter();
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMsg("");
    setLoading(true);

    const res = await addCommentAction({ campaignId, slug, content });
    setLoading(false);

    if (res?.error) {
      setErrorMsg(res.error);
      return;
    }

    setContent("");
    router.refresh();
  }

  return (
    <section className="mt-12 border-t border-neutral-100 pt-8">
      <div className="flex items-center gap-2">
        <MessageSquare className="h-5 w-5 text-orange-500" />
        <h2 className="font-display text-xl font-bold text-neutral-950">
          Diskusi Publik ({comments.length})
        </h2>
      </div>

      {isLoggedIn ? (
        <form onSubmit={handleSubmit} className="mt-5 space-y-3">
          {errorMsg && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-medium text-red-700">
              {errorMsg}
            </div>
          )}
          <textarea
            rows={3}
            required
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Tulis tanggapan, masukan teknis, atau dukungan Anda..."
            className="w-full rounded-lg border border-neutral-200 bg-white px-4 py-3 text-sm outline-none focus:border-neutral-950"
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-lg bg-neutral-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-500 disabled:opacity-60"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            Kirim Komentar
          </button>
        </form>
      ) : (
        <div className="mt-5 rounded-xl border border-neutral-200/80 bg-neutral-50/50 p-4 text-sm text-neutral-600">
          <Link
            href={`/masuk?next=${encodeURIComponent(`/ide/${slug}`)}`}
            className="font-bold text-orange-600 hover:underline"
          >
            Masuk ke akun
          </Link>{" "}
          untuk ikut berdiskusi dan memberi masukan pada inovasi ini.
        </div>
      )}

      <div className="mt-6 space-y-4">
        {comments.length === 0 ? (
          <p className="text-sm text-neutral-500">
            Belum ada komentar. Jadilah yang pertama memberi tanggapan.
          </p>
        ) : (
          comments.map((comment) => (
            <div
              key={comment.id}
              className="rounded-xl border border-neutral-200/80 bg-white p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-neutral-950">
                  {comment.author_name}
                </span>
                <span className="text-xs text-neutral-500">
                  {formatDate(comment.created_at)}
                </span>
              </div>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-neutral-700">
                {comment.content}
              </p>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
