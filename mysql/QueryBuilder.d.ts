import { FilterDao } from "./data";
export declare const buildSelectQuery: (tableName: string, filterRequest: FilterDao, isTableName?: boolean) => string;
export declare const buildCountQuery: (tableName: string, filterRequest: FilterDao, isTableName?: boolean) => string;
