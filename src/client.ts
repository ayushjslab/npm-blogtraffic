import axios from "axios";

export class BlogTrafficClient {
  private _key: string;
  private _secret: string;
  private _axios: ReturnType<typeof axios.create>;
  private _baseUrl: string;

  constructor(
    apiKey: string,
    secretKey: string,
    baseUrl: string = "https://blogtraffic.vercel.app"
  ) {
    if (!apiKey) {
      throw new Error("BlogTraffic API key must be provided");
    }

    if (!secretKey) {
      throw new Error("BlogTraffic secret key must be provided");
    }

    this._key = apiKey;
    this._secret = secretKey;
    this._baseUrl = baseUrl;

    this._axios = axios.create({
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
    const { data } = await this._axios.get(
      "/api/external/get-blogs/all",
      { params: { page, limit } }
    );
    return data;
  }

  async getBlogById(blogId: string) {
    if (!blogId) throw new Error("blogId is required");

    const { data } = await this._axios.get(
      "/api/external/get-blogs/by-id",
      { params: { blogId } }
    );
    return data;
  }

  async getBlogBySlug(slug: string) {
    if (!slug) throw new Error("slug is required");

    const { data } = await this._axios.get(
      "/api/external/get-blogs/by-slug",
      { params: { slug } }
    );
    return data;
  }

  async getBlogsByKeyword(keyword: string, page = 1, limit = 10) {
    if (!keyword) throw new Error("keyword is required");

    const { data } = await this._axios.get(
      "/api/external/get-blogs/by-keyword",
      { params: { keyword, page, limit } }
    );
    return data;
  }
}
