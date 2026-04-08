export declare class AppError extends Error {
    readonly statusCode: number;
    readonly code: string;
    constructor(statusCode: number, code: string, message: string);
}
export declare function sleep(ms: number): Promise<void>;
export declare function retry<T>(fn: () => Promise<T>, retries?: number, delayMs?: number): Promise<T>;
export declare function parseRomanianDate(input: string): Date | null;
export declare function formatRomanianDate(date: Date): string;
export declare function slugify(text: string): string;
export declare function clamp(value: number, min: number, max: number): number;
//# sourceMappingURL=index.d.ts.map