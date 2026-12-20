import react from '@vitejs/plugin-react';
import { glob } from 'glob';
import { fileURLToPath } from 'node:url';
import { extname, relative, resolve } from 'path';
import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';
import vitePluginExternal from 'vite-plugin-external';
import { libInjectCss } from 'vite-plugin-lib-inject-css';
import pkg from './package.json' with { type: 'json' };

export default defineConfig({
	build: {
		lib: {
			entry: resolve(import.meta.dirname, 'src/index.ts'),
			formats: ['es'],
		},
		outDir: resolve(import.meta.dirname, './dist'),
		rollupOptions: {
			input: Object.fromEntries(
				glob
					.sync('src/**/*.{ts,tsx}', {
						ignore: [
							'src/**/*.spec.{ts,tsx}',
							'src/**/*.stories.{ts,tsx}',
							'src/**/*.test.{ts,tsx}',
							'src/**/*.d.{ts,tsx}',
						],
					})
					.map((file) => {
						return [
							relative(
								'src',
								file.slice(0, file.length - extname(file).length)
							),
							fileURLToPath(new URL(file, import.meta.url)),
						];
					})
			),
			output: {
				assetFileNames: ({ name }) => {
					if (name === 'PreviewProvider.css') {
						return '_PreviewProvider.css';
					}

					return `${name}`;
				},
				entryFileNames: '[name].js',
			},
		},
	},
	oxc: {
		jsx: {
			development: false,
		},
	},
	plugins: [
		libInjectCss(),
		vitePluginExternal({
			externalizeDeps: [
				...Object.keys({
					...pkg.dependencies,
					...pkg.devDependencies,
					...pkg.peerDependencies,
				}),
				'react-dom',
				'react/jsx-dev-runtime',
				'react/jsx-runtime',
			],
			nodeBuiltins: true,
		}),
		react(),
		dts({ include: ['src/**/!(*.spec|*.stories|*.test|*.d).{ts,tsx}'] }),
	],
	resolve: {
		tsconfigPaths: true,
	},
});
