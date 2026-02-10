export declare class BlogTrafficClient {
    private _key;
    private _secret;
    private _axios;
    private _baseUrl;
    constructor(apiKey: string, secretKey: string, baseUrl?: string);
    getAllBlogs(page?: number, limit?: number): Promise<unknown>;
    getBlogById(blogId: string): Promise<unknown>;
    getBlogBySlug(slug: string): Promise<unknown>;
    getBlogsByKeyword(keyword: string, page?: number, limit?: number): Promise<unknown>;
}
//# sourceMappingURL=client.d.ts.map