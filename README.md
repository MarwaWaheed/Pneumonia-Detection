# Pneumonia Detection from Chest X-rays

A bilingual educational interface for a pneumonia classification project. The language switch supports English and Arabic and remembers the visitor’s preference. The website classifies X-rays in the browser using the trained model exported to TensorFlow Lite. Uploaded images remain in the browser.

## Publish the frontend

- **Vercel** Import this GitHub repository. The included `vercel.json` builds the browser runtime with `npm run build` and publishes the `public` folder. [Vercel build configuration](https://vercel.com/docs/builds/configure-a-build)
- **Render** Create a **Static Site**, connect the GitHub repository, set **Build Command** to `npm install && npm run build`, and set **Publish Directory** to `public`. [Render static sites](https://render.com/docs/static-sites)

For a local browser build, run `npm install` and `npm run build`, then serve `public/` with a static HTTP server. On the hosted site, the model loads on the first analysis. The optional examples display preset scores and are labeled separately from live results.

## Run the trained model locally

1. Install Python 3.11 (64-bit) if needed. On Windows, run `Install_Model_Support.cmd` and then `Launch.cmd`.
2. Select the `.keras` model exported by the training notebook or place `pneumonia_detection_model.keras` alongside `server.py`.
3. Select an X-ray and click **Analyze image**.

On other platforms, use `python -m pip install -r requirements.txt` and then `python server.py`. The inference server listens only on `127.0.0.1`. The notebook’s image preprocessing and classification threshold are retained. This project is for educational use.