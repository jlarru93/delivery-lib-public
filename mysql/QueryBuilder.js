"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.QueryBuilder = void 0;
const common_1 = require("@nestjs/common");
let QueryBuilder = class QueryBuilder {
    static buildSelectQuery(tableName, filterRequest) {
        const { filters, sorts, page, size, limit, fields } = filterRequest;
        let query = 'SELECT ';
        if (fields && fields.length > 0) {
            query += fields.join(', ');
        }
        else {
            query += '*';
        }
        query += ` FROM ${tableName} WHERE 1=1`;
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
                    case 'eq':
                    default:
                        query += ` AND ${filter.field} = '${filter.value}'`;
                        break;
                }
            });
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
    }
};
exports.QueryBuilder = QueryBuilder;
exports.QueryBuilder = QueryBuilder = __decorate([
    (0, common_1.Injectable)()
], QueryBuilder);
//# sourceMappingURL=QueryBuilder.js.map