"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buildSelectQueryMongo = void 0;
const buildSelectQueryMongo = (filterRequest) => {
    const { filters, sorts, groupBy, page, size, limit, fields } = filterRequest;
    const query = {};
    const projection = {};
    const options = {};
    filters === null || filters === void 0 ? void 0 : filters.forEach(filter => {
        switch (filter.condition) {
            case 'neq':
                query[filter.field] = { $ne: filter.value };
                break;
            case 'gt':
                query[filter.field] = { $gt: filter.value };
                break;
            case 'gte':
                query[filter.field] = { $gte: filter.value };
                break;
            case 'lt':
                query[filter.field] = { $lt: filter.value };
                break;
            case 'lte':
                query[filter.field] = { $lte: filter.value };
                break;
            case 'like':
                query[filter.field] = { $regex: filter.value, $options: 'i' };
                break;
            case 'between':
                if (Array.isArray(filter.value)) {
                    query[filter.field] = { $gte: filter.value[0], $lte: filter.value[1] };
                }
                break;
            case 'in':
                if (Array.isArray(filter.value)) {
                    query[filter.field] = { $in: filter.value };
                }
                break;
            case 'nin':
                if (Array.isArray(filter.value)) {
                    query[filter.field] = { $nin: filter.value };
                }
                break;
            case 'elemMatch':
                if (typeof filter.value === 'object' && !Array.isArray(filter.value)) {
                    query[filter.field] = { $elemMatch: filter.value };
                }
                break;
            case 'eq':
            default:
                query[filter.field] = filter.value;
                break;
        }
    });
    fields === null || fields === void 0 ? void 0 : fields.forEach(field => {
        projection[field] = 1;
    });
    if (sorts) {
        options.sort = sorts.reduce((acc, sort) => {
            acc[sort.field] = sort.order === 'asc' ? 1 : -1;
            return acc;
        }, {});
    }
    if (page !== undefined && size !== undefined) {
        options.skip = (page - 1) * size;
        options.limit = size;
    }
    else if (limit !== undefined) {
        options.limit = limit;
    }
    return { query, projection, options };
};
exports.buildSelectQueryMongo = buildSelectQueryMongo;
//# sourceMappingURL=QueryBuilder.js.map