"use client";

import Image from "next/image";
import Link from "next/link";
import { BlogPost } from "@/lib/blogData";

interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <Link
      href={post.slug}
      className="group flex flex-col rounded-3xl overflow-hidden border border-warm-sand/60 bg-white shadow-sm hover:shadow-xl transition-all duration-500"
    >
      {/* Image */}
      <div className="relative w-full aspect-[4/3] overflow-hidden">
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-7 md:p-8">
        <span className="text-sunset-gold font-bold text-[11px] tracking-[0.25em] uppercase mb-4">
          {post.category}
        </span>
        <h3 className="text-2xl font-extrabold text-deep-charcoal mb-3 leading-tight group-hover:text-sunset-gold transition-colors duration-300">
          {post.title}
        </h3>
        <p className="text-safari-brown/80 font-medium leading-relaxed mb-8 flex-1">
          {post.description}
        </p>

        <span className="inline-flex items-center gap-3 text-deep-charcoal font-black text-xs tracking-[0.2em] uppercase">
          Read Guide
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-transform duration-300 group-hover:translate-x-1"
          >
            <path d="M5 12H19M19 12L12 5M19 12L12 19" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
