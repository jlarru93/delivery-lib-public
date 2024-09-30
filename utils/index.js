"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.timeStampToZoneHour = exports.arraySumValues = exports.generarCodigo = exports.validZoneId = exports.arrayToString = exports.getInfoUpdateHeaderDatalog = exports.getInfoUpdateDataDatalog = exports.formatReferenceProduct = exports.getTimestamp = exports.defultListEmpty = void 0;
const data_1 = require("../data");
const responseApi_1 = require("../responseApi");
const luxon_1 = require("luxon");
const defultListEmpty = (list, defaultVal) => {
    if (list == null || list.length === 0) {
        return list = [defaultVal];
    }
    return list;
};
exports.defultListEmpty = defultListEmpty;
const getTimestamp = (dia, hora, minuto, segundo, zonaHoraria) => {
    const now = new Date();
    now.setDate(now.getDate() + dia);
    now.setHours(hora, minuto, segundo);
    const offsetMilliseconds = zonaHoraria * 60 * 60 * 1000;
    const adjustedTimestamp = now.getTime() - offsetMilliseconds;
    return Number((adjustedTimestamp + "").substring(0, 10));
};
exports.getTimestamp = getTimestamp;
const formatReferenceProduct = (reference, lenght) => {
    while (reference.length < lenght) {
        reference = "0" + reference;
    }
    return reference;
};
exports.formatReferenceProduct = formatReferenceProduct;
const getInfoUpdateDataDatalog = (key, valuePrevious, valueNew) => {
    const keyPrevious = key + " anterior";
    const keyNew = key + " nuevo";
    if (valuePrevious != valueNew) {
        return {
            keyPrevious,
            keyNew,
            valuePrevious,
            valueNew
        };
    }
};
exports.getInfoUpdateDataDatalog = getInfoUpdateDataDatalog;
const getInfoUpdateHeaderDatalog = (key, valuePrevious, valueNew) => {
    let keyPrevious, keyNew;
    if (valuePrevious != valueNew) {
        keyPrevious = key;
        keyNew = key;
        return {
            keyPrevious,
            keyNew,
            valuePrevious,
            valueNew
        };
    }
    else {
        keyPrevious = key;
        return {
            keyPrevious,
            valuePrevious
        };
    }
};
exports.getInfoUpdateHeaderDatalog = getInfoUpdateHeaderDatalog;
const arrayToString = (array) => {
    const sortedCategories = array.slice().sort((a, b) => a.id - b.id);
    const orderedNames = sortedCategories.map(category => category.name).join(', ');
    return orderedNames;
};
exports.arrayToString = arrayToString;
const validZoneId = (zoneIds, zone_id, generateID) => {
    let validZoneId = zoneIds.split(',').find(zId => zId == zone_id + "");
    if (!validZoneId) {
        throw (0, responseApi_1.metaDataWarn)(generateID, responseApi_1.NOTAUTH, data_1.HttpStatus.BAD_REQUEST);
    }
};
exports.validZoneId = validZoneId;
function generarCodigo(range) {
    let codigo = "";
    for (let i = 0; i < range; i++) {
        codigo += Math.floor(Math.random() * 10).toString();
    }
    return codigo;
}
exports.generarCodigo = generarCodigo;
const arraySumValues = (array) => {
    return array.reduce((acumulador, valorActual) => acumulador + valorActual, 0);
};
exports.arraySumValues = arraySumValues;
const timeStampToZoneHour = (createdAt, zone, dateFormatInput) => {
    const timestamp = Number(createdAt);
    const dateFormat = luxon_1.DateTime.fromMillis((timestamp * 1000), { zone: zone !== null && zone !== void 0 ? zone : 'UTC-5' });
    return dateFormat.toFormat(dateFormatInput !== null && dateFormatInput !== void 0 ? dateFormatInput : 'dd-MM-yyyy HH:mm:ss');
};
exports.timeStampToZoneHour = timeStampToZoneHour;
//# sourceMappingURL=index.js.map