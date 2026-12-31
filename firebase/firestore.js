import { initializeFirestore, persistentLocalCache, persistentSingleTabManager } from "firebase/firestore";

import { app } from "./config";

export const db = initializeFirestore(app, {
    localCache: persistentLocalCache({
        tabManager: persistentSingleTabManager(),

    }),

});