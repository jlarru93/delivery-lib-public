import { Document, FilterQuery, Model, UpdateQuery, UpdateWriteOpResult } from 'mongoose';
export declare abstract class EntityRepository<T extends Document> {
    protected readonly entityModel: Model<T>;
    constructor(entityModel: Model<T>);
    findOne(entityFilterQuery: FilterQuery<T>, projection?: Record<string, unknown>): Promise<T | null>;
    find(entityFilterQuery?: FilterQuery<T>, projection?: Record<string, unknown>): Promise<T[] | null>;
    create(createEntityData: unknown): Promise<import("mongoose").HydratedDocument<T, {}, unknown>>;
    findOneAndUpdate(entityFilterQuery: FilterQuery<T>, updateEntityData: UpdateQuery<unknown>): Promise<T | null>;
    updateMany(entityFilterQuery: FilterQuery<T>, updateEntityData: UpdateQuery<unknown>): Promise<UpdateWriteOpResult>;
    updateOne(entityFilterQuery: FilterQuery<T>, updateEntityData: UpdateQuery<unknown>): Promise<UpdateWriteOpResult>;
    deleteMany(entityFilterQuery: FilterQuery<T>): Promise<boolean>;
    deleteOne(entityFilterQuery: FilterQuery<T>): Promise<boolean>;
}
