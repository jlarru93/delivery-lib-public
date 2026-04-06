"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FilterRequestValidation = exports.SortFieldValidation = exports.FilterFieldValidation = void 0;
const joi_1 = require("joi");
exports.FilterFieldValidation = joi_1.default.object({
    field: joi_1.default.string().required(),
    value: joi_1.default.alternatives().try(joi_1.default.string(), joi_1.default.number(), joi_1.default.array().items(joi_1.default.alternatives().try(joi_1.default.string(), joi_1.default.number(), joi_1.default.boolean()))).required(),
    condition: joi_1.default.string().valid('eq', 'neq', 'gt', 'gte', 'lt', 'lte', 'like', 'between', 'in', 'nin', 'findInSet', 'exists').optional()
});
exports.SortFieldValidation = joi_1.default.object({
    field: joi_1.default.string().required(),
    order: joi_1.default.string().valid('asc', 'desc').required()
});
exports.FilterRequestValidation = joi_1.default.object({
    filters: joi_1.default.array().items(exports.FilterFieldValidation).optional(),
    sorts: joi_1.default.array().items(exports.SortFieldValidation).optional(),
    groupBy: joi_1.default.array().items(joi_1.default.string()).optional(),
    page: joi_1.default.number().integer().min(1).optional(),
    size: joi_1.default.number().integer().min(1).optional(),
    limit: joi_1.default.number().integer().min(1).optional(),
    fields: joi_1.default.array().items(joi_1.default.string()).optional()
});
//# sourceMappingURL=filter.validation.js.map