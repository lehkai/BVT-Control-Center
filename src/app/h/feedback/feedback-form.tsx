"use client";

import { useActionState } from "react";
import { Send } from "lucide-react";
import {
  submitFeedback,
  type SubmitFeedbackState,
} from "@/app/h/feedback/actions";
import { feedbackCategories } from "@/lib/feedback-options";
import type { HelperReportStation } from "@/lib/data/helper";

const initialState: SubmitFeedbackState = {};

const categoryLabels: Record<string, string> = {
  organisation: "Organisation",
  helfer: "Helfer",
  stationen: "Stationen",
  verpflegung: "Verpflegung",
  kommunikation: "Kommunikation",
  sicherheit: "Sicherheit",
  turnier: "Turnier",
  sonstiges: "Sonstiges",
};

export function FeedbackForm({
  stations,
}: {
  stations: HelperReportStation[];
}) {
  const [state, formAction, isPending] = useActionState(
    submitFeedback,
    initialState,
  );

  return (
    <form action={formAction} className="grid gap-4">
      <label className="block">
        <span className="text-sm font-semibold text-zinc-100">Station</span>
        <select
          className="mt-2 h-12 w-full rounded-md border border-white/10 bg-zinc-900 px-3 text-base text-white outline-none ring-emerald-300 focus:ring-2"
          name="station_id"
        >
          <option value="">Allgemein / keine Station</option>
          {stations.map((station) => (
            <option key={station.id} value={station.id}>
              {station.name}
            </option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="text-sm font-semibold text-zinc-100">Kategorie</span>
        <select
          className="mt-2 h-12 w-full rounded-md border border-white/10 bg-zinc-900 px-3 text-base text-white outline-none ring-emerald-300 focus:ring-2"
          name="category"
          defaultValue="sonstiges"
          required
        >
          {feedbackCategories.map((category) => (
            <option key={category} value={category}>
              {categoryLabels[category]}
            </option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="text-sm font-semibold text-zinc-100">
          Dringlichkeit
        </span>
        <select
          className="mt-2 h-12 w-full rounded-md border border-white/10 bg-zinc-900 px-3 text-base text-white outline-none ring-emerald-300 focus:ring-2"
          name="severity"
          defaultValue="medium"
          required
        >
          <option value="low">Niedrig</option>
          <option value="medium">Mittel</option>
          <option value="high">Hoch</option>
          <option value="critical">Kritisch</option>
        </select>
      </label>

      <label className="block">
        <span className="text-sm font-semibold text-zinc-100">Titel</span>
        <input
          className="mt-2 h-12 w-full rounded-md border border-white/10 bg-zinc-900 px-3 text-base text-white outline-none ring-emerald-300 placeholder:text-zinc-500 focus:ring-2"
          maxLength={140}
          name="title"
          placeholder="Was soll verbessert werden?"
          required
        />
      </label>

      <label className="block">
        <span className="text-sm font-semibold text-zinc-100">Feedback</span>
        <textarea
          className="mt-2 min-h-36 w-full resize-y rounded-md border border-white/10 bg-zinc-900 px-3 py-3 text-base text-white outline-none ring-emerald-300 placeholder:text-zinc-500 focus:ring-2"
          name="content"
          placeholder="Was ist dir aufgefallen? Was waere fuer naechstes Mal hilfreich?"
          required
        />
      </label>

      <label className="block">
        <span className="text-sm font-semibold text-zinc-100">
          Dein Name optional
        </span>
        <input
          className="mt-2 h-12 w-full rounded-md border border-white/10 bg-zinc-900 px-3 text-base text-white outline-none ring-emerald-300 placeholder:text-zinc-500 focus:ring-2"
          maxLength={100}
          name="source_name"
          placeholder="Falls Rueckfragen sinnvoll sind"
        />
      </label>

      {state.message ? (
        <p className="rounded-md border border-red-300/30 bg-red-300/10 px-3 py-2 text-sm text-red-100">
          {state.message}
        </p>
      ) : null}

      <button
        className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-emerald-500 px-4 text-sm font-semibold text-zinc-950 hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
        disabled={isPending}
        type="submit"
      >
        <Send className="size-4" aria-hidden="true" />
        {isPending ? "Wird gesendet..." : "Feedback senden"}
      </button>
    </form>
  );
}
