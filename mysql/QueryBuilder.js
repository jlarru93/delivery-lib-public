"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildSelectQuery = void 0;
const buildSelectQuery = (tableName, filterRequest, isTableName = true) => {
    const { filters, sorts, groupBy, page, size, limit, fields } = filterRequest;
    let query = 'SELECT ';
    if (fields && fields.length > 0) {
        query += fields.join(', ');
    }
    else {
        query += '*';
    }
    if (isTableName) {
        query += ` FROM ${tableName} WHERE 1=1`;
    }
    else {
        query += ` FROM (${tableName}) AS baseTable WHERE 1=1`;
    }
    if (filters) {
        filters.forEach(filter => {
            switch (filter.condition) {
                case 'neq':
                    query += ` AND ${filter.field} != '${filter.value}'`;
                    break;
                case 'gt':
                    query += ` AND ${filter.field} > '${filter.value}'`;
                    break;
                case 'gte':
                    query += ` AND ${filter.field} >= '${filter.value}'`;
                    break;
                case 'lt':
                    query += ` AND ${filter.field} < '${filter.value}'`;
                    break;
                case 'lte':
                    query += ` AND ${filter.field} <= '${filter.value}'`;
                    break;
                case 'like':
                    query += ` AND ${filter.field} LIKE '%${filter.value}%'`;
                    break;
                case 'between':
                    if (Array.isArray(filter.value)) {
                        query += ` AND ${filter.field} BETWEEN ${filter.value[0]} AND ${filter.value[1]}`;
                    }
                    break;
                case 'in':
                    if (Array.isArray(filter.value)) {
                        const inValues = filter.value.map(val => `'${val}'`).join(', ');
                        query += ` AND ${filter.field} IN (${inValues})`;
                    }
                    break;
                case 'nin':
                    if (Array.isArray(filter.value)) {
                        const inValues = filter.value.map(val => `'${val}'`).join(', ');
                        query += ` AND ${filter.field} NOT IN (${inValues})`;
                    }
                    break;
                case 'eq':
                default:
                    query += ` AND ${filter.field} = '${filter.value}'`;
                    break;
            }
        });
    }
    if (groupBy && groupBy.length > 0) {
        query += ` GROUP BY ${groupBy.join(', ')}`;
    }
    if (sorts) {
        const sortQuery = sorts.map(sort => `${sort.field} ${sort.order.toUpperCase()}`).join(', ');
        query += ` ORDER BY ${sortQuery}`;
    }
    if (page !== undefined && size !== undefined) {
        const offset = (page - 1) * size;
        query += ` LIMIT ${size} OFFSET ${offset}`;
    }
    else if (limit !== undefined) {
        query += ` LIMIT ${limit}`;
    }
    return query;
};
exports.buildSelectQuery = buildSelectQuery;
//# sourceMappingURL=QueryBuilder.js.map