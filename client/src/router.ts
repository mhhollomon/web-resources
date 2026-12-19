import { createRouter, defineRoutes } from '@solidjs/router';

import Home from '~/components/Home';

const routes = defineRoutes([
    {path: "/", component: Home}
]);

export const Router = createRouter({ routes });

export const { paths } = Router;