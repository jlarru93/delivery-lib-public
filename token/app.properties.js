"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = () => ({
    mysqlParamters: {
        host: process.env.HOST,
        user: process.env.USER_DB,
        password: process.env.PASSWORD_DB,
        database: process.env.DATABASE,
        charset: process.env.DATABASE_READER_CHARSET,
        waitForConnections: true
    },
    mysqlReaderParamters: {
        host: process.env.HOST_READER,
        user: process.env.USER_DB_READER,
        password: process.env.PASSWORD_DB_READER,
        database: process.env.DATABASE_READER,
        charset: process.env.DATABASE_READER_CHARSET,
        waitForConnections: true
    },
    awsConfig: {
        accessKeyId: process.env.ACCESS_KEY_ID,
        secretAccessKey: process.env.SECRET_ACCESS_KEY,
        region: process.env.AWS_REGION,
        accountId: process.env.AWS_ACCOUNT_ID,
        cognito: {
            UserPoolIdAdminStore: process.env.USERPOOLID_ADMIN_STORE,
            UserPoolIdAgentStore: process.env.USERPOOLID_AGENT,
            UserPoolIdDiler: process.env.USERPOOLID_DILER,
            UserPoolIdDeliveryMan: process.env.USERPOOLID_DILER,
            UserPoolDeliveryMan: process.env.USERPOOLID_DELIVERYMAN
        },
        sqs: {
            createDatalog: process.env.SQS_GENERAL_DATALOG,
            mockServer: process.env.SQS_MOCK_SERVER,
        },
        sqsSendSMS: process.env.SQS_SEND_SMS,
        sqsSendEmail: process.env.SQS_SEND_EMAIL
    },
    mqtt: {
        server: process.env.MQQT_SERVER,
        user: process.env.MQTT_USER,
        password: process.env.MQTT_PASSWORD
    },
    oneSignal: {
        url: process.env.ONE_SIGNAL_NOTIFICATION_URL,
        appId: process.env.ONE_SIGNAL_APP_ID,
        apiKey: process.env.ONE_SIGNAL_API_KEY
    },
    callcenter: {
        tress22: {
            url: process.env.CALL_CENTER_TRES22_URL,
            auth: process.env.CALL_CENTER_TRES22_AUTH
        }
    },
    util: {
        url: {
            base: process.env.URL_UTILS,
            pathUserEmailComplaint: process.env.PATH_UTILS_USER_EMAIL_COMPLAINT
        }
    },
    blank_brand: {
        domain: process.env.DOMAIN_BLANK_BRAND
    },
    images: {
        logo: process.env.STORE_LOGO_DEFAULT,
        banner: process.env.STORE_BANNER_FEAULT
    },
});
//# sourceMappingURL=app.properties.js.map