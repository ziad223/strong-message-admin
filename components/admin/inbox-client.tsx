"use client";

import { useState } from "react";
import {
  CheckCheck,
  Clock,
  FileText,
  Lock,
  Package,
  Search,
  Send,
  Sparkles,
  Tag,
  UserCheck,
  X,
} from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";
import { CustomSelect } from "@/components/ui/custom-select";
import { StatusBadge } from "@/components/ui/custom-fields";

interface MessageItem {
  id: string;
  sender: "customer" | "agent" | "note";
  author?: string;
  text: string;
  time: string;
}

interface Conversation {
  id: string;
  name: string;
  phone: string;
  lastMessage: string;
  time: string;
  unread: number;
  assignee: string;
  status: string;
  tags: string[];
  orderTotal: string;
  orderId: string;
  messages: MessageItem[];
}

export function InboxClient({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const isAr = locale === "ar";
  const [filterTab, setFilterTab] = useState<"all" | "mine" | "unassigned" | "resolved">("all");
  const [search, setSearch] = useState("");
  const [replyText, setReplyText] = useState("");
  const [internalNote, setInternalNote] = useState(false);
  const [templateModalOpen, setTemplateModalOpen] = useState(false);

  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: "c1",
      name: isAr ? "خالد العتيبي" : "Khaled Al-Otaibi",
      phone: "+966 55 391 8820",
      lastMessage: isAr ? "هل يمكن تعديل عنوان التوصيل للرياض؟" : "Can I update the delivery address to Riyadh?",
      time: "14:22",
      unread: 2,
      assignee: "sarah",
      status: "open",
      tags: ["VIP", isAr ? "سلة" : "Salla"],
      orderTotal: isAr ? "920 ر.س" : "920 SAR",
      orderId: "#SM-8492",
      messages: [
        {
          id: "m1",
          sender: "customer",
          text: isAr
            ? "السلام عليكم، طلبي رقم #SM-8492 هل خرج مع المندوب؟"
            : "Hi! Has my order #SM-8492 been handed to the courier yet?",
          time: "14:18",
        },
        {
          id: "m2",
          sender: "agent",
          author: isAr ? "سارة (المبيعات)" : "Sarah (Sales)",
          text: isAr
            ? "وعليكم السلام أستاذ خالد! نعم تم تسليم الشحنة لأرامكس قبل قليل."
            : "Hi Khaled! Yes, it was just dispatched via Aramex express.",
          time: "14:19",
        },
        {
          id: "m3",
          sender: "note",
          author: isAr ? "ملاحظة داخلية - سارة" : "Internal Note - Sarah",
          text: isAr
            ? "العميل من قائمة VIP — تفعيل أولوية الشحن المجاني."
            : "VIP tier customer — prioritize free address reroute.",
          time: "14:20",
        },
        {
          id: "m4",
          sender: "customer",
          text: isAr
            ? "هل يمكن تعديل عنوان التوصيل للرياض؟"
            : "Can I update the delivery address to Riyadh?",
          time: "14:22",
        },
      ],
    },
    {
      id: "c2",
      name: isAr ? "نورة الدوسري" : "Noura Al-Dosari",
      phone: "+966 50 412 7701",
      lastMessage: isAr ? "شكراً لكم، وصلت الباقة بشكل رائع!" : "Thank you, the package arrived safely!",
      time: "13:45",
      unread: 0,
      assignee: "omar",
      status: "resolved",
      tags: [isAr ? "عميل متكرر" : "Repeat"],
      orderTotal: isAr ? "445 ر.س" : "445 SAR",
      orderId: "#SM-8477",
      messages: [
        {
          id: "m21",
          sender: "customer",
          text: isAr ? "شكراً لكم، وصلت الباقة بشكل رائع!" : "Thank you, the package arrived safely!",
          time: "13:45",
        },
      ],
    },
    {
      id: "c3",
      name: isAr ? "شركة أفق للتجارة" : "Ofoq Trading Co.",
      phone: "+971 52 904 1182",
      lastMessage: isAr ? "نحتاج عرض سعر لطلب جملة 200 قطعة" : "Need a wholesale quote for 200 units",
      time: "12:10",
      unread: 1,
      assignee: "unassigned",
      status: "pending",
      tags: ["B2B", isAr ? "جملة" : "Wholesale"],
      orderTotal: isAr ? "18,375 ر.س" : "18,375 SAR",
      orderId: "#SM-8450",
      messages: [
        {
          id: "m31",
          sender: "customer",
          text: isAr
            ? "مرحباً، نحتاج عرض سعر لطلب جملة 200 قطعة مع التوصيل لدبي."
            : "Hello, we need a wholesale quote for 200 units shipped to Dubai.",
          time: "12:10",
        },
      ],
    },
  ]);

  const [selectedId, setSelectedId] = useState("c1");
  const activeConv = conversations.find((c) => c.id === selectedId) ?? conversations[0];

  const agentOptions = [
    { value: "sarah", label: isAr ? "سارة المنصور" : "Sarah Al-Mansoor", badge: "Online" },
    { value: "omar", label: isAr ? "عمر الحربي" : "Omar Al-Harbi", badge: "Online" },
    { value: "lama", label: isAr ? "لمى الزهراني" : "Lama Al-Zahrani" },
    { value: "unassigned", label: isAr ? "غير معيّن" : "Unassigned" },
  ];

  const statusOptions = [
    { value: "open", label: isAr ? "مفتوحة" : "Open" },
    { value: "pending", label: isAr ? "بانتظار العميل" : "Pending" },
    { value: "resolved", label: isAr ? "مغلقة" : "Resolved" },
  ];

  const quickReplies = isAr
    ? [
        "أهلاً بك! يسعدنا خدمتك، يمكنك تتبع طلبك مباشرة عبر الرابط المرفق.",
        "تم تحديث عنوان الشحنة بنجاح وسيصلك المندوب خلال 24 ساعة.",
        "استخدم كود الخصم VIP15 للحصول على خصم 15% على طلبك القادم.",
      ]
    : [
        "Welcome! You can track your live shipment directly using your order number.",
        "Your delivery address has been updated and dispatched to our courier.",
        "Apply code VIP15 at checkout for 15% off your next Store Message order.",
      ];

  const filteredConversations = conversations.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search);
    if (!matchesSearch) return false;
    if (filterTab === "mine") return c.assignee === "sarah";
    if (filterTab === "unassigned") return c.assignee === "unassigned";
    if (filterTab === "resolved") return c.status === "resolved";
    return true;
  });

  const updateConvField = (field: "assignee" | "status", val: string) => {
    setConversations((prev) =>
      prev.map((c) => (c.id === activeConv.id ? { ...c, [field]: val } : c))
    );
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    const newMsg: MessageItem = {
      id: `m-${Date.now()}`,
      sender: internalNote ? "note" : "agent",
      author: internalNote
        ? isAr
          ? "ملاحظة داخلية"
          : "Internal Note"
        : isAr
          ? "أنت"
          : "You",
      text: replyText.trim(),
      time: "Now",
    };

    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeConv.id
          ? {
              ...c,
              lastMessage: internalNote ? c.lastMessage : newMsg.text,
              unread: 0,
              messages: [...c.messages, newMsg],
            }
          : c
      )
    );
    setReplyText("");
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-extrabold text-slate-950">{dict.admin.inbox.title}</h1>
        <StatusBadge tone="emerald" pulse>
          {dict.admin.wabaNumber}
        </StatusBadge>
      </div>

      <div className="grid min-w-0 grid-cols-1 overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm lg:grid-cols-12 lg:h-[calc(100vh-12rem)]">
        {/* Column 1: Conversations List */}
        <div className="flex min-w-0 max-h-72 flex-col border-b border-slate-200 lg:col-span-4 lg:max-h-none lg:border-b-0 lg:border-e xl:col-span-3">
          <div className="border-b border-slate-100 p-3.5 space-y-3">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 start-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={dict.common.actions.searchPlaceholder}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 ps-8 pe-3 text-xs focus:border-emerald-500 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-1">
              {(
                [
                  ["all", dict.admin.inbox.filterAll],
                  ["mine", dict.admin.inbox.filterMine],
                  ["unassigned", dict.admin.inbox.filterUnassigned],
                  ["resolved", dict.admin.inbox.filterResolved],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilterTab(key)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                    filterTab === key
                      ? "bg-slate-950 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
            {filteredConversations.map((conv) => {
              const selected = conv.id === activeConv.id;
              return (
                <button
                  key={conv.id}
                  type="button"
                  onClick={() => setSelectedId(conv.id)}
                  className={`flex w-full items-start gap-3 p-3.5 text-start transition cursor-pointer ${
                    selected ? "bg-emerald-50/80" : "hover:bg-slate-50"
                  }`}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 text-xs font-bold text-white">
                    {conv.name.slice(0, 2)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-xs font-extrabold text-slate-900">
                        {conv.name}
                      </span>
                      <span className="font-mono text-[10px] text-slate-400">
                        {conv.time}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-xs text-slate-500">{conv.lastMessage}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-600">
                        {conv.orderId}
                      </span>
                      {conv.unread > 0 && (
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 font-mono text-[10px] font-bold text-white">
                          {conv.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Column 2: Active Chat Thread */}
        <div className="flex min-w-0 flex-col bg-[#f7faf8] lg:col-span-8 xl:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-3.5 py-3 sm:px-5 sm:py-3.5">
            <div>
              <div className="text-sm font-extrabold text-slate-950">{activeConv.name}</div>
              <div dir="ltr" className="font-mono text-xs text-slate-500">
                {activeConv.phone}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-mono text-[10px] font-bold text-emerald-800"
                title={isAr ? "نافذة خدمة ميتا 24 ساعة" : "Meta 24h Customer Service Window"}
              >
                <Clock className="h-3 w-3 text-emerald-600" />
                <span>21h 40m</span>
              </span>
              <div className="w-36 xl:hidden">
                <CustomSelect
                  value={activeConv.assignee}
                  onChange={(val) => updateConvField("assignee", val)}
                  options={agentOptions}
                  size="sm"
                />
              </div>
              <StatusBadge
                tone={
                  activeConv.status === "resolved"
                    ? "slate"
                    : activeConv.status === "pending"
                      ? "amber"
                      : "emerald"
                }
              >
                {statusOptions.find((s) => s.value === activeConv.status)?.label}
              </StatusBadge>
            </div>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-3.5 sm:p-5">
            {activeConv.messages.map((msg) => {
              if (msg.sender === "note") {
                return (
                  <div
                    key={msg.id}
                    className="mx-auto max-w-md rounded-2xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs text-amber-950"
                  >
                    <div className="mb-1 flex items-center gap-1.5 font-bold text-amber-800">
                      <Lock className="h-3 w-3" />
                      <span>{msg.author}</span>
                    </div>
                    <p>{msg.text}</p>
                  </div>
                );
              }

              const isAgent = msg.sender === "agent";
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isAgent ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[82%] rounded-2xl px-4 py-3 text-xs leading-relaxed shadow-2xs ${
                      isAgent
                        ? "rounded-te-sm bg-emerald-700 text-white"
                        : "rounded-ts-sm border border-slate-200 bg-white text-slate-800"
                    }`}
                  >
                    {msg.author && (
                      <div className="mb-1 text-[10px] font-bold text-emerald-200">
                        {msg.author}
                      </div>
                    )}
                    <p>{msg.text}</p>
                    <div
                      className={`mt-1.5 flex items-center justify-end gap-1 font-mono text-[10px] ${
                        isAgent ? "text-emerald-200" : "text-slate-400"
                      }`}
                    >
                      <span>{msg.time}</span>
                      {isAgent && <CheckCheck className="h-3.5 w-3.5 text-sky-300" />}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Reply Pills + Composer */}
          <div className="border-t border-slate-200 bg-white p-3 sm:p-4">
            <div className="mb-2.5 flex items-center gap-1.5 overflow-x-auto pb-1">
              <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-bold text-emerald-700">
                <Sparkles className="h-3.5 w-3.5" />
                {dict.admin.inbox.quickRepliesTitle}:
              </span>
              {quickReplies.map((qr, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setReplyText(qr)}
                  className="shrink-0 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-medium text-slate-700 hover:border-emerald-300 hover:bg-emerald-50 cursor-pointer"
                >
                  {qr.slice(0, 34)}...
                </button>
              ))}
            </div>

            <form onSubmit={handleSendMessage} className="space-y-2.5">
              <textarea
                rows={2}
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder={dict.admin.inbox.replyPlaceholder}
                className={`w-full rounded-2xl border p-3 text-xs focus:outline-none ${
                  internalNote
                    ? "border-amber-300 bg-amber-50/70 text-amber-950 focus:border-amber-500"
                    : "border-slate-200 bg-slate-50 text-slate-900 focus:border-emerald-500 focus:bg-white"
                }`}
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setInternalNote((p) => !p)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      internalNote
                        ? "bg-amber-500 text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    <Lock className="h-3.5 w-3.5" />
                    <span>{dict.admin.inbox.internalNoteToggle}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setTemplateModalOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 cursor-pointer"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    <span>{isAr ? "إدراج قالب Meta" : "Meta Template"}</span>
                  </button>
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{dict.admin.inbox.sendBtn}</span>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Column 3: Customer CRM & Custom Assignment Selects */}
        <div className="hidden flex-col gap-5 border-s border-slate-200 bg-white p-5 xl:col-span-3 xl:flex">
          <h2 className="text-sm font-extrabold text-slate-950">
            {dict.admin.inbox.crmProfileTitle}
          </h2>

          <CustomSelect
            label={dict.admin.inbox.assignAgentLabel}
            value={activeConv.assignee}
            onChange={(val) => updateConvField("assignee", val)}
            options={agentOptions}
            size="sm"
            leadingIcon={<UserCheck className="h-3.5 w-3.5" />}
          />

          <CustomSelect
            label={dict.admin.inbox.statusLabel}
            value={activeConv.status}
            onChange={(val) => updateConvField("status", val)}
            options={statusOptions}
            size="sm"
          />

          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
              <Tag className="h-3.5 w-3.5 text-emerald-600" />
              <span>{dict.admin.inbox.tagsLabel}</span>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {activeConv.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg bg-emerald-100/80 px-2.5 py-1 text-[11px] font-bold text-emerald-800"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
              <Package className="h-3.5 w-3.5 text-emerald-600" />
              <span>{dict.admin.inbox.ordersLabel}</span>
            </div>
            <div className="mt-3 flex items-center justify-between rounded-xl bg-white p-3 ring-1 ring-slate-200/80">
              <div>
                <div className="font-mono text-xs font-bold text-slate-900">
                  {activeConv.orderId}
                </div>
                <div className="text-[11px] text-slate-500">Aramex Express</div>
              </div>
              <div className="font-mono text-xs font-extrabold text-emerald-700">
                {activeConv.orderTotal}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Meta Approved Template Quick Picker Modal */}
      {templateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-[28px] border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="text-base font-extrabold text-slate-950">
                {isAr ? "إرسال قالب معتمد من Meta" : "Insert Meta-Approved Template"}
              </h2>
              <button
                type="button"
                onClick={() => setTemplateModalOpen(false)}
                className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-2.5">
              {[
                {
                  name: "order_shipped_express_v2",
                  text: isAr
                    ? "أهلاً {{1}}! تم شحن طلبك رقم {{2}} بنجاح عبر أرامكس."
                    : "Hi {{1}}! Your order {{2}} has been shipped via Aramex.",
                },
                {
                  name: "cart_reminder_checkout",
                  text: isAr
                    ? "مرحباً {{1}}، ما زالت سلتك محفوظة! استخدم كود VIP15 لإتمام الطلب."
                    : "Hi {{1}}, your cart is waiting! Use VIP15 to complete checkout.",
                },
                {
                  name: "payment_link_invoice",
                  text: isAr
                    ? "تفضل رابط السداد السريع لفاتورتك رقم {{2}} عبر مدى أو Apple Pay."
                    : "Here is your instant payment link for invoice {{2}}.",
                },
              ].map((tpl) => (
                <button
                  key={tpl.name}
                  type="button"
                  onClick={() => {
                    setReplyText(
                      tpl.text
                        .replace("{{1}}", activeConv.name)
                        .replace("{{2}}", activeConv.orderId)
                    );
                    setInternalNote(false);
                    setTemplateModalOpen(false);
                  }}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 text-start transition hover:border-emerald-400 hover:bg-emerald-50/60 cursor-pointer"
                >
                  <div className="font-mono text-[11px] font-bold text-emerald-700">
                    {tpl.name}
                  </div>
                  <div className="mt-1 text-xs text-slate-700">{tpl.text}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
