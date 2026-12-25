"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { GlassCard } from "@/components/ui/glass-card";
import { Icon } from "@/components/ui/icon";
import { Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/cn";
import { csrfHeaders } from "@/lib/security/csrf-client";

export function AdminEmailComposer({ onClose }: { onClose: () => void }) {
  const [emailType, setEmailType] = useState<
    "offer-letter" | "project-assignment" | "completion" | "payment-reminder" | "payment-verified"
  >("offer-letter");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [recipientName, setRecipientName] = useState("");
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const fieldsByType: Record<
    string,
    {
      key: string;
      label: string;
      type: "text" | "email" | "textarea" | "date";
      required?: boolean;
    }[]
  > = {
    "offer-letter": [
      { key: "internshipTitle", label: "Internship Title", type: "text", required: true },
      { key: "startDate", label: "Start Date", type: "date", required: true },
      { key: "endDate", label: "End Date", type: "date", required: true },
      { key: "stipend", label: "Stipend", type: "text", required: true },
      { key: "mentorName", label: "Mentor Name", type: "text" },
      { key: "dashboardUrl", label: "Onboarding URL", type: "text" },
    ],
    "project-assignment": [
      { key: "projectTitle", label: "Project Title", type: "text", required: true },
      { key: "projectDescription", label: "Project Description", type: "textarea", required: true },
      { key: "mentorName", label: "Mentor Name", type: "text", required: true },
      { key: "startDate", label: "Start Date", type: "date", required: true },
      { key: "endDate", label: "End Date", type: "date", required: true },
    ],
    completion: [
      { key: "certificateNumber", label: "Certificate Number", type: "text", required: true },
      { key: "verificationHash", label: "Verification Hash", type: "text", required: true },
      { key: "verificationUrl", label: "Verification URL", type: "text", required: true },
      { key: "projectTitle", label: "Project Title", type: "text" },
    ],
    "payment-reminder": [
      { key: "stipend", label: "Stipend Amount", type: "text", required: true },
      { key: "startDate", label: "Period Start", type: "date", required: true },
      { key: "endDate", label: "Period End", type: "date", required: true },
      { key: "dashboardUrl", label: "Payment Portal URL", type: "text" },
    ],
    "payment-verified": [
      { key: "stipend", label: "Stipend Amount", type: "text", required: true },
      { key: "verificationHash", label: "Transaction ID", type: "text", required: true },
    ],
  };

  const currentFields = fieldsByType[emailType] || [];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("/api/admin/emails", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...csrfHeaders() },
        body: JSON.stringify({
          type: emailType,
          recipientEmail,
          recipientName,
          data: formData,
        }),
      });

      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(result.error || "Failed to send email");
      }

      setStatus("success");
      setTimeout(() => {
        setStatus("idle");
        onClose();
      }, 2000);
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Failed to send email");
    }
  };

  return (
    <GlassCard variant="raised" intensity="strong" className="mx-auto w-full max-w-2xl p-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="t-h5 text-foreground">Compose Admin Email</h2>
        <Button variant="ghost" size="icon-sm" onClick={onClose}>
          <Icon icon={AlertCircle} size="sm" />
        </Button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Select
          value={emailType}
          onChange={(e) => {
            setEmailType(e.target.value as typeof emailType);
          }}
          options={[
            { value: "offer-letter", label: "Offer Letter" },
            { value: "project-assignment", label: "Project Assignment" },
            { value: "completion", label: "Completion Certificate" },
            { value: "payment-reminder", label: "Payment Reminder" },
            { value: "payment-verified", label: "Payment Verified" },
          ]}
          className="w-full"
        />

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="Recipient Email"
            type="email"
            value={recipientEmail}
            onChange={(e) => {
              setRecipientEmail(e.target.value);
            }}
            placeholder="intern@example.com"
            required
          />
          <Input
            label="Recipient Name"
            value={recipientName}
            onChange={(e) => {
              setRecipientName(e.target.value);
            }}
            placeholder="Alex Johnson"
          />
        </div>

        <div className="border-border space-y-3 border-t pt-4">
          <h3 className="t-h6 text-foreground">Template Data</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {currentFields.map((field) => (
              <div key={field.key} className={cn(field.type === "textarea" && "sm:col-span-2")}>
                {field.type === "textarea" ? (
                  <Textarea
                    label={field.label}
                    value={formData[field.key] || ""}
                    onChange={(e) => {
                      setFormData({ ...formData, [field.key]: e.target.value });
                    }}
                    placeholder={field.label}
                    required={field.required}
                    rows={3}
                  />
                ) : (
                  <Input
                    label={field.label}
                    type={field.type}
                    value={formData[field.key] || ""}
                    onChange={(e) => {
                      setFormData({ ...formData, [field.key]: e.target.value });
                    }}
                    placeholder={field.label}
                    required={field.required}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {status === "error" && (
          <div className="border-danger/30 bg-danger/10 text-danger flex items-center gap-2 rounded-xl border p-3 text-sm">
            <Icon icon={AlertCircle} size="sm" />
            <span>{errorMessage}</span>
          </div>
        )}

        {status === "success" && (
          <div className="border-success/30 bg-success/10 text-success flex items-center gap-2 rounded-xl border p-3 text-sm">
            <Icon icon={CheckCircle2} size="sm" />
            <span>Email sent successfully!</span>
          </div>
        )}

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="ghost" onClick={onClose} disabled={status === "sending"}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" disabled={status === "sending"}>
            {status === "sending" ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Icon icon={Send} size="sm" mr-2 />
                Send Email
              </>
            )}
          </Button>
        </div>
      </form>
    </GlassCard>
  );
}
