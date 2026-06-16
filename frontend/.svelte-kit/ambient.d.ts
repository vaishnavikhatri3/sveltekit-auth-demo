
// this file is generated — do not edit it


/// <reference types="@sveltejs/kit" />

/**
 * This module provides access to environment variables that are injected _statically_ into your bundle at build time and are limited to _private_ access.
 * 
 * |         | Runtime                                                                    | Build time                                                               |
 * | ------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
 * | Private | [`$env/dynamic/private`](https://svelte.dev/docs/kit/$env-dynamic-private) | [`$env/static/private`](https://svelte.dev/docs/kit/$env-static-private) |
 * | Public  | [`$env/dynamic/public`](https://svelte.dev/docs/kit/$env-dynamic-public)   | [`$env/static/public`](https://svelte.dev/docs/kit/$env-static-public)   |
 * 
 * Static environment variables are [loaded by Vite](https://vitejs.dev/guide/env-and-mode.html#env-files) from `.env` files and `process.env` at build time and then statically injected into your bundle at build time, enabling optimisations like dead code elimination.
 * 
 * **_Private_ access:**
 * 
 * - This module cannot be imported into client-side code
 * - This module only includes variables that _do not_ begin with [`config.kit.env.publicPrefix`](https://svelte.dev/docs/kit/configuration#env) _and do_ start with [`config.kit.env.privatePrefix`](https://svelte.dev/docs/kit/configuration#env) (if configured)
 * 
 * For example, given the following build time environment:
 * 
 * ```env
 * ENVIRONMENT=production
 * PUBLIC_BASE_URL=http://site.com
 * ```
 * 
 * With the default `publicPrefix` and `privatePrefix`:
 * 
 * ```ts
 * import { ENVIRONMENT, PUBLIC_BASE_URL } from '$env/static/private';
 * 
 * console.log(ENVIRONMENT); // => "production"
 * console.log(PUBLIC_BASE_URL); // => throws error during build
 * ```
 * 
 * The above values will be the same _even if_ different values for `ENVIRONMENT` or `PUBLIC_BASE_URL` are set at runtime, as they are statically replaced in your code with their build time values.
 */
