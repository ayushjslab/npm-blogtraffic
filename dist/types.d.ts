export type BlogTrafficEvent = 'onPublish' | 'onUpdate' | 'onDelete';
export interface BlogPayload {
    blogId: string;
    title: string;
    slug: string;
    content: string;
    status: string;
    seoTitle?: string;
    seoDescription?: string;
    keywords?: {
        name: string;
        volume: number;
    }[];
    thumbnail?: string;
    websiteId?: string;
    websiteUrl?: string;
    publishedAt?: string;
    updatedAt?: string;
}
export interface WebhookConfig {
    secret: string;
    apiToken?: string;
    onPublish?: (payload: BlogPayload) => Promise<void> | void;
    onUpdate?: (payload: BlogPayload) => Promise<void> | void;
    onDelete?: (payload: BlogPayload) => Promise<void> | void;
}
export interface WebhookResponse {
    status: number;
    message: string;
}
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
    keywords?: {
        name: string;
        volume: number;
    }[];
}
export interface CompressedIndex {
    _id: string;
    s: string;
    t: string;
    i?: string;
    d?: string;
    p: boolean;
    cr: string;
    up: string;
    c?: {
        t: string;
        s?: string;
    };
    tg?: {
        t: string;
        s?: string;
    }[];
}
//# sourceMappingURL=types.d.ts.map