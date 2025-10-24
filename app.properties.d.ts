declare const _default: () => {
    mysqlParamters: {
        host: string;
        user: string;
        password: string;
        database: string;
        charset: string;
        waitForConnections: boolean;
    };
    mysqlReaderParamters: {
        host: string;
        user: string;
        password: string;
        database: string;
        charset: string;
        waitForConnections: boolean;
    };
    awsConfig: {
        accessKeyId: string;
        secretAccessKey: string;
        region: string;
        accountId: string;
        cognito: {
            UserPoolIdAdminStore: string;
            UserPoolIdAgentStore: string;
            UserPoolIdDiler: string;
            UserPoolIdDeliveryMan: string;
            UserPoolDeliveryMan: string;
        };
        sqs: {
            createDatalog: string;
            mockServer: string;
        };
        sqsSendSMS: string;
        sqsSendEmail: string;
    };
    mqtt: {
        server: string;
        user: string;
        password: string;
    };
    oneSignal: {
        url: string;
        appId: string;
        apiKey: string;
    };
    callcenter: {
        tress22: {
            url: string;
            auth: string;
        };
    };
    util: {
        url: {
            base: string;
            pathUserEmailComplaint: string;
        };
    };
    blank_brand: {
        domain: string;
    };
    images: {
        logo: string;
        banner: string;
    };
};
export default _default;
