"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BlogTrafficClient = void 0;
const axios_1 = __importDefault(require("axios"));
class BlogTrafficClient {
    constructor(apiKey, secretKey, baseUrl = "https://blogtraffic.vercel.app") {
        if (!apiKey) {
            throw new Error("BlogTraffic API key must be provided");
        }
        if (!secretKey) {
            throw new Error("BlogTraffic secret key must be provided");
        }
        this._key = apiKey;
        this._secret = secretKey;
        this._baseUrl = baseUrl;
        this._axios = axios_1.default.create({
            baseURL: baseUrl,
            headers: {
                Authorization: `Bearer ${apiKey}`,
                "X-API-Secret": secretKey,
                "Content-Type": "application/json",
            },
            timeout: 10000,
        });
    }
    async getAllBlogs(page = 1, limit = 10) {
        const { data } = await this._axios.get("/api/external/get-blogs/all", { params: { page, limit } });
        return data;
    }
    async getBlogById(blogId) {
        if (!blogId)
            throw new Error("blogId is required");
        const { data } = await this._axios.get("/api/external/get-blogs/by-id", { params: { blogId } });
        return data;
    }
    async getBlogBySlug(slug) {
        if (!slug)
            throw new Error("slug is required");
        const { data } = await this._axios.get("/api/external/get-blogs/by-slug", { params: { slug } });
        return data;
    }
    async getBlogsByKeyword(keyword, page = 1, limit = 10) {
        if (!keyword)
            throw new Error("keyword is required");
        const { data } = await this._axios.get("/api/external/get-blogs/by-keyword", { params: { keyword, page, limit } });
        return data;
    }
}
exports.BlogTrafficClient = BlogTrafficClient;
//# sourceMappingURL=client.js.map