export interface FilterFieldDao {
    field: string;
    value: string | number | boolean | Date | Array<string | number | boolean | Date>;
    condition?: 'eq' | 'neq' | 'gt' | 'gte' | 'lt' | 'lte' | 'like' | 'between' | 'in';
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
