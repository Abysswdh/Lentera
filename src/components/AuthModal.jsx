"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import AuthForm from "@/components/AuthForm";
import AuthVisualPanel from "@/components/AuthVisualPanel";

export default function AuthModal({
  triggerLabel = "Masuk",
  trigger,
  triggerClassName = "",
  nextPath,
  onTriggerClick,
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const effectiveNextPath = nextPath || pathname || "/";

  function handleOpenChange(nextOpen) {
    setOpen(nextOpen);
    if (nextOpen) {
      onTriggerClick?.();
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Trigger asChild>
        <button type="button" className={triggerClassName}>
          {trigger || triggerLabel}
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-neutral-950/65 backdrop-blur-xs data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 duration-200" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 grid max-h-[92vh] w-[calc(100%-2rem)] max-w-4xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-xl border border-neutral-200 bg-white p-0 shadow-2xl outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 duration-200 md:min-h-[540px] md:grid-cols-12">
          <Dialog.Title className="sr-only">Masuk ke Lentera</Dialog.Title>
          <Dialog.Description className="sr-only">
            Masuk atau buat akun Lentera menggunakan Google atau email.
          </Dialog.Description>

          {/* Left Editorial Slideshow Column */}
          <AuthVisualPanel
            headlineSize="modal"
            className="hidden p-9 md:col-span-5 md:flex md:flex-col md:justify-between"
          />

          {/* Right Form Column */}
          <div className="relative p-8 sm:p-10 md:col-span-7 md:flex md:items-center md:justify-center">
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Tutup"
                className="absolute right-5 top-5 rounded-lg p-1.5 text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-950"
              >
                <X className="h-4 w-4" />
              </button>
            </Dialog.Close>

            <div className="w-full max-w-sm">
              <AuthForm
                nextPath={effectiveNextPath}
                onSuccess={() => {
                  setOpen(false);
                  router.refresh();
                }}
              />
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
