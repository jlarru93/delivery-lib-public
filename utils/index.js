"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.arrayToString = exports.getInfoUpdateHeaderDatalog = exports.getInfoUpdateDataDatalog = exports.formatReferenceProduct = exports.getTimestamp = exports.defultListEmpty = void 0;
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
//# sourceMappingURL=index.js.map