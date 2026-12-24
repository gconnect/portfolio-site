const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
];

export function isArchiveMonth(value: unknown): value is string {
    return typeof value === "string" && /^[0-9]{4}-(0[1-9]|1[0-2])$/.test(value) && !value.startsWith("0000-");
}

/** Archive placement is editorial metadata, never a publication timestamp. */
export function formatArchiveMonth(value: unknown): string | null {
    return isArchiveMonth(value) ? `${monthNames[Number(value.slice(5, 7)) - 1]} ${value.slice(0, 4)}` : null;
}

type ArticleDate = {
    archive_month?: unknown;
    published_at?: string;
    created_at?: string;
};

function timestamp(post: ArticleDate): number {
    const value = Date.parse(post.published_at || post.created_at || "");
    return Number.isFinite(value) ? value : -Infinity;
}

function archiveSortKey(post: ArticleDate): string {
    if (isArchiveMonth(post.archive_month)) return post.archive_month;
    const date = timestamp(post);
    return Number.isFinite(date) ? new Date(date).toISOString().slice(0, 7) : "";
}

/** Most recent archive month first; older posts use actual publication month. */
export function compareBlogArchive(a: ArticleDate, b: ArticleDate): number {
    const monthOrder = archiveSortKey(b).localeCompare(archiveSortKey(a));
    if (monthOrder) return monthOrder;
    const first = timestamp(a), second = timestamp(b);
    return first === second ? 0 : second > first ? 1 : -1;
}
