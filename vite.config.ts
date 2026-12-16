import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  const rootDir = import.meta.dirname;
  const usedSrcImages = new Set([
    'club_room_indian_hotel_1797319586303.jpg',
    'bengali_thali_fish_kalia_1797319584397.jpg',
    'indo_chinese_noodles_chilli_1797319584927.jpg',
    'tandoori_naan_biryani_1797319586085.jpg',
    'multi_cuisine_dining_1797318705126.jpg',
  ]);
  const unusedPublicArtifacts = [
    '56d1a685f97eeff866b38de0d9b979b5_dc9b12ca.png',
    'b55858a14b7364cf7cf8eb995d39a7fd_47ada65d.png',
    'Screenshot_20261215-130538_Firefox_459d861d.jpg',
    'Screenshot_20261215-135458_Firefox_d2aefd71.jpg',
    'Street_Scene_with_Parked_Trucks_c61bd878.png',
    'unnamed__7__55d7a8c7.webp',
    'Hotel_Golden_Leaf_44d1a28e.txt',
  ];

  return {
    base: '/',
    plugins: [
      react(),
      tailwindcss(),
      // Copies referenced src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." resolve cleanly on Cloudflare Pages & production hosts.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(rootDir, 'dist');
          const srcImagesDir = path.resolve(rootDir, 'src/assets/images');
          const distImagesDir = path.resolve(distDir, 'src/assets/images');

          if (fs.existsSync(distDir) && fs.existsSync(srcImagesDir)) {
            fs.mkdirSync(distImagesDir, {recursive: true});
            for (const file of fs.readdirSync(srcImagesDir)) {
              if (usedSrcImages.has(file)) {
                fs.copyFileSync(path.join(srcImagesDir, file), path.join(distImagesDir, file));
              }
            }
          }

          const distAistudioDir = path.resolve(distDir, 'assets/aistudio');
          if (fs.existsSync(distAistudioDir)) {
            for (const unusedFile of unusedPublicArtifacts) {
              const target = path.join(distAistudioDir, unusedFile);
              if (fs.existsSync(target)) {
                fs.rmSync(target, {force: true});
              }
            }
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(rootDir, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
