export declare const defultListEmpty: (list: any[], defaultVal: any) => any[];
export declare const getTimestamp: (dia: any, hora: any, minuto: any, segundo: any, zonaHoraria: any) => number;
export declare const formatReferenceProduct: (reference: string, lenght: number) => string;
export declare const getInfoUpdateDataDatalog: (key: string, valuePrevious: any, valueNew: any) => {
    keyPrevious: string;
    keyNew: string;
    valuePrevious: any;
    valueNew: any;
};
export declare const getInfoUpdateHeaderDatalog: (key: string, valuePrevious: any, valueNew: any) => {
    keyPrevious: any;
    keyNew: any;
    valuePrevious: any;
    valueNew: any;
} | {
    keyPrevious: any;
    valuePrevious: any;
    keyNew?: undefined;
    valueNew?: undefined;
};
export declare const arrayToString: (array: {
    id: number;
    name: string;
}[]) => string;
export declare const validZoneId: (zoneIds: string, zone_id: number, generateID: string) => void;
export declare function generarCodigo(range: number): string;
export declare const arraySumValues: (array: number[]) => number;
export declare const timeStampToZoneHour: (createdAt: number, zone?: string, dateFormatInput?: string) => any;
