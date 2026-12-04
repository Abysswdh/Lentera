"use client";

import Link from "next/link";
import AuthModal from "@/components/AuthModal";

export default function CreateCampaignModal({
  trigger,
  triggerClassName = "",
  triggerLabel = "Mulai Petisi",
  isLoggedIn = true,
  onTriggerClick,
}) {
  if (!isLoggedIn) {
    return (
      <AuthModal
        nextPath="/buat"
        trigger={trigger || triggerLabel}
        triggerClassName={triggerClassName}
        onTriggerClick={onTriggerClick}
      />
    );
  }

  return (
    <Link
      href="/buat"
      onClick={() => onTriggerClick?.()}
      className={triggerClassName}
    >
      {trigger || triggerLabel}
    </Link>
  );
}
