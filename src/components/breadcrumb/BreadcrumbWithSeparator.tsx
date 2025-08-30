"use client";

import Link from "next/link";
import { SlashIcon } from "lucide-react";
import { FaHome } from "react-icons/fa";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { useBreadcrumbStore } from "@/store/breadcrumbStore";

 

export default function BreadcrumbWithSeparator() {

  const { breadcrumbs }  = useBreadcrumbStore();
  if (!breadcrumbs || breadcrumbs.length === 0) return null;

  return (
    <div className="max-w-7xl mx-auto p-4">
      <Breadcrumb className="bg-accent dark:bg-[#2c2a48] p-3 rounded-md">
        <BreadcrumbList>
          {breadcrumbs.map((item, index) => (
            <BreadcrumbItem key={index}>
              {index === 0 ? (
                <>
                  <BreadcrumbLink asChild>
                    <Link href={item.link} className="flex items-center">
                      <FaHome className="mr-1" />
                      {item.label}
                    </Link>
                  </BreadcrumbLink>
                  {breadcrumbs.length > 1 && (
                    <BreadcrumbSeparator>
                      <SlashIcon />
                    </BreadcrumbSeparator>
                  )}
                </>
              ) : index !== breadcrumbs.length - 1 ? (
                <>
                  <BreadcrumbLink asChild>
                    <Link href={item.link}>{item.label}</Link>
                  </BreadcrumbLink>
                  <BreadcrumbSeparator>
                    <SlashIcon />
                  </BreadcrumbSeparator>
                </>
              ) : (
                <BreadcrumbPage>{item.label}</BreadcrumbPage>
              )}
            </BreadcrumbItem>
          ))}
        </BreadcrumbList>
      </Breadcrumb>
    </div>
  );
}
