"use client"

import { useState } from "react"

const scenarios = {
  new: {
    label: "New Hydrating Facial inquiry",
    steps: [
      "The consultation form records a Hydrating Facial request.",
      "The workflow finds no open opportunity in the client acquisition pipeline.",
      "It creates a $120 Hydrating Facial opportunity in New Lead and notifies the team.",
      "It creates a follow-up task and sends the consultation acknowledgment.",
    ],
  },
  repeat: {
    label: "Repeat inquiry with an open opportunity",
    steps: [
      "The consultation form records another inquiry from the same contact.",
      "The workflow finds the existing open opportunity in the client acquisition pipeline.",
      "It takes the repeat-inquiry route, notifies the team, and does not create another opportunity.",
      "It creates a follow-up task and sends the consultation acknowledgment.",
    ],
  },
} as const

export function LumiereRoutingDemo() {
  const [scenario, setScenario] = useState<keyof typeof scenarios>("new")

  return (
    <div className="mb-10 rounded-xl border border-border bg-card p-5 sm:p-7">
      <h3 className="text-xl font-semibold">Walk through the routing</h3>
      <p className="mt-2 text-sm text-muted-foreground">
        This interactive illustration does not create records or send emails.
      </p>
      <div role="group" aria-label="Inquiry scenario" className="my-5 flex flex-wrap gap-2">
        {(Object.keys(scenarios) as (keyof typeof scenarios)[]).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={scenario === key}
            onClick={() => setScenario(key)}
            className={`rounded-lg border px-4 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${scenario === key ? "border-accent bg-accent/10 text-accent" : "border-border text-foreground hover:border-accent"}`}
          >
            {scenarios[key].label}
          </button>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
          {scenarios[scenario].steps.map((step) => <li key={step}>{step}</li>)}
        </ol>
      </div>
    </div>
  )
}
