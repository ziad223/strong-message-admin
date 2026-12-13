"use client";

import { useState } from "react";
import { ArrowDown, Bot, GitBranch, MessageSquare, Play, UserCheck, Zap } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";
import { CustomSelect } from "@/components/ui/custom-select";
import { PrecisionTextarea, StatusBadge, ToggleSwitch } from "@/components/ui/custom-fields";

interface FlowNode {
  id: string;
  type: "trigger" | "condition" | "menu" | "handoff";
  title: string;
  detail: string;
}

export function FlowsClient({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const isAr = locale === "ar";
  const [flowActive, setFlowActive] = useState(true);
  const [selectedNodeId, setSelectedNodeId] = useState("n1");
  const [triggerType, setTriggerType] = useState("keyword");
  const [welcomeMsg, setWelcomeMsg] = useState(
    isAr
      ? "مرحباً بك في متجر نخبة العود! اختر الخدمة المطلوبة من القائمة:"
      : "Welcome to Nukhba Oud! Choose an option from the interactive menu:"
  );
  const [simResult, setSimResult] = useState<string | null>(null);

  const nodes: FlowNode[] = [
    {
      id: "n1",
      type: "trigger",
      title: isAr ? "1. نقطة التشغيل (Trigger)" : "1. Entry Trigger",
      detail: isAr ? "عند استقبال كلمة: طلب / سعر / مساعدة" : "On incoming keyword: order / price / help",
    },
    {
      id: "n2",
      type: "condition",
      title: isAr ? "2. فحص أوقات العمل" : "2. Business Hours Check",
      detail: isAr ? "09:00 ص – 11:00 م بتوقيت الرياض" : "09:00 AM – 11:00 PM AST",
    },
    {
      id: "n3",
      type: "menu",
      title: isAr ? "3. رسالة القائمة التفاعلية" : "3. Interactive List Message",
      detail: isAr ? "تتبع الطلب • تصفح الكتالوج • التحدث مع موظف" : "Track Order • Browse Catalog • Talk to Agent",
    },
    {
      id: "n4",
      type: "handoff",
      title: isAr ? "4. تحويل ذكي للموظف" : "4. Smart Agent Handoff",
      detail: isAr ? "إسناد تلقائي إلى فريق المبيعات" : "Round-robin assign to Sales Team",
    },
  ];

  const triggerOptions = [
    { value: "keyword", label: isAr ? "كلمة مفتاحية واردة" : "Incoming Keyword Match" },
    { value: "salla_cart", label: isAr ? "سلة متروكة (Salla Webhook)" : "Abandoned Cart Webhook" },
    { value: "first_visit", label: isAr ? "أول رسالة من عميل جديد" : "First-time Customer Contact" },
  ];

  const nodeIcons = {
    trigger: <Zap className="h-4 w-4 text-amber-500" />,
    condition: <GitBranch className="h-4 w-4 text-sky-500" />,
    menu: <MessageSquare className="h-4 w-4 text-emerald-500" />,
    handoff: <UserCheck className="h-4 w-4 text-violet-500" />,
  };

  const runSimulation = () => {
    setSimResult(
      isAr
        ? "تمت المحاكاة بنجاح: Trigger (12ms) -> Business Hours (TRUE) -> Interactive List Sent (200 OK)"
        : "Simulation passed: Trigger (12ms) -> Business Hours (TRUE) -> Interactive List Sent (200 OK)"
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-950">{dict.admin.flows.title}</h1>
          <p className="mt-1 text-sm text-slate-500">{dict.admin.flows.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-2xl border border-slate-200 bg-white px-4 py-2">
            <ToggleSwitch
              checked={flowActive}
              onChange={setFlowActive}
              label={dict.admin.flows.activeLabel}
            />
          </div>
          <button
            type="button"
            onClick={runSimulation}
            className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 text-xs font-bold text-white hover:bg-slate-800 cursor-pointer"
          >
            <Play className="h-3.5 w-3.5 text-emerald-400" />
            <span>{dict.admin.flows.simulateBtn}</span>
          </button>
        </div>
      </div>

      {simResult && (
        <div className="rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-3 font-mono text-xs font-semibold text-emerald-900">
          {simResult}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Visual Flow Canvas */}
        <div className="min-w-0 rounded-3xl border border-slate-200/90 bg-dot-matrix bg-white p-4 shadow-xs sm:p-6 lg:col-span-7">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-sm font-extrabold text-slate-900">
              <Bot className="h-4 w-4 text-emerald-600" />
              <span>{dict.admin.flows.nodesTitle}</span>
            </h2>
            <StatusBadge tone={flowActive ? "emerald" : "slate"} pulse={flowActive}>
              {flowActive ? dict.common.status.active : dict.common.status.draft}
            </StatusBadge>
          </div>

          <div className="mx-auto flex max-w-md flex-col items-center">
            {nodes.map((node, index) => {
              const selected = node.id === selectedNodeId;
              return (
                <div key={node.id} className="w-full flex flex-col items-center">
                  <button
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`w-full rounded-2xl border p-4 text-start transition-all cursor-pointer ${
                      selected
                        ? "border-emerald-500 bg-emerald-50/80 ring-4 ring-emerald-500/15 shadow-md"
                        : "border-slate-200 bg-white hover:border-emerald-300 shadow-xs"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-100">
                        {nodeIcons[node.type]}
                      </div>
                      <div>
                        <div className="text-xs font-extrabold text-slate-900">
                          {node.title}
                        </div>
                        <div className="mt-0.5 text-[11px] text-slate-500">
                          {node.detail}
                        </div>
                      </div>
                    </div>
                  </button>
                  {index < nodes.length - 1 && (
                    <div className="my-1.5 flex flex-col items-center text-emerald-500">
                      <div className="h-3 w-0.5 bg-emerald-300" />
                      <ArrowDown className="h-3.5 w-3.5" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Node Inspector */}
        <div className="min-w-0 space-y-4 rounded-3xl border border-slate-200/90 bg-white p-4 shadow-xs sm:p-6 lg:col-span-5">
          <h2 className="border-b border-slate-100 pb-3 text-base font-extrabold text-slate-950">
            {nodes.find((n) => n.id === selectedNodeId)?.title}
          </h2>

          <CustomSelect
            label={isAr ? "نوع المشغّل (Trigger)" : "Trigger Condition"}
            value={triggerType}
            onChange={setTriggerType}
            options={triggerOptions}
          />

          <PrecisionTextarea
            rows={4}
            label={isAr ? "نص الرسالة التفاعلية" : "Bot Interactive Prompt"}
            value={welcomeMsg}
            onChange={(e) => setWelcomeMsg(e.target.value)}
          />

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
            <div className="font-bold text-slate-800">
              {isAr ? "الأزرار النشطة" : "Interactive Buttons"}
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              <span className="rounded-xl bg-white px-3 py-1.5 font-semibold text-emerald-700 ring-1 ring-emerald-200">
                {isAr ? "تتبع طلبي" : "Track Order"}
              </span>
              <span className="rounded-xl bg-white px-3 py-1.5 font-semibold text-emerald-700 ring-1 ring-emerald-200">
                {isAr ? "العروض الحالية" : "Today Offers"}
              </span>
              <span className="rounded-xl bg-white px-3 py-1.5 font-semibold text-slate-700 ring-1 ring-slate-200">
                {isAr ? "موظف خدمة العملاء" : "Human Agent"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
