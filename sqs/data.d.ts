export declare class AsyncDataSQS<T> {
    meta: {
        originApplication: string;
        accion?: string;
    };
    data: {
        headers: any;
        body: T;
    };
    toString(): string;
}
