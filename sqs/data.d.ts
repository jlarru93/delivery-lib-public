export declare class AsyncDataSQS<T> {
    meta: {
        originApplication: string;
        action?: string;
    };
    data: {
        headers: any;
        body: T;
    };
    toString(): string;
}
