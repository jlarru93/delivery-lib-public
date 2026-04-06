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
exports.MysqlConfigWriter = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
const serverless_mysql_1 = __importDefault(require("serverless-mysql"));
let MysqlConfigWriter = class MysqlConfigWriter {
    constructor(configService) {
        this.configService = configService;
    }
    conn(database) {
        let configParameters = this.configService.get("mysqlParamters");
        if (database) {
            configParameters.database = database;
        }
        let config = {
            config: configParameters,
            backoff: "10",
            zombieMaxTimeout: 120,
            manageConns: true,
            onConnect: () => { console.log('onConnect...'); }
        };
        return (0, serverless_mysql_1.default)(config);
    }
};
exports.MysqlConfigWriter = MysqlConfigWriter;
exports.MysqlConfigWriter = MysqlConfigWriter = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], MysqlConfigWriter);
//# sourceMappingURL=mysqlConnectWriter.js.map