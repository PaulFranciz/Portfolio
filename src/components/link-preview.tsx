"use client";

import { useState } from "react";

interface LinkPreviewProps {
    href: string;
    children: React.ReactNode;
    className?: string;
}

export default function LinkPreview({ href, children, className }: LinkPreviewProps) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <span className="relative inline-block">
            <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                {children}
            </a>

            {/* Twitter-style preview card */}
            {isHovered && (
                <div className="absolute z-50 left-1/2 -translate-x-1/2 bottom-full mb-3 w-72 animate-in fade-in zoom-in-95 duration-200">
                    <div className="bg-white dark:bg-zinc-900 rounded-xl shadow-xl border border-zinc-200 dark:border-zinc-700 overflow-hidden">
                        {/* Preview Image */}
                        <div className="relative h-32">
                            <div className="absolute inset-0 overflow-hidden rounded-t-xl">
                                <img
                                    src="/Creative Media Buyer.webp"
                                    alt="Creative Media Buyer Banner"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <img
                                src="/Paul-F.jpeg"
                                alt="Paul Francis"
                                className="absolute -bottom-8 left-4 w-16 h-16 rounded-full border-4 border-white dark:border-zinc-900 object-cover z-10"
                            />
                        </div>

                        {/* Content */}
                        <div className="pt-10 pb-4 px-4">
                            <h4 className="font-semibold text-zinc-900 dark:text-zinc-100 text-sm">
                                Paul Francis
                            </h4>
                            <p className="text-xs text-muted-foreground mt-0.5">
                                @paulfranciz
                            </p>
                            <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-2 line-clamp-2">
                                Creative Media Buyer and Digital Strategist. Focused on crafting high-performance ad campaigns and driving measurable results.
                            </p>
                            <p className="text-xs text-muted-foreground mt-2">
                                media.paulfranciz.com
                            </p>
                        </div>
                    </div>

                    {/* Arrow */}
                    <div className="absolute left-1/2 -translate-x-1/2 -bottom-2 w-3 h-3 bg-white dark:bg-zinc-900 border-r border-b border-zinc-200 dark:border-zinc-700 rotate-45" />
                </div>
            )}
        </span>
    );
}
