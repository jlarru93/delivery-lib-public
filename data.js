"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FilterRequest = exports.SortFieldRequest = exports.FilterFieldRequest = exports.TypeError = void 0;
const swagger_1 = require("@nestjs/swagger");
var TypeError;
(function (TypeError) {
    TypeError["error"] = "error";
    TypeError["warn"] = "warn";
    TypeError["invalid"] = "invalid";
    TypeError["fatal"] = "fatal";
    TypeError["info"] = "info";
})(TypeError || (exports.TypeError = TypeError = {}));
class FilterFieldRequest {
}
exports.FilterFieldRequest = FilterFieldRequest;
__decorate([
    (0, swagger_1.ApiProperty)({ example: "id", description: 'campo a filtrar' }),
    __metadata("design:type", String)
], FilterFieldRequest.prototype, "field", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, description: 'valor del filtro' }),
    __metadata("design:type", Object)
], FilterFieldRequest.prototype, "value", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "eq", description: 'condición del filtro, por defecto es eq = igual', enum: ['eq', 'neq', 'gt', 'gte', 'lt', 'lte', 'like', 'between', 'in', 'nin', 'findInSet', 'elemMatch'] }),
    __metadata("design:type", String)
], FilterFieldRequest.prototype, "condition", void 0);
class SortFieldRequest {
}
exports.SortFieldRequest = SortFieldRequest;
__decorate([
    (0, swagger_1.ApiProperty)({ example: "id", description: 'campor por el cual se ordena' }),
    __metadata("design:type", String)
], SortFieldRequest.prototype, "field", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: "asc", description: 'tipo de ordenamiento', enum: ["asc", "desc"] }),
    __metadata("design:type", String)
], SortFieldRequest.prototype, "order", void 0);
class FilterRequest {
}
exports.FilterRequest = FilterRequest;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'filtro generico', isArray: true, type: FilterFieldRequest }),
    __metadata("design:type", Array)
], FilterRequest.prototype, "filters", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ordenamiento', isArray: true, type: SortFieldRequest }),
    __metadata("design:type", Array)
], FilterRequest.prototype, "sorts", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 1, description: 'pagina a consultar, por defecto 1' }),
    __metadata("design:type", Number)
], FilterRequest.prototype, "page", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 10, description: 'cantidad de registros por pagina' }),
    __metadata("design:type", Number)
], FilterRequest.prototype, "size", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'limite de registros' }),
    __metadata("design:type", Number)
], FilterRequest.prototype, "limit", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'campos a consultar,si no hay nada trae todos ' }),
    __metadata("design:type", Array)
], FilterRequest.prototype, "fields", void 0);
//# sourceMappingURL=data.js.map