import { copyFile, mkdir, readdir, stat } from 'node:fs/promises';
import { resolve } from 'node:path';

const publicDirectory = resolve('public');
await stat(resolve(publicDirectory, 'pneumonia_detection_model.tflite'));
const vendor = resolve(publicDirectory, 'vendor');
await mkdir(vendor, { recursive: true });

const packageDirectory = (name) => resolve('node_modules', '@tensorflow', name);
await Promise.all([
  copyFile(resolve(packageDirectory('tfjs-core'), 'dist/tf-core.min.js'), resolve(vendor, 'tf-core.min.js')),
  copyFile(resolve(packageDirectory('tfjs-backend-cpu'), 'dist/tf-backend-cpu.min.js'), resolve(vendor, 'tf-backend-cpu.min.js')),
  copyFile(resolve(packageDirectory('tfjs-tflite'), 'dist/tf-tflite.min.js'), resolve(vendor, 'tf-tflite.min.js')),
]);

const liteDirectory = packageDirectory('tfjs-tflite');
let runtimeFiles = [];
for (const name of ['dist', 'wasm']) {
  const directory = resolve(liteDirectory, name);
  const names = await readdir(directory).catch((error) => {
    if (error.code !== 'ENOENT') throw error;
    return [];
  });
  for (const file of names.filter((file) => /^tflite_web_api_cc.*\.(js|wasm)$/.test(file))) {
    await copyFile(resolve(directory, file), resolve(vendor, file));
    runtimeFiles.push(file);
  }
}
if (!runtimeFiles.some((file) => file.endsWith('.wasm'))) throw new Error('The TensorFlow Lite WebAssembly runtime is missing.');
