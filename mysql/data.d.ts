export interface OkPacket {
    fieldCount?: number;
    affectedRows?: number;
    insertId?: number;
    serverStatus?: number;
    warningCount?: number;
    message?: string;
    protocol41?: boolean;
    changedRows?: number;
}
export interface FilterFieldDao {
    field: string;
    value: string | number | boolean | Date | Array<string | number | boolean | Date>;
    condition?: 'eq' | 'neq' | 'gt' | 'gte' | 'lt' | 'lte' | 'like' | 'between' | 'in' | 'nin' | 'findInSet' | 'in_or_null' | 'exists';
}
export interface SortFieldDao {
    field: string;
    order: 'asc' | 'desc';
}
export interface FilterDao {
    filters?: FilterFieldDao[];
    sorts?: SortFieldDao[];
    groupBy?: string[];
    page?: number;
    size?: number;
    limit?: number;
    fields?: string[];
}
