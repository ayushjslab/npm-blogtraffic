import axios from 'axios';
import slugify from 'slugify';
import { transliterate } from 'transliteration';
import {
    CompressedIndex,
    ArticleIndex,
    Article,
    Category,
    Tag
} from './types';

export class BlogTrafficClient {
    private _key: string;
    private _axios: any;
    private _baseUrl: string;

    constructor(key: string, baseUrl: string = 'https://cdn.blogtraffic.io') {
        if (!key) {
            throw new Error('BlogTraffic API key (Node ID) must be provided.');
        }
        this._key = key;
        this._baseUrl = baseUrl;
        this._axios = axios.create({
            baseURL: baseUrl,
        });
    }

    private _generateSlug(text: string): string {
        return slugify(transliterate(text), { lower: true, strict: true });
    }

    public _decompressIndex(short: CompressedIndex): ArticleIndex {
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

    private async _fetchIndex(): Promise<ArticleIndex[]> {
        try {
            const { data } = await this._axios.get(`/${this._key}/system/base.json`);
            return data
                .map((i: CompressedIndex) => this._decompressIndex(i))
                .sort((a: ArticleIndex, b: ArticleIndex) => b.createdAt.localeCompare(a.createdAt));
        } catch (error) {
            console.error('[BlogTraffic Client] Failed to fetch index:', error);
            return [];
        }
    }

    private async _fetchArticle(_id: string): Promise<Article | null> {
        try {
            const { data } = await this._axios.get(`/${this._key}/blog/${_id}.json`);
            return data;
        } catch (error) {
            console.error(`[BlogTraffic Client] Failed to fetch article ${_id}:`, error);
            return null;
        }
    }

    /**
     * Get paginated list of articles
     */
    async getArticles(page: number = 1, limit: number = 10) {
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
    async getCategoryArticles(slug: string, page: number = 1, limit: number = 10) {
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
    async getTagArticles(slug: string, page: number = 1, limit: number = 10) {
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
    async getArticle(slug: string): Promise<Article | null> {
        try {
            const base = await this._fetchIndex();
            const record = base.find((item) => item.slug === slug);
            if (!record) return null;

            return await this._fetchArticle(record._id);
        } catch {
            return null;
        }
    }
}
