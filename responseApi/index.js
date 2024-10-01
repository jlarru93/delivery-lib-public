"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.dataToResponseBuilder = exports.metaDataValidateError = exports.metaDataError = exports.metaDataWarn = exports.metaDataNoContent = exports.metaDataSucees = exports.metaDataSuceesCreate = exports.NOTAUTH = exports.DELIVER_YMAN_EXISTS = exports.STORE_EXISTS = exports.BRAND_EXISTS = exports.USER_EXISTS = exports.MESSAGE_WARN = exports.MESSAGE_NO_CONTENT = exports.INTERNAL_SERVER_ERROR = exports.MESSAGE_SUCCESS = void 0;
const common_1 = require("@nestjs/common");
const builder_pattern_1 = require("builder-pattern");
const data_1 = require("../data");
const exception_1 = require("../exception");
exports.MESSAGE_SUCCESS = "satisfactorio";
exports.INTERNAL_SERVER_ERROR = "error interno en el servidor";
exports.MESSAGE_NO_CONTENT = "no se encontro información";
exports.MESSAGE_WARN = "advertencia, no se puede procesar la información";
exports.USER_EXISTS = "usuario ya registrado";
exports.BRAND_EXISTS = "marca ya registrada";
exports.STORE_EXISTS = "tienda ya registrada";
exports.DELIVER_YMAN_EXISTS = "motorizado ya registrado";
exports.NOTAUTH = "servicio no autorizado";
const metaDataSuceesCreate = (idTransaccion, totalRecords, totalNumberPages) => {
    return (0, builder_pattern_1.Builder)()
        .idTransaction(idTransaccion)
        .totalRecords(totalRecords)
        .totalNumberPages(totalNumberPages)
        .messages([
        (0, builder_pattern_1.Builder)()
            .code(common_1.HttpStatus.CREATED)
            .type(data_1.TypeError.info)
            .message(exports.MESSAGE_SUCCESS)
            .build()
    ])
        .build();
};
exports.metaDataSuceesCreate = metaDataSuceesCreate;
const metaDataSucees = (idTransaccion, totalRecords, totalNumberPages) => {
    return (0, builder_pattern_1.Builder)()
        .idTransaction(idTransaccion)
        .totalRecords(totalRecords)
        .totalNumberPages(totalNumberPages)
        .messages([
        (0, builder_pattern_1.Builder)()
            .code(common_1.HttpStatus.OK)
            .type(data_1.TypeError.info)
            .message(exports.MESSAGE_SUCCESS)
            .build()
    ])
        .build();
};
exports.metaDataSucees = metaDataSucees;
const metaDataNoContent = (idTransaccion) => {
    return new exception_1.DeliveryException(common_1.HttpStatus.NO_CONTENT, (0, builder_pattern_1.Builder)()
        .idTransaction(idTransaccion)
        .messages([
        (0, builder_pattern_1.Builder)()
            .code(common_1.HttpStatus.NO_CONTENT)
            .type(data_1.TypeError.warn)
            .message(exports.MESSAGE_NO_CONTENT)
            .build()
    ])
        .build());
};
exports.metaDataNoContent = metaDataNoContent;
const metaDataWarn = (idTransaccion, message, statusCode, customCode) => {
    let messages = [];
    if (Array.isArray(message)) {
        message.forEach((msg) => {
            messages.push((0, builder_pattern_1.Builder)()
                .code(customCode ? customCode : (statusCode ? statusCode : common_1.HttpStatus.BAD_REQUEST))
                .type(data_1.TypeError.warn)
                .message(msg ? msg : exports.MESSAGE_WARN)
                .build());
        });
    }
    else {
        messages = [
            (0, builder_pattern_1.Builder)()
                .code(customCode ? customCode : (statusCode ? statusCode : common_1.HttpStatus.BAD_REQUEST))
                .type(data_1.TypeError.warn)
                .message(message ? message : exports.MESSAGE_WARN)
                .build()
        ];
    }
    return new exception_1.DeliveryException(statusCode ? statusCode : common_1.HttpStatus.BAD_REQUEST, (0, builder_pattern_1.Builder)()
        .idTransaction(idTransaccion)
        .messages(messages)
        .build());
};
exports.metaDataWarn = metaDataWarn;
const metaDataError = (idTransaccion, message, code = null) => {
    let messages = [];
    if (Array.isArray(message)) {
        message.forEach((msg) => {
            messages.push((0, builder_pattern_1.Builder)()
                .code(code ? code : common_1.HttpStatus.INTERNAL_SERVER_ERROR)
                .type(data_1.TypeError.error)
                .message(msg ? msg : exports.INTERNAL_SERVER_ERROR)
                .build());
        });
    }
    else {
        messages = [
            (0, builder_pattern_1.Builder)()
                .code(code ? code : common_1.HttpStatus.INTERNAL_SERVER_ERROR)
                .type(data_1.TypeError.error)
                .message(message ? message : exports.INTERNAL_SERVER_ERROR)
                .build()
        ];
    }
    return new exception_1.DeliveryException(common_1.HttpStatus.INTERNAL_SERVER_ERROR, (0, builder_pattern_1.Builder)()
        .idTransaction(idTransaccion)
        .messages(messages)
        .build());
};
exports.metaDataError = metaDataError;
const metaDataValidateError = (idTransaccion, menssages) => {
    return new exception_1.DeliveryException(common_1.HttpStatus.BAD_REQUEST, (0, builder_pattern_1.Builder)()
        .idTransaction(idTransaccion)
        .messages(menssages)
        .build());
};
exports.metaDataValidateError = metaDataValidateError;
const dataToResponseBuilder = (data, idTransaccion) => {
    return (0, builder_pattern_1.Builder)()
        .data(data)
        .meta((0, exports.metaDataSucees)(idTransaccion))
        .build();
};
exports.dataToResponseBuilder = dataToResponseBuilder;
//# sourceMappingURL=index.js.map