export type BlogTrafficEvent = 'onPublish' | 'onUpdate' | 'onDelete';

export interface BlogPayload {
    blogId: string;
    title: string;
    slug: string;
    content: string;
    status: string;
    seoTitle?: string;
    seoDescription?: string;
    keywords?: { name: string; volume: number }[];
    thumbnail?: string;
    websiteId?: string;
    websiteUrl?: string;
    publishedAt?: string;
    updatedAt?: string;
}

export interface WebhookConfig {
    secret: string;
    apiToken?: string; // Optional Bearer token validation
    onPublish?: (payload: BlogPayload) => Promise<void> | void;
    onUpdate?: (payload: BlogPayload) => Promise<void> | void;
    onDelete?: (payload: BlogPayload) => Promise<void> | void;
}

export interface WebhookResponse {
    status: number;
    message: string;
}

// --- Client Types ---

export interface Category {
    title: string;
    slug: string;
}

export interface Tag {
    title: string;
    slug: string;
}

export interface ArticleIndex {
    _id: string;
    slug: string;
    title: string;
    featuredImage?: string;
    metaDescription?: string;
    published: boolean;
    createdAt: string;
    updatedAt: string;
    category: Category | null;
    tags: Tag[];
}

export interface Article extends ArticleIndex {
    content: string;
    seoTitle?: string;
    seoDescription?: string;
    keywords?: { name: string; volume: number }[];
}

// Compressed types (for the system index)
export interface CompressedIndex {
    _id: string;
    s: string;  // slug
    t: string;  // title
    i?: string; // image
    d?: string; // description
    p: boolean; // published
    cr: string; // createdAt
    up: string; // updatedAt
    c?: {       // category
        t: string;
        s?: string;
    };
    tg?: {      // tags
        t: string;
        s?: string;
    }[];
}
