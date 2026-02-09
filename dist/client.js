"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BlogTrafficClient = void 0;
const axios_1 = __importDefault(require("axios"));
const slugify_1 = __importDefault(require("slugify"));
const transliteration_1 = require("transliteration");
class BlogTrafficClient {
    constructor(key, baseUrl = 'https://cdn.blogtraffic.io') {
        if (!key) {
            throw new Error('BlogTraffic API key (Node ID) must be provided.');
        }
        this._key = key;
        this._baseUrl = baseUrl;
        this._axios = axios_1.default.create({
            baseURL: baseUrl,
        });
    }
    _generateSlug(text) {
        return (0, slugify_1.default)((0, transliteration_1.transliterate)(text), { lower: true, strict: true });
    }
    _decompressIndex(short) {
        return {
            _id: short._id,
            slug: short.s,
            title: short.t,
            featuredImage: short.i,
            metaDescription: short.d,
            published: short.p,
            createdAt: short.cr,
            updatedAt: short.up,
            category: short.c
                ? {
                    title: short.c.t,
                    slug: short.c.s || this._generateSlug(short.c.t),
                }
                : null,
            tags: (short.tg || []).map((i) => ({
                title: i.t,
                slug: i.s || this._generateSlug(i.t),
            })),
        };
    }
    async _fetchIndex() {
        try {
            const { data } = await this._axios.get(`/${this._key}/system/base.json`);
            return data
                .map((i) => this._decompressIndex(i))
                .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        }
        catch (error) {
            console.error('[BlogTraffic Client] Failed to fetch index:', error);
            return [];
        }
    }
    async _fetchArticle(_id) {
        try {
            const { data } = await this._axios.get(`/${this._key}/blog/${_id}.json`);
            return data;
        }
        catch (error) {
            console.error(`[BlogTraffic Client] Failed to fetch article ${_id}:`, error);
            return null;
        }
    }
    /**
     * Get paginated list of articles
     */
    async getArticles(page = 1, limit = 10) {
        const base = await this._fetchIndex();
        const start = (page - 1) * limit;
        const end = start + limit;
        return {
            articles: base.slice(start, end),
            total: base.length,
            page,
            limit,
        };
    }
    /**
     * Get articles filtered by category slug
     */
    async getCategoryArticles(slug, page = 1, limit = 10) {
        const base = await this._fetchIndex();
        const filtered = base
            .filter((i) => i.category?.slug === slug)
            .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        const start = (page - 1) * limit;
        const end = start + limit;
        return {
            articles: filtered.slice(start, end),
            total: filtered.length,
            page,
            limit,
        };
    }
    /**
     * Get articles filtered by tag slug
     */
    async getTagArticles(slug, page = 1, limit = 10) {
        const base = await this._fetchIndex();
        const filtered = base
            .filter((i) => i.tags.some((item) => item?.slug === slug))
            .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
        const start = (page - 1) * limit;
        const end = start + limit;
        return {
            articles: filtered.slice(start, end),
            total: filtered.length,
            page,
            limit,
        };
    }
    /**
     * Get full article content by slug
     */
    async getArticle(slug) {
        try {
            const base = await this._fetchIndex();
            const record = base.find((item) => item.slug === slug);
            if (!record)
                return null;
            return await this._fetchArticle(record._id);
        }
        catch {
            return null;
        }
    }
}
exports.BlogTrafficClient = BlogTrafficClient;
//# sourceMappingURL=client.js.map