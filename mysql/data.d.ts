export interface FilterFieldDao {
    field: string;
    value: string | number | boolean | Date;
    condition?: 'eq' | 'neq' | 'gt' | 'gte' | 'lt' | 'lte' | 'like';
}
export interface SortFieldDao {
    field: string;
    order: 'asc' | 'desc';
}
export interface FilterDao {
    filters?: FilterFieldDao[];
    sorts?: SortFieldDao[];
    page?: number;
    size?: number;
    limit?: number;
    fields?: string[];
}
