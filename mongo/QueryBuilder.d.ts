import { FilterQuery, ProjectionType } from 'mongoose';
import { FilterRequest } from '../data';
export declare const buildSelectQueryMongo: (filterRequest: FilterRequest) => {
    query: FilterQuery<any>;
    projection: ProjectionType<any>;
    options: any;
};
