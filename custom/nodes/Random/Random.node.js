"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Random = void 0;
const axios_1 = __importDefault(require("axios"));
class Random {
    constructor() {
        this.description = {
            name: 'Random',
            displayName: 'Random',
            icon: 'file:icon.svg',
            group: ['transform'],
            version: 1,
            description: 'Gera um número aleatório usando Random.org',
            defaults: {
                name: 'Random',
            },
            inputs: ['main'],
            outputs: ['main'],
            properties: [
                {
                    displayName: 'Min',
                    name: 'min',
                    type: 'number',
                    default: 1,
                    required: true,
                    description: 'Valor mínimo (inclusivo)',
                },
                {
                    displayName: 'Max',
                    name: 'max',
                    type: 'number',
                    default: 60,
                    required: true,
                    description: 'Valor máximo (inclusivo)',
                },
            ],
        };
    }
    async execute() {
        const items = this.getInputData();
        const returnData = [];
        const loopCount = items.length === 0 ? 1 : items.length;
        for (let i = 0; i < loopCount; i++) {
            const idx = items.length === 0 ? 0 : i;
            const minParam = this.getNodeParameter('min', idx);
            const maxParam = this.getNodeParameter('max', idx);
            if (!Number.isFinite(minParam) || !Number.isFinite(maxParam)) {
                throw new Error('Min e Max devem ser números válidos');
            }
            const min = Math.floor(minParam);
            const max = Math.floor(maxParam);
            if (min > max) {
                throw new Error('Min não pode ser maior que Max.');
            }
            const url = `https://www.random.org/integers/?num=1&min=${min}&max=${max}&col=1&base=10&format=plain&rnd=new`;
            try {
                const resp = await axios_1.default.get(url, { responseType: 'text', timeout: 8000 });
                const text = String(resp.data).trim();
                const value = parseInt(text, 10);
                if (Number.isNaN(value)) {
                    throw new Error('Resposta inválida da random.org: ' + text);
                }
                returnData.push({ json: { randomNumber: value, _raw: text } });
            }
            catch (err) {
                returnData.push({
                    json: {
                        error: err?.message ?? String(err),
                        min,
                        max,
                    },
                });
            }
        }
        return this.prepareOutputData(returnData);
    }
}
exports.Random = Random;
