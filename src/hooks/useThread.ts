"use client";

import { useThreadStore } from "@/store/threadStore";

export default function useThread() {
    const { threads, setThreads } = useThreadStore();
    return { threads, setThreads };
}