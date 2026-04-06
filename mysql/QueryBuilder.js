"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildCountQuery = exports.buildSelectQuery = void 0;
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
            var _a, _b;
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
                    if (Array.isArray(filter.value) && ((_a = filter === null || filter === void 0 ? void 0 : filter.value) === null || _a === void 0 ? void 0 : _a.length) == 2) {
                        let valor1 = filter.value[0].toString();
                        let valor2 = filter.value[1].toString();
                        if (!esNumeroValido(valor1)) {
                            valor1 = `'${valor1}'`;
                        }
                        if (!esNumeroValido(valor2)) {
                            valor2 = `'${valor2}'`;
                        }
                        query += ` AND (${filter.field} BETWEEN ${valor1} AND ${valor2})`;
                    }
                    break;
                case 'in':
                    if (Array.isArray(filter.value)) {
                        const inValues = filter.value.map(val => `'${val}'`).join(', ');
                        query += ` AND ${filter.field} IN (${inValues})`;
                    }
                    break;
                case 'in_or_null':
                    if (Array.isArray(filter.value)) {
                        if (((_b = filter === null || filter === void 0 ? void 0 : filter.value) === null || _b === void 0 ? void 0 : _b.length) == 0) {
                            break;
                        }
                        const inValues = filter.value.map(val => `'${val}'`).join(', ');
                        query += ` AND (${filter.field} IN (${inValues}) OR ${filter.field} IS NULL)`;
                    }
                    else {
                        query += ` AND (${filter.field} IN (${filter.value}) OR ${filter.value} IS NULL)`;
                    }
                    break;
                case 'nin':
                    if (Array.isArray(filter.value)) {
                        const inValues = filter.value.map(val => `'${val}'`).join(', ');
                        query += ` AND ${filter.field} NOT IN (${inValues})`;
                    }
                    break;
                case 'exists':
                    if (filter.value == true) {
                        query += ` AND \`${filter.field}\` IS NOT NULL`;
                    }
                    else {
                        query += ` AND \`${filter.field}\` IS NULL`;
                    }
                    break;
                case 'findInSet':
                    if (Array.isArray(filter.value)) {
                        const findInSetConditions = filter.value.map(val => `FIND_IN_SET(${val}, ${filter.field})`).join(' OR ');
                        query += ` AND (${findInSetConditions})`;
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
    if (sorts && (sorts === null || sorts === void 0 ? void 0 : sorts.length) > 0) {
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
const buildCountQuery = (tableName, filterRequest, isTableName = true) => {
    const { filters, groupBy } = filterRequest;
    let query = `SELECT COUNT(*) as total FROM (SELECT 1 FROM `;
    if (isTableName) {
        query += ` ${tableName} WHERE 1=1`;
    }
    else {
        query += ` (${tableName}) AS baseTable WHERE 1=1`;
    }
    if (filters) {
        filters.forEach(filter => {
            var _a, _b;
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
                    if (Array.isArray(filter.value) && ((_a = filter === null || filter === void 0 ? void 0 : filter.value) === null || _a === void 0 ? void 0 : _a.length) == 2) {
                        let valor1 = filter.value[0];
                        let valor2 = filter.value[1];
                        if (!esNumeroValido(valor1)) {
                            valor1 = `'${valor1}'`;
                        }
                        if (!esNumeroValido(valor2)) {
                            valor2 = `'${valor2}'`;
                        }
                        query += ` AND (${filter.field} BETWEEN ${valor1} AND ${valor2})`;
                    }
                    break;
                case 'in':
                    if (Array.isArray(filter.value)) {
                        const inValues = filter.value.map(val => `'${val}'`).join(', ');
                        query += ` AND ${filter.field} IN (${inValues})`;
                    }
                    break;
                case 'in_or_null':
                    if (Array.isArray(filter.value)) {
                        if (((_b = filter === null || filter === void 0 ? void 0 : filter.value) === null || _b === void 0 ? void 0 : _b.length) == 0) {
                            break;
                        }
                        const inValues = filter.value.map(val => `'${val}'`).join(', ');
                        query += ` AND (${filter.field} IN (${inValues}) OR ${filter.field} IS NULL)`;
                    }
                    else {
                        query += ` AND (${filter.field} IN (${filter.value}) OR ${filter.value} IS NULL)`;
                    }
                    break;
                case 'nin':
                    if (Array.isArray(filter.value)) {
                        const inValues = filter.value.map(val => `'${val}'`).join(', ');
                        query += ` AND ${filter.field} NOT IN (${inValues})`;
                    }
                    break;
                case 'exists':
                    if (filter.value == true) {
                        query += ` AND \`${filter.field}\` IS NOT NULL`;
                    }
                    else {
                        query += ` AND \`${filter.field}\` IS NULL`;
                    }
                    break;
                case 'findInSet':
                    if (Array.isArray(filter.value)) {
                        const findInSetConditions = filter.value.map(val => `FIND_IN_SET(${val}, ${filter.field})`).join(' OR ');
                        query += ` AND (${findInSetConditions})`;
                    }
                    break;
                case 'eq':
                default:
                    query += ` AND ${filter.field} = '${filter.value}'`;
                    break;
            }
        });
    }
    if ((groupBy === null || groupBy === void 0 ? void 0 : groupBy.length) > 0) {
        query += ` GROUP BY ${groupBy.join(', ')}`;
    }
    query += `) AS countQuery`;
    return query;
};
exports.buildCountQuery = buildCountQuery;
function esNumeroValido(valor) {
    return typeof valor === 'number' && !isNaN(valor) && Number.isFinite(valor);
}
//# sourceMappingURL=QueryBuilder.js.map