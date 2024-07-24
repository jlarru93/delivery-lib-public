/// <reference types="mongoose/types/aggregate" />
/// <reference types="mongoose/types/callback" />
/// <reference types="mongoose/types/collection" />
/// <reference types="mongoose/types/connection" />
/// <reference types="mongoose/types/cursor" />
/// <reference types="mongoose/types/document" />
/// <reference types="mongoose/types/error" />
/// <reference types="mongoose/types/expressions" />
/// <reference types="mongoose/types/helpers" />
/// <reference types="mongoose/types/middlewares" />
/// <reference types="mongoose/types/indexes" />
/// <reference types="mongoose/types/models" />
/// <reference types="mongoose/types/mongooseoptions" />
/// <reference types="mongoose/types/pipelinestage" />
/// <reference types="mongoose/types/populate" />
/// <reference types="mongoose/types/query" />
/// <reference types="mongoose/types/schemaoptions" />
/// <reference types="mongoose/types/schematypes" />
/// <reference types="mongoose/types/session" />
/// <reference types="mongoose/types/types" />
/// <reference types="mongoose/types/utility" />
/// <reference types="mongoose/types/validation" />
/// <reference types="mongoose/types/virtuals" />
/// <reference types="mongoose/types/inferschematype" />
import { Document, FilterQuery, Model, UpdateQuery, UpdateWriteOpResult } from 'mongoose';
export declare abstract class EntityRepository<T extends Document> {
    protected readonly entityModel: Model<T>;
    constructor(entityModel: Model<T>);
    findOne(entityFilterQuery: FilterQuery<T>, projection?: Record<string, unknown>): Promise<T | null>;
    find(entityFilterQuery?: FilterQuery<T>, projection?: Record<string, unknown>): Promise<T[] | null>;
    create(createEntityData: unknown): Promise<Document<any, any, any> & {
        _id: import("mongoose").Types.ObjectId;
    }>;
    findOneAndUpdate(entityFilterQuery: FilterQuery<T>, updateEntityData: UpdateQuery<unknown>): Promise<T | null>;
    updateMany(entityFilterQuery: FilterQuery<T>, updateEntityData: UpdateQuery<unknown>): Promise<UpdateWriteOpResult>;
    updateOne(entityFilterQuery: FilterQuery<T>, updateEntityData: UpdateQuery<unknown>): Promise<UpdateWriteOpResult>;
    deleteMany(entityFilterQuery: FilterQuery<T>): Promise<boolean>;
    deleteOne(entityFilterQuery: FilterQuery<T>): Promise<boolean>;
}
