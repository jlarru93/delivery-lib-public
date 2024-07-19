import { FilterDao } from './data';
export declare class QueryBuilder {
    static buildSelectQuery(tableName: string, filterRequest: FilterDao): string;
}
