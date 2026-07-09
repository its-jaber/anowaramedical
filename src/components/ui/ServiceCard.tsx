"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Icon from "./Icon";
import type { ServiceDetail } from "@/lib/business";

export default function ServiceCard({ service }: { service: ServiceDetail }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="group h-full rounded-xl border border-ink-100 bg-white p-6 shadow-card hover:border-primary-300 hover:shadow-lifted transition-[border-color,box-shadow] duration-200"
    >
      <Link href={`/services/${service.slug}`} className="flex h-full flex-col focus:outline-none">
        <span className="flex h-11 w-11 items-center justify-center rounded-md bg-primary-50 text-primary-700 group-hover:bg-primary-700 group-hover:text-white transition-colors duration-200">
          <Icon name={service.icon} size={22} />
        </span>
        <h3 className="mt-4 text-lg font-semibold text-ink-900 font-serif">
          {service.shortName ?? service.name}
        </h3>
        <p className="mt-2 text-sm text-ink-600 leading-relaxed flex-1">{service.summary}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary-700">
          Learn more
          <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
        </span>
      </Link>
    </motion.div>
  );
}
