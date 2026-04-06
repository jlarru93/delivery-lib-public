import { PipeTransform, ArgumentMetadata } from '@nestjs/common';
import Joi, { ObjectSchema } from 'joi';
export declare class JoiValidationPipe implements PipeTransform {
    private schema;
    errors: {
        root: string;
        key: string;
        messages: {
            wrapArrays: boolean;
        };
        any: {
            unknown: string;
            invalid: string;
            empty: string;
            required: string;
            allowOnly: string;
            default: string;
        };
        alternatives: {
            base: string;
        };
        array: {
            base: string;
            includes: string;
            includesSingle: string;
            includesOne: string;
            includesOneSingle: string;
            includesRequiredUnknowns: string;
            includesRequiredKnowns: string;
            includesRequiredBoth: string;
            excludes: string;
            excludesSingle: string;
            min: string;
            max: string;
            length: string;
            ordered: string;
            orderedLength: string;
            sparse: string;
            unique: string;
        };
        boolean: {
            base: string;
        };
        binary: {
            base: string;
            min: string;
            max: string;
            length: string;
        };
        date: {
            base: string;
            min: string;
            max: string;
            isoDate: string;
            ref: string;
        };
        function: {
            base: string;
        };
        object: {
            base: string;
            child: string;
            min: string;
            max: string;
            length: string;
            allowUnknown: string;
            with: string;
            without: string;
            missing: string;
            xor: string;
            or: string;
            and: string;
            nand: string;
            assert: string;
            rename: {
                multiple: string;
                override: string;
            };
            type: string;
        };
        number: {
            base: string;
            min: string;
            max: string;
            less: string;
            greater: string;
            float: string;
            integer: string;
            negative: string;
            positive: string;
            precision: string;
            ref: string;
            multiple: string;
        };
        string: {
            base: string;
            min: string;
            max: string;
            length: string;
            alphanum: string;
            token: string;
            regex: {
                base: string;
                name: string;
            };
            email: string;
            uri: string;
            uriCustomScheme: string;
            isoDate: string;
            guid: string;
            hex: string;
            hostname: string;
            lowercase: string;
            uppercase: string;
            trim: string;
            creditCard: string;
            ref: string;
            ip: string;
            ipVersion: string;
        };
    };
    constructor(schema: ObjectSchema);
    transform(initialValue: any, _metadata: ArgumentMetadata | string): any;
    prepareErrorFields(joiError: Joi.ValidationError): any[];
    getErrorLimit(error: any): any;
    getErrorMessage(errorType: string, limit: any): string;
    assignErrorToField(errorMessages: any, fieldPath: string, message: string): void;
}
