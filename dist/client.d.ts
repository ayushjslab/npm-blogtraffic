import { CompressedIndex, ArticleIndex, Article } from './types';
export declare class BlogTrafficClient {
    private _key;
    private _axios;
    private _baseUrl;
    constructor(key: string, baseUrl?: string);
    private _generateSlug;
    _decompressIndex(short: CompressedIndex): ArticleIndex;
    private _fetchIndex;
    private _fetchArticle;
    /**
     * Get paginated list of articles
     */
    getArticles(page?: number, limit?: number): Promise<{
        articles: ArticleIndex[];
        total: number;
        page: number;
        limit: number;
    }>;
    /**
     * Get articles filtered by category slug
     */
    getCategoryArticles(slug: string, page?: number, limit?: number): Promise<{
        articles: ArticleIndex[];
        total: number;
        page: number;
        limit: number;
    }>;
    /**
     * Get articles filtered by tag slug
     */
    getTagArticles(slug: string, page?: number, limit?: number): Promise<{
        articles: ArticleIndex[];
        total: number;
        page: number;
        limit: number;
    }>;
    /**
     * Get full article content by slug
     */
    getArticle(slug: string): Promise<Article | null>;
}
//# sourceMappingURL=client.d.ts.map