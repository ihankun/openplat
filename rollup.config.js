import vue from 'rollup-plugin-vue'
import typescript from '@rollup/plugin-typescript';
import alias from '@rollup/plugin-alias';
import resolve from '@rollup/plugin-node-resolve';
import cjs from '@rollup/plugin-commonjs';
import path from 'path';
import { babel } from '@rollup/plugin-babel';
import terser from "@rollup/plugin-terser";
import postcss from "rollup-plugin-postcss";
import autoprefixer from 'autoprefixer';
import json from '@rollup/plugin-json';
export default {
  input: 'src/main.ts',
  output: [
    {
            file: 'dist/bundle.es.min.js',
            format: 'esm',
            sourcemap: true,
            plugins: [terser()],
        },
        {
            file: 'dist/bundle.es.js',
            format: 'esm',
            sourcemap: true,
            // plugins:[postcss()]
        }, {
            file: 'dist/bundle.cjs.js',
            format: 'cjs',
            sourcemap: true,
        }, {//iife
            file: 'dist/bundle.umd.js',
            format: 'umd',
            name: 'bundle',
            sourcemap: true
        }
    ],
      external: ['axios', 'vue','k-framework-vue','moment','lodash'],
    //   extract:"dist/css/index.css",
    //   treeshake:true,
    //   external:['lodash'] //告诉rollup不要将此lodash打包，而作为外部依赖
    plugins: [
        cjs(),
        resolve(),
        alias({
          entries: [
            { find: '@', replacement: path.resolve(__dirname, 'src') },
          ],
        }),
        typescript({
          tsconfig: './tsconfig.json',
        }),
        vue({
            css: false,
            // compileTemplate: false
        }),
        postcss({
            extensions:['.css','.scss','.less'],
            use:['sass',['less',{
                lessOptions: {
                    javascriptEnabled: true
                 }
            }]],
            plugins: [
              // 前缀
              autoprefixer(),
            ],
            // 把 css 拎出来
            extract: "css/index.css",
          }),
        babel({
            babelHelpers: 'bundled',
            exclude:['node_modules/**'],
            extensions :['.js', '.ts','.vue']
        }),
        json()
    ]
};
/**
 *  postcss({
        extensions: ['.css', '.scss', '.less'],
        use: ['sass', ['less', {
          lessOptions: {
             javascriptEnabled: true
          }
        }]],
    }),
 */