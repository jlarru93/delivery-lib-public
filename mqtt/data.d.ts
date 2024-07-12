export declare class AsyncData<T> {
    meta: {
        originApplication: string;
        accion?: string;
    };
    data: T;
    toString(): string;
}
