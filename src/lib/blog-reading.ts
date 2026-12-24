type IdentifiedArticle = { id: string; slug?: string | null };

/** The public blog API already returns published articles in archive order. */
export function getArticleNeighbors<T extends IdentifiedArticle>(posts: readonly T[], slug: string) {
    const index = posts.findIndex((post) => post.slug === slug || post.id === slug);
    if (index < 0) return { post: null, previous: null, next: null };
    return {
        post: posts[index],
        previous: posts[index - 1] ?? null,
        next: posts[index + 1] ?? null,
    };
}

export function articleHref(post: IdentifiedArticle): string {
    return `/blog/${encodeURIComponent(post.slug || post.id)}`;
}

export type ShareResult = "shared" | "copied" | "cancelled" | "manual";

type ShareBrowser = Pick<Navigator, "share" | "clipboard">;

export async function shareArticle(browser: Partial<ShareBrowser>, data: { title: string; url: string }): Promise<ShareResult> {
    if (typeof browser.share === "function") {
        try {
            await browser.share(data);
            return "shared";
        } catch (error) {
            // Dismissing the system share sheet is not an error or consent to copy.
            if (typeof error === "object" && error !== null && "name" in error && error.name === "AbortError") {
                return "cancelled";
            }
        }
    }

    try {
        if (browser.clipboard && typeof browser.clipboard.writeText === "function") {
            await browser.clipboard.writeText(data.url);
            return "copied";
        }
    } catch {
        // Clipboard permissions vary by browser; expose the URL for manual copying.
    }
    return "manual";
}