declare module '$env/static/private' {
	export const KUBERNETES_SERVICE_PORT: string;
	export const TMUX: string;
	export const KUBERNETES_PORT: string;
	export const _PYI_ARCHIVE_FILE: string;
	export const OH_RUNTIME_IDLE_TIMEOUT_SECONDS: string;
	export const npm_config_user_agent: string;
	export const OH_VSCODE_PORT: string;
	export const GIT_EDITOR: string;
	export const NOVNC_WEB: string;
	export const HOSTNAME: string;
	export const BROWSER_USE_SETUP_LOGGING: string;
	export const OPENVSCODE_SERVER_ROOT: string;
	export const npm_node_execpath: string;
	export const SHLVL: string;
	export const LD_LIBRARY_PATH: string;
	export const npm_config_noproxy: string;
	export const HOME: string;
	export const OLDPWD: string;
	export const TERM_PROGRAM_VERSION: string;
	export const npm_package_json: string;
	export const ACP_NODE_DIR: string;
	export const PUPPETEER_EXECUTABLE_PATH: string;
	export const GPG_KEY: string;
	export const _PYI_PARENT_PROCESS_LEVEL: string;
	export const PS1: string;
	export const OTEL_ATTRIBUTE_COUNT_LIMIT: string;
	export const POETRY_HOME: string;
	export const npm_config_userconfig: string;
	export const npm_config_local_prefix: string;
	export const PS2: string;
	export const PYTHON_SHA256: string;
	export const _PYI_APPLICATION_HOME_DIR: string;
	export const VISUAL: string;
	export const COLOR: string;
	export const TMUX_TMPDIR: string;
	export const RUNTIME_URL: string;
	export const OH_WEBHOOKS_0_BASE_URL: string;
	export const LD_LIBRARY_PATH_ORIG: string;
	export const OH_INTERNAL_SERVER_URL: string;
	export const _: string;
	export const npm_config_prefix: string;
	export const npm_config_npm_version: string;
	export const LOG_JSON: string;
	export const TERM: string;
	export const BROWSER_USE_LOGGING_LEVEL: string;
	export const npm_config_cache: string;
	export const KUBERNETES_PORT_443_TCP_ADDR: string;
	export const _PYI_LINUX_PROCESS_NAME: string;
	export const npm_config_node_gyp: string;
	export const PATH: string;
	export const WORKER_1: string;
	export const SESSION_API_KEY: string;
	export const VNC_GEOMETRY: string;
	export const NODE: string;
	export const npm_package_name: string;
	export const LMNR_BASE_URL: string;
	export const WORKER_2: string;
	export const KUBERNETES_PORT_443_TCP_PORT: string;
	export const DISPLAY: string;
	export const KUBERNETES_PORT_443_TCP_PROTO: string;
	export const TIKTOKEN_CACHE_DIR: string;
	export const LANG: string;
	export const VSCODE_PORT: string;
	export const LS_COLORS: string;
	export const TERM_PROGRAM: string;
	export const npm_lifecycle_script: string;
	export const OH_CONVERSATIONS_PATH: string;
	export const OH_BASH_EVENTS_DIR: string;
	export const SHELL: string;
	export const LMNR_FORCE_HTTP: string;
	export const npm_package_version: string;
	export const npm_lifecycle_event: string;
	export const PYTHON_VERSION: string;
	export const NOVNC_PORT: string;
	export const PROMPT_COMMAND: string;
	export const RUNTIME_ID: string;
	export const KUBERNETES_SERVICE_PORT_HTTPS: string;
	export const KUBERNETES_PORT_443_TCP: string;
	export const LMNR_PROJECT_API_KEY: string;
	export const npm_config_globalconfig: string;
	export const npm_config_init_module: string;
	export const PWD: string;
	export const KUBERNETES_SERVICE_HOST: string;
	export const LC_ALL: string;
	export const npm_execpath: string;
	export const OPENHANDS_BUILD_GIT_SHA: string;
	export const OH_ALLOW_CORS_ORIGINS_0: string;
	export const npm_config_global_prefix: string;
	export const OPENHANDS_BUILD_GIT_REF: string;
	export const npm_command: string;
	export const OH_ENABLE_VNC: string;
	export const CHROME_BIN: string;
	export const LOG_JSON_LEVEL_KEY: string;
	export const TMUX_PANE: string;
	export const CHROMIUM_FLAGS: string;
	export const EDITOR: string;
	export const INIT_CWD: string;
	export const NODE_ENV: string;
}

/**
 * This module provides access to environment variables that are injected _statically_ into your bundle at build time and are _publicly_ accessible.
 * 
 * |         | Runtime                                                                    | Build time                                                               |
 * | ------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
 * | Private | [`$env/dynamic/private`](https://svelte.dev/docs/kit/$env-dynamic-private) | [`$env/static/private`](https://svelte.dev/docs/kit/$env-static-private) |
 * | Public  | [`$env/dynamic/public`](https://svelte.dev/docs/kit/$env-dynamic-public)   | [`$env/static/public`](https://svelte.dev/docs/kit/$env-static-public)   |
 * 
 * Static environment variables are [loaded by Vite](https://vitejs.dev/guide/env-and-mode.html#env-files) from `.env` files and `process.env` at build time and then statically injected into your bundle at build time, enabling optimisations like dead code elimination.
 * 
 * **_Public_ access:**
 * 
 * - This module _can_ be imported into client-side code
 * - **Only** variables that begin with [`config.kit.env.publicPrefix`](https://svelte.dev/docs/kit/configuration#env) (which defaults to `PUBLIC_`) are included
 * 
 * For example, given the following build time environment:
 * 
 * ```env
 * ENVIRONMENT=production
 * PUBLIC_BASE_URL=http://site.com
 * ```
 * 
 * With the default `publicPrefix` and `privatePrefix`:
 * 
 * ```ts
 * import { ENVIRONMENT, PUBLIC_BASE_URL } from '$env/static/public';
 * 
 * console.log(ENVIRONMENT); // => throws error during build
 * console.log(PUBLIC_BASE_URL); // => "http://site.com"
 * ```
 * 
 * The above values will be the same _even if_ different values for `ENVIRONMENT` or `PUBLIC_BASE_URL` are set at runtime, as they are statically replaced in your code with their build time values.
 */
declare module '$env/static/public' {
	
}

