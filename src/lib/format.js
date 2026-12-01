export function formatRupiah(amount) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount || 0);
}

export function getProgressPercent(current, target) {
  if (!target || target <= 0) return 0;
  return Math.min(100, Math.round(((current || 0) / target) * 100));
}

export const STAGE_META = {
  petisi: {
    label: "Tahap Petisi",
    badgeClass: "bg-blue-50 text-blue-700 border border-blue-200",
    barClass: "bg-blue-500",
    description: "Mengumpulkan validasi suara publik sebelum urun dana dibuka.",
  },
  urun_dana: {
    label: "Tahap Urun Dana",
    badgeClass: "bg-orange-50 text-orange-700 border border-orange-200",
    barClass: "bg-orange-500",
    description: "Lolos petisi! Kini terbuka untuk dukungan pendanaan bersama.",
  },
  terdanai: {
    label: "Terdanai",
    badgeClass: "bg-green-50 text-green-700 border border-green-200",
    barClass: "bg-green-500",
    description: "Target pendanaan telah tercapai dan siap direalisasikan.",
  },
};

export const CATEGORY_META = {
  iklim: {
    label: "Iklim & Sumber Daya",
    chipClass: "bg-green-50 text-green-700",
  },
  ekonomi: {
    label: "Ekonomi Inklusif",
    chipClass: "bg-yellow-50 text-yellow-800",
  },
  digital: {
    label: "Digital Aman",
    chipClass: "bg-blue-50 text-blue-700",
  },
};
