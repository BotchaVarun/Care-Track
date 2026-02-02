import { createApp } from "../server/app";
import type { IncomingMessage, ServerResponse } from "http";

// Cache the app instance
let appPromise: Promise<any>;

export default async function handler(req: IncomingMessage, res: ServerResponse) {
    if (!appPromise) {
        appPromise = createApp().then((r) => r.app);
    }
    const app = await appPromise;
    app(req, res);
}
