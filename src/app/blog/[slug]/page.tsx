"use client";

import { useEffect, useState, use } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Calendar, ArrowLeft, ArrowRight, Loader2, Share2, User } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import styles from "./article.module.css";
import { formatArchiveMonth } from "@/lib/blog-archive";
import { articleHref, getArticleNeighbors, shareArticle, type ShareResult } from "@/lib/blog-reading";

type BlogPost = {
    id: string;
    slug?: string | null;
    title: string;
    excerpt: string;
    content: string;
    featured_image_url?: string | null;
    published_at?: string;
    created_at: string;
    archive_month?: string | null;
    tags?: string[];
};

export default function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { theme } = useTheme();
    const { slug } = use(params);
    const [posts, setPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState(false);
    const [shareState, setShareState] = useState<{
        slug: string;
        status: ShareResult | "pending";
        url: string;
    } | null>(null);
    const { post, previous, next } = getArticleNeighbors(posts, slug);
    const shareStatus = shareState?.slug === slug ? shareState.status : null;

    useEffect(() => {
        const controller = new AbortController();
        async function fetchPosts() {
            try {
                const response = await fetch("/api/public/blog", { signal: controller.signal });
                if (!response.ok) throw new Error("Failed to load published articles");
                const data: unknown = await response.json();
                if (!Array.isArray(data)) throw new Error("Unexpected blog response");
                if (!controller.signal.aborted) setPosts(data as BlogPost[]);
            } catch (error) {
                if (!controller.signal.aborted) {
                    console.error("Failed to fetch blog posts:", error);
                    setLoadError(true);
                }
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        }
        fetchPosts();
        return () => controller.abort();
    }, []);

    if (loading) {
        return (
            <div className={`min-h-screen flex items-center justify-center ${theme === 'dark' ? 'bg-[#050505]' : 'bg-white'}`}>
                <Loader2 className="w-10 h-10 animate-spin text-[#2ea8ff]" />
            </div>
        );
    }

    if (!post) {
        return (
            <div className={`min-h-screen flex flex-col items-center justify-center p-4 text-center ${theme === 'dark' ? 'bg-[#050505]' : 'bg-white'}`}>
                <h1 className={`text-4xl font-black mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{loadError ? "Article unavailable" : "Post Not Found"}</h1>
                <p className="text-gray-500 mb-8">{loadError ? "The article could not be loaded. Please try again later." : "The article you’re looking for doesn’t exist or has been removed."}</p>
                <Link href="/blog" className="px-8 py-3 bg-[#2ea8ff] text-black font-bold rounded-full">Back to Blog</Link>
            </div>
        );
    }

    const archiveMonth = formatArchiveMonth(post.archive_month);

    async function handleShare() {
        if (!post || shareStatus === "pending") return;
        const url = new URL(articleHref(post), window.location.origin).href;
        setShareState({ slug, status: "pending", url });
        const status = await shareArticle(window.navigator, { title: post.title, url });
        setShareState(current => current?.slug === slug && current.status === "pending"
            ? { slug, status, url }
            : current);
    }

    return (
        <div className={`min-h-screen transition-colors duration-300 ${theme === "dark" ? "bg-[#050505]" : "bg-white"
            }`}>
            <Header />

            <main className="pt-32 pb-24 max-w-4xl mx-auto px-4 sm:px-6">
                {/* Back Link */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="mb-12"
                >
                    <Link href="/blog" className="group inline-flex items-center gap-2 text-gray-500 hover:text-[#2ea8ff] font-bold uppercase text-xs tracking-widest transition-colors">
                        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                        Back to Articles
                    </Link>
                </motion.div>

                {/* Article Header */}
                <header className="mb-12 space-y-8">
                    <div className="flex flex-wrap items-center gap-4">
                        <span className="px-4 py-1.5 bg-blue-600 text-white font-black text-xs uppercase tracking-widest rounded-full">
                            {post.tags?.[0] || 'Article'}
                        </span>
                        <div className="flex items-center gap-2 text-gray-500 font-bold text-xs uppercase tracking-wider">
                            <Calendar size={14} className="text-[#2ea8ff]" />
                            Published {new Date(post.published_at || post.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                        </div>
                        {archiveMonth && (
                            <span className="text-gray-500 font-bold text-xs uppercase tracking-wider">
                                Archive: {archiveMonth}
                            </span>
                        )}
                    </div>

                    <h1 className={`text-4xl sm:text-6xl font-black leading-tight ${theme === "dark" ? "text-white" : "text-gray-900"
                        }`}>
                        {post.title}
                    </h1>

                    <p className={`text-xl sm:text-2xl font-medium italic ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                        {post.excerpt}
                    </p>

                    <div className="flex items-center gap-6 pt-6 border-t border-gray-100 dark:border-gray-800">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-gray-500">
                                <User size={20} />
                            </div>
                            <div>
                                <p className={`text-sm font-black ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Glory Justin</p>
                                <p className="text-xs text-gray-500 font-bold uppercase">Author</p>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Featured Image */}
                {post.featured_image_url && (
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-16 w-full rounded-3xl overflow-hidden shadow-2xl"
                    >
                        <Image
                            src={post.featured_image_url}
                            width={1440}
                            height={810}
                            sizes="(max-width: 640px) calc(100vw - 2rem), (max-width: 896px) calc(100vw - 3rem), 848px"
                            className="block h-auto w-full object-contain"
                            alt={post.title}
                            priority
                        />
                    </motion.div>
                )}

                {/* Article Content */}
                <article
                    className={`${styles.content} mb-24`}
                    dangerouslySetInnerHTML={{ __html: post.content }}
                />

                {/* Article Footer */}
                <footer className="pt-12 border-t border-gray-100 dark:border-gray-800 space-y-8">
                    <div className="flex min-w-0 flex-wrap items-center justify-between gap-6">
                        <div className="flex min-w-0 max-w-full flex-wrap gap-2">
                            {post.tags?.map((tag: string) => (
                                <span key={tag} className="max-w-full px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-500 text-xs font-black uppercase tracking-widest rounded-xl [overflow-wrap:anywhere]">#{tag}</span>
                            ))}
                        </div>
                        <div className="flex flex-wrap items-center gap-3">
                            <button
                                type="button"
                                onClick={handleShare}
                                disabled={shareStatus === "pending"}
                                aria-label="Share article"
                                className={`inline-flex items-center gap-2 px-4 py-3 rounded-full border font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2ea8ff] disabled:opacity-60 ${theme === 'dark' ? 'border-gray-800 hover:bg-gray-800 text-white' : 'border-gray-200 hover:bg-gray-100 text-gray-900'}`}
                            >
                                <Share2 size={20} aria-hidden="true" />
                                Share
                            </button>
                            <span role="status" aria-live="polite" className="text-sm text-gray-500">
                                {shareStatus === "shared" && "Shared."}
                                {shareStatus === "copied" && "Link copied."}
                                {shareStatus === "manual" && "Copy this link manually."}
                                {shareStatus === "pending" && "Opening share options…"}
                            </span>
                        </div>
                        {shareStatus === "manual" && shareState && (
                            <input
                                className="block w-full min-w-0 rounded-xl border border-gray-300 dark:border-gray-700 bg-transparent px-3 py-2 text-sm"
                                aria-label="Article link to copy"
                                value={shareState.url}
                                readOnly
                                onFocus={event => event.currentTarget.select()}
                            />
                        )}
                    </div>

                    {(previous || next) && (
                        <nav aria-label="Article navigation" className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            {previous && (
                                <Link
                                    href={articleHref(previous)}
                                    className={`group min-w-0 flex flex-col gap-2 rounded-2xl border p-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2ea8ff] ${theme === 'dark' ? 'border-gray-800 hover:bg-gray-800 text-white' : 'border-gray-200 hover:bg-gray-50 text-gray-900'}`}
                                >
                                    <span className="inline-flex items-center gap-2 text-sm font-bold text-[#2ea8ff]">
                                        <ArrowLeft size={16} aria-hidden="true" />
                                        Previous article
                                    </span>
                                    <span className="break-words font-bold leading-snug">{previous.title}</span>
                                </Link>
                            )}
                            {next && (
                                <Link
                                    href={articleHref(next)}
                                    className={`group min-w-0 flex flex-col gap-2 rounded-2xl border p-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2ea8ff] sm:col-start-2 ${theme === 'dark' ? 'border-gray-800 hover:bg-gray-800 text-white' : 'border-gray-200 hover:bg-gray-50 text-gray-900'}`}
                                >
                                    <span className="inline-flex items-center gap-2 text-sm font-bold text-[#2ea8ff]">
                                        Next article
                                        <ArrowRight size={16} aria-hidden="true" />
                                    </span>
                                    <span className="break-words font-bold leading-snug">{next.title}</span>
                                </Link>
                            )}
                        </nav>
                    )}

                    <div className={`p-8 rounded-3xl text-center space-y-4 ${theme === 'dark' ? 'bg-[#141414]' : 'bg-gray-50'}`}>
                        <h3 className={`text-2xl font-black ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Enjoyed the article?</h3>
                        <p className="text-gray-500">I share more about protocol engineering and AI on my social media.</p>
                        <div className="flex justify-center gap-4 pt-4">
                            <Link href="/#contact" className="px-8 py-3 bg-[#2ea8ff] text-black font-bold rounded-full hover:scale-105 transition-transform shadow-lg shadow-blue-500/20">Let's Connect</Link>
                        </div>
                    </div>
                </footer>
            </main>

            <Footer />
        </div>
    );
}
