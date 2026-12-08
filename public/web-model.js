'use strict';

const modelBase = new URL('./', document.currentScript.src);
let browserModel;

function loadScript(filename) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = new URL(`vendor/${filename}`, modelBase).href;
    script.onload = resolve;
    script.onerror = () => { script.remove(); reject(new Error('webModelUnavailable')); };
    document.head.append(script);
  });
}

async function initializeBrowserModel() {
  if (!globalThis.tf) await loadScript('tf-core.min.js');
  if (!tf.findBackend('cpu')) await loadScript('tf-backend-cpu.min.js');
  await tf.setBackend('cpu');
  if (!globalThis.tflite) await loadScript('tf-tflite.min.js');
  tflite.setWasmPath(new URL('vendor/', modelBase).href);
  return tflite.loadTFLiteModel(new URL('pneumonia_detection_model.tflite', modelBase).href, { numThreads: 1 });
}

async function predictInBrowser(image) {
  if (image.naturalWidth * image.naturalHeight > 25_000_000) throw new Error('imageDimensions');
  if (!browserModel) {
    browserModel = initializeBrowserModel().catch(() => {
      browserModel = undefined;
      throw new Error('webModelUnavailable');
    });
  }
  const model = await browserModel;
  const output = tf.tidy(() => {
    const rgb = tf.browser.fromPixels(image, 3);
    const resized = tf.image.resizeBilinear(rgb, [224, 224], false, true);
    return model.predict(resized.div(255).expandDims(0));
  });
  try {
    const tensor = output instanceof tf.Tensor ? output : Object.values(output)[0];
    const [score] = await tensor.data();
    if (tensor.size !== 1 || !Number.isFinite(score) || score < 0 || score > 1) throw new Error('failed');
    return { label: score >= 0.5 ? 'PNEUMONIA' : 'NORMAL', score };
  } finally {
    tf.dispose(output);
  }
}