/**
 * This module provides access to environment variables set _dynamically_ at runtime and that are limited to _private_ access.
 * 
 * |         | Runtime                                                                    | Build time                                                               |
 * | ------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
 * | Private | [`$env/dynamic/private`](https://svelte.dev/docs/kit/$env-dynamic-private) | [`$env/static/private`](https://svelte.dev/docs/kit/$env-static-private) |
 * | Public  | [`$env/dynamic/public`](https://svelte.dev/docs/kit/$env-dynamic-public)   | [`$env/static/public`](https://svelte.dev/docs/kit/$env-static-public)   |
 * 
 * Dynamic environment variables are defined by the platform you're running on. For example if you're using [`adapter-node`](https://github.com/sveltejs/kit/tree/main/packages/adapter-node) (or running [`vite preview`](https://svelte.dev/docs/kit/cli)), this is equivalent to `process.env`.
 * 
 * **_Private_ access:**
 * 
 * - This module cannot be imported into client-side code
 * - This module includes variables that _do not_ begin with [`config.kit.env.publicPrefix`](https://svelte.dev/docs/kit/configuration#env) _and do_ start with [`config.kit.env.privatePrefix`](https://svelte.dev/docs/kit/configuration#env) (if configured)
 * 
 * > [!NOTE] In `dev`, `$env/dynamic` includes environment variables from `.env`. In `prod`, this behavior will depend on your adapter.
 * 
 * > [!NOTE] To get correct types, environment variables referenced in your code should be declared (for example in an `.env` file), even if they don't have a value until the app is deployed:
 * >
 * > ```env
 * > MY_FEATURE_FLAG=
 * > ```
 * >
 * > You can override `.env` values from the command line like so:
 * >
 * > ```sh
 * > MY_FEATURE_FLAG="enabled" npm run dev
 * > ```
 * 
 * For example, given the following runtime environment:
 * 
 * ```env
 * ENVIRONMENT=production
 * PUBLIC_BASE_URL=http://site.com
 * ```
 * 
 * With the default `publicPrefix` and `privatePrefix`:
 * 
 * ```ts
 * import { env } from '$env/dynamic/private';
 * 
 * console.log(env.ENVIRONMENT); // => "production"
 * console.log(env.PUBLIC_BASE_URL); // => undefined
 * ```
 */
declare module '$env/dynamic/private' {
	export const env: {
		KUBERNETES_SERVICE_PORT: string;
		TMUX: string;
		KUBERNETES_PORT: string;
		_PYI_ARCHIVE_FILE: string;
		OH_RUNTIME_IDLE_TIMEOUT_SECONDS: string;
		npm_config_user_agent: string;
		OH_VSCODE_PORT: string;
		GIT_EDITOR: string;
		NOVNC_WEB: string;
		HOSTNAME: string;
		BROWSER_USE_SETUP_LOGGING: string;
		OPENVSCODE_SERVER_ROOT: string;
		npm_node_execpath: string;
		SHLVL: string;
		LD_LIBRARY_PATH: string;
		npm_config_noproxy: string;
		HOME: string;
		OLDPWD: string;
		TERM_PROGRAM_VERSION: string;
		npm_package_json: string;
		ACP_NODE_DIR: string;
		PUPPETEER_EXECUTABLE_PATH: string;
		GPG_KEY: string;
		_PYI_PARENT_PROCESS_LEVEL: string;
		PS1: string;
		OTEL_ATTRIBUTE_COUNT_LIMIT: string;
		POETRY_HOME: string;
		npm_config_userconfig: string;
		npm_config_local_prefix: string;
		PS2: string;
		PYTHON_SHA256: string;
		_PYI_APPLICATION_HOME_DIR: string;
		VISUAL: string;
		COLOR: string;
		TMUX_TMPDIR: string;
		RUNTIME_URL: string;
		OH_WEBHOOKS_0_BASE_URL: string;
		LD_LIBRARY_PATH_ORIG: string;
		OH_INTERNAL_SERVER_URL: string;
		_: string;
		npm_config_prefix: string;
		npm_config_npm_version: string;
		LOG_JSON: string;
		TERM: string;
		BROWSER_USE_LOGGING_LEVEL: string;
		npm_config_cache: string;
		KUBERNETES_PORT_443_TCP_ADDR: string;
		_PYI_LINUX_PROCESS_NAME: string;
		npm_config_node_gyp: string;
		PATH: string;
		WORKER_1: string;
		SESSION_API_KEY: string;
		VNC_GEOMETRY: string;
		NODE: string;
		npm_package_name: string;
		LMNR_BASE_URL: string;
		WORKER_2: string;
		KUBERNETES_PORT_443_TCP_PORT: string;
		DISPLAY: string;
		KUBERNETES_PORT_443_TCP_PROTO: string;
		TIKTOKEN_CACHE_DIR: string;
		LANG: string;
		VSCODE_PORT: string;
		LS_COLORS: string;
		TERM_PROGRAM: string;
		npm_lifecycle_script: string;
		OH_CONVERSATIONS_PATH: string;
		OH_BASH_EVENTS_DIR: string;
		SHELL: string;
		LMNR_FORCE_HTTP: string;
		npm_package_version: string;
		npm_lifecycle_event: string;
		PYTHON_VERSION: string;
		NOVNC_PORT: string;
		PROMPT_COMMAND: string;
		RUNTIME_ID: string;
		KUBERNETES_SERVICE_PORT_HTTPS: string;
		KUBERNETES_PORT_443_TCP: string;
		LMNR_PROJECT_API_KEY: string;
		npm_config_globalconfig: string;
		npm_config_init_module: string;
		PWD: string;
		KUBERNETES_SERVICE_HOST: string;
		LC_ALL: string;
		npm_execpath: string;
		OPENHANDS_BUILD_GIT_SHA: string;
		OH_ALLOW_CORS_ORIGINS_0: string;
		npm_config_global_prefix: string;
		OPENHANDS_BUILD_GIT_REF: string;
		npm_command: string;
		OH_ENABLE_VNC: string;
		CHROME_BIN: string;
		LOG_JSON_LEVEL_KEY: string;
		TMUX_PANE: string;
		CHROMIUM_FLAGS: string;
		EDITOR: string;
		INIT_CWD: string;
		NODE_ENV: string;
		[key: `PUBLIC_${string}`]: undefined;
		[key: `${string}`]: string | undefined;
	}
}

