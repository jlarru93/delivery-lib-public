export declare class AsyncDataSQS<T> {
    meta: {
        originApplication: string;
        accion?: string;
    };
    data: T;
    toString(): string;
}
