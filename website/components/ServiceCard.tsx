'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

type ServiceCardProps = {
  title: string;
  description: string;
  bulletPoints: string[];
  icon: ReactNode;
  accent: string;
};

export default function ServiceCard({
  title,
  description,
  bulletPoints,
  icon,
  accent,
}: ServiceCardProps) {
  return (
    <motion.article
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_25px_80px_-40px_rgba(0,0,0,0.9)] dark:bg-white/3"
      whileHover={{ scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
    >
      <div
        className="absolute inset-x-6 top-0 h-[2px] rounded-full"
        style={{ background: accent }}
      />
      <div className="mb-6 flex items-center gap-4">
        <div
          className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-2xl"
          style={{ boxShadow: `0 12px 40px -16px ${accent}` }}
        >
          {icon}
        </div>
        <h3 className="text-2xl font-semibold tracking-tight text-white">{title}</h3>
      </div>
      <p className="mb-6 text-base text-white/70">{description}</p>
      <ul className="flex flex-col gap-3">
        {bulletPoints.map((point) => (
          <li
            key={point}
            className="flex items-center gap-3 text-sm font-medium text-white/80"
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ background: accent }}
            />
            {point}
          </li>
        ))}
      </ul>
      <motion.div
        className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(120% 120% at 50% 10%, ${accent}20 0%, transparent 65%)`,
        }}
      />
    </motion.article>
  );
}
