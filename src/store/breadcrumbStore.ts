import { create } from "zustand";

interface Breadcrumb {
  label: string;
  link: string;
}

const initialBreadcrumbs: Breadcrumb[] = [
  {
    label: "หน้าแรก",
    link: "/",
  },
];
interface BreadcrumbState {
  breadcrumbs: Breadcrumb[];
  pushBreadcrumb: (breadcrumb: Breadcrumb) => void;
  resetBreadcrumbs: () => void;
}
 export const useBreadcrumbStore = create<BreadcrumbState>((set) => ({
  breadcrumbs: initialBreadcrumbs,
  pushBreadcrumb: (breadcrumb: Breadcrumb) =>
  set((state) => ({
    breadcrumbs: [...state.breadcrumbs, breadcrumb] // ต่อท้ายเสมอ
  })),
  resetBreadcrumbs: () => set({ breadcrumbs: initialBreadcrumbs }),
}));
