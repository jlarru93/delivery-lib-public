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
exports.MqttService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const mqtt_1 = require("mqtt");
let MqttService = class MqttService {
    constructor(configService) {
        this.configService = configService;
        const server = this.configService.get("mqtt.server");
        const user = this.configService.get("mqtt.user");
        const password = this.configService.get("mqtt.password");
        this.client = (0, mqtt_1.connect)('mqtt://' + server, { username: user, password: password });
    }
    async push(topic, message) {
        console.log("push-topic:::", topic);
        console.log("push-message:::", message);
        return new Promise((resolve, reject) => {
            this.client.publish(topic, message, { qos: 2 }, (err) => {
                if (err) {
                    console.error('Publish error:', err);
                    reject('Ocurrió un error');
                }
                else {
                    console.log('Message published successfully');
                    resolve("operacionExitosa");
                }
            });
        });
    }
};
exports.MqttService = MqttService;
exports.MqttService = MqttService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], MqttService);
//# sourceMappingURL=mqtt.service.js.map