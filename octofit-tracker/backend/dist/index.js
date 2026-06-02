"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const mongoose_1 = __importDefault(require("mongoose"));
const app = (0, express_1.default)();
const port = Number(process.env.PORT ?? 8000);
const mongoUrl = process.env.MONGO_URL ?? 'mongodb://127.0.0.1:27017/octofit';
app.use(express_1.default.json());
app.get('/', (_req, res) => {
    res.json({ status: 'OctoFit Tracker backend is running' });
});
async function start() {
    try {
        await mongoose_1.default.connect(mongoUrl);
        console.log('Connected to MongoDB at', mongoUrl);
        app.listen(port, () => {
            console.log(`Backend listening on port ${port}`);
        });
    }
    catch (error) {
        console.error('Database connection failed:', error);
        process.exit(1);
    }
}
start();