/**
 * This module provides access to environment variables set _dynamically_ at runtime and that are _publicly_ accessible.
 * 
 * |         | Runtime                                                                    | Build time                                                               |
 * | ------- | -------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
 * | Private | [`$env/dynamic/private`](https://svelte.dev/docs/kit/$env-dynamic-private) | [`$env/static/private`](https://svelte.dev/docs/kit/$env-static-private) |
 * | Public  | [`$env/dynamic/public`](https://svelte.dev/docs/kit/$env-dynamic-public)   | [`$env/static/public`](https://svelte.dev/docs/kit/$env-static-public)   |
 * 
 * Dynamic environment variables are defined by the platform you're running on. For example if you're using [`adapter-node`](https://github.com/sveltejs/kit/tree/main/packages/adapter-node) (or running [`vite preview`](https://svelte.dev/docs/kit/cli)), this is equivalent to `process.env`.
 * 
 * **_Public_ access:**
 * 
 * - This module _can_ be imported into client-side code
 * - **Only** variables that begin with [`config.kit.env.publicPrefix`](https://svelte.dev/docs/kit/configuration#env) (which defaults to `PUBLIC_`) are included
 * 
 * > [!NOTE] In `dev`, `$env/dynamic` includes environment variables from `.env`. In `prod`, this behavior will depend on your adapter.
 * 
 * > [!NOTE] To get correct types, environment variables referenced in your code should be declared (for example in an `.env` file), even if they don't have a value until the app is deployed:
 * >
 * > ```env
 * > MY_FEATURE_FLAG=
 * > ```
 * >
 * > You can override `.env` values from the command line like so:
 * >
 * > ```sh
 * > MY_FEATURE_FLAG="enabled" npm run dev
 * > ```
 * 
 * For example, given the following runtime environment:
 * 
 * ```env
 * ENVIRONMENT=production
 * PUBLIC_BASE_URL=http://example.com
 * ```
 * 
 * With the default `publicPrefix` and `privatePrefix`:
 * 
 * ```ts
 * import { env } from '$env/dynamic/public';
 * console.log(env.ENVIRONMENT); // => undefined, not public
 * console.log(env.PUBLIC_BASE_URL); // => "http://example.com"
 * ```
 * 
 * ```
 * 
 * ```
 */
declare module '$env/dynamic/public' {
	export const env: {
		[key: `PUBLIC_${string}`]: string | undefined;
	}
}
