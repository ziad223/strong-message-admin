"use client";

import { useState } from "react";
import { Code2, KeyRound, Send, ShieldCheck } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";
import { MultiSelect } from "@/components/ui/custom-select";
import { CopyField, PrecisionInput } from "@/components/ui/custom-fields";

export function DevelopersClient({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const isAr = locale === "ar";
  const [webhookUrl, setWebhookUrl] = useState("https://api.nukhba-oud.sa/webhooks/store-message");
  const [events, setEvents] = useState([
    "message.received",
    "message.status.updated",
    "template.approved",
  ]);
  const [testDispatch, setTestDispatch] = useState<string | null>(null);
  const [langTab, setLangTab] = useState<"curl" | "node" | "python">("curl");

  const eventOptions = [
    { value: "message.received", label: "message.received", description: isAr ? "عند وصول رسالة عميل" : "Inbound customer message" },
    { value: "message.status.updated", label: "message.status.updated", description: isAr ? "حالة التسليم والقراءة" : "Sent / delivered / read ticks" },
    { value: "template.approved", label: "template.approved", description: isAr ? "اعتماد قالب ميتا" : "Meta template status change" },
    { value: "campaign.completed", label: "campaign.completed", description: isAr ? "انتهاء حملة البث" : "Broadcast dispatch finished" },
  ];

  const handleTestWebhook = () => {
    setTestDispatch(
      JSON.stringify(
        {
          event: "message.received",
          timestamp: "2026-12-12T21:40:00Z",
          signatureHeader: "X-StoreMessage-Signature: sha256=89f1b0c4a2d9...",
          status: "200 OK (34ms)",
        },
        null,
        2
      )
    );
  };

  const snippets = {
    curl: `curl -X POST https://api.storemessage.net/v1/messages/template \\
  -H "Authorization: Bearer sm_live_98a4c210e9b71f" \\
  -H "Content-Type: application/json" \\
  -d '{
    "to": "+966558429010",
    "template": "order_shipped_express_v2",
    "language": "${locale}",
    "variables": ["Khaled", "#SM-8492"]
  }'`,
    node: `const res = await fetch("https://api.storemessage.net/v1/messages/template", {
  method: "POST",
  headers: {
    "Authorization": "Bearer sm_live_98a4c210e9b71f",
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    to: "+966558429010",
    template: "order_shipped_express_v2",
    variables: ["Khaled", "#SM-8492"]
  })
});`,
    python: `import requests

requests.post(
    "https://api.storemessage.net/v1/messages/template",
    headers={"Authorization": "Bearer sm_live_98a4c210e9b71f"},
    json={
        "to": "+966558429010",
        "template": "order_shipped_express_v2",
        "variables": ["Khaled", "#SM-8492"]
    }
)`,
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-950">
          {dict.admin.developers.title}
        </h1>
        <p className="mt-1 text-sm text-slate-500">{dict.admin.developers.subtitle}</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="min-w-0 space-y-6 lg:col-span-6">
          {/* API Keys */}
          <div className="space-y-4 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-6">
            <h2 className="flex items-center gap-2 text-base font-extrabold text-slate-950">
              <KeyRound className="h-4 w-4 text-emerald-600" />
              <span>{dict.admin.developers.apiKeysTitle}</span>
            </h2>
            <CopyField
              label="Production Secret Key"
              value="sm_live_98a4c210e9b71f8492d01948a"
              secret
              copyLabel={dict.common.actions.copy}
              copiedLabel={dict.common.actions.copied}
            />
            <CopyField
              label="Client ID"
              value="cli_storemsg_nukhba_0194"
              copyLabel={dict.common.actions.copy}
              copiedLabel={dict.common.actions.copied}
            />
          </div>

          {/* Webhooks */}
          <div className="space-y-4 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-6">
            <h2 className="flex items-center gap-2 text-base font-extrabold text-slate-950">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              <span>{dict.admin.developers.webhookTitle}</span>
            </h2>

            <PrecisionInput
              label={dict.admin.developers.webhookUrlLabel}
              value={webhookUrl}
              onChange={(e) => setWebhookUrl(e.target.value)}
              mono
            />

            <CopyField
              label={dict.admin.developers.webhookSecretLabel}
              value="whsec_hmac_774a92c01f9e3482b1"
              secret
              copyLabel={dict.common.actions.copy}
              copiedLabel={dict.common.actions.copied}
            />

            <MultiSelect
              label={dict.admin.developers.eventsLabel}
              values={events}
              onChange={setEvents}
              options={eventOptions}
            />

            <p className="text-xs text-slate-500">{dict.admin.developers.hmacNote}</p>

            <button
              type="button"
              onClick={handleTestWebhook}
              className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
            >
              <Send className="h-3.5 w-3.5" />
              <span>{dict.admin.developers.testWebhookBtn}</span>
            </button>

            {testDispatch && (
              <pre
                dir="ltr"
                className="overflow-x-auto rounded-2xl bg-slate-950 p-4 font-mono text-[11px] text-emerald-300"
              >
                {testDispatch}
              </pre>
            )}
          </div>
        </div>

        {/* Code Snippet Card */}
        <div className="min-w-0 rounded-3xl border border-slate-800 bg-[#071310] p-4 text-white shadow-xl sm:p-6 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <h2 className="flex items-center gap-2 text-sm font-extrabold">
              <Code2 className="h-4 w-4 text-emerald-400" />
              <span>{dict.admin.developers.snippetTitle}</span>
            </h2>
            <div className="flex gap-1 rounded-xl bg-white/8 p-1">
              {(["curl", "node", "python"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setLangTab(tab)}
                  className={`rounded-lg px-3 py-1 font-mono text-[11px] font-bold uppercase cursor-pointer ${
                    langTab === tab
                      ? "bg-emerald-500 text-slate-950"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <pre
            dir="ltr"
            className="mt-5 overflow-x-auto rounded-2xl border border-white/10 bg-slate-950/80 p-3.5 font-mono text-[11px] leading-relaxed text-emerald-200 sm:p-5 sm:text-xs"
          >
            {snippets[langTab]}
          </pre>
        </div>
      </div>
    </div>
  );
}
