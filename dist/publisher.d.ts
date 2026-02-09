import { BlogPayload, BlogTrafficEvent } from './types';
export interface PublisherConfig {
    secret: string;
    apiToken?: string;
    baseUrl?: string;
}
export declare class BlogTrafficPublisher {
    private secret;
    private apiToken?;
    constructor(config: PublisherConfig);
    /**
     * Send a signed webhook to a target URL
     */
    sendWebhook(targetUrl: string, event: BlogTrafficEvent, payload: BlogPayload): Promise<{
        success: boolean;
        status: number;
        data: unknown;
        message?: undefined;
        error?: undefined;
    } | {
        success: boolean;
        status: any;
        message: any;
        error: any;
        data?: undefined;
    }>;
}
//# sourceMappingURL=publisher.d.ts.map