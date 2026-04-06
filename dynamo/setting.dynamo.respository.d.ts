import { ParameterDynamo } from "./data";
export declare class SettingDynamoRepository {
    private dynamo;
    constructor();
    getParameter(parameterName: string): Promise<ParameterDynamo>;
}
