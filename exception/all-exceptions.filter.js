"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AllExceptionsFilter = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const builder_pattern_1 = require("builder-pattern");
const data_1 = require("../data");
const delivery_exception_1 = require("./delivery.exception");
let AllExceptionsFilter = class AllExceptionsFilter extends core_1.BaseExceptionFilter {
    catch(exception, host) {
        console.log("ingreso a control de errores generales");
        console.log(exception);
        const { httpAdapter } = this.httpAdapterHost;
        const ctx = host.switchToHttp();
        const httpStatus = exception instanceof common_1.HttpException
            ? exception.getStatus()
            : common_1.HttpStatus.INTERNAL_SERVER_ERROR;
        if (exception instanceof delivery_exception_1.DeliveryException) {
            super.catch(exception, host);
        }
        else if (exception instanceof common_1.HttpException) {
            console.log("error error no controlado");
            let responseBody = (0, builder_pattern_1.Builder)()
                .idTransaction("")
                .messages([(0, builder_pattern_1.Builder)().code("-1").message("error interno").type(data_1.TypeError.fatal).build()])
                .build();
            httpAdapter.reply(ctx.getResponse(), responseBody, httpStatus);
        }
        else {
            let responseBody = (0, builder_pattern_1.Builder)()
                .idTransaction("")
                .messages([(0, builder_pattern_1.Builder)().code("-1").message("error interno").type(data_1.TypeError.fatal).build()])
                .build();
            httpAdapter.reply(ctx.getResponse(), responseBody, httpStatus);
        }
    }
};
exports.AllExceptionsFilter = AllExceptionsFilter;
exports.AllExceptionsFilter = AllExceptionsFilter = __decorate([
    (0, common_1.Catch)()
], AllExceptionsFilter);
//# sourceMappingURL=all-exceptions.filter.js.map