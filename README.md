# Pneumonia Detection

A bilingual educational interface for a pneumonia classification project. The language switch supports English and Arabic, including right-to-left layout, and remembers the visitor’s preference. The static preview includes animated lungs, local image previews, and clearly labeled examples for both model classifications.

## Publish the frontend

- **Vercel** Import this GitHub repository. The included `vercel.json` publishes the `public` folder without a build step. [Vercel build configuration](https://vercel.com/docs/builds/configure-a-build)
- **Render** Create a **Static Site**, connect the GitHub repository, and set **Publish Directory** to `public`. Set **Build Command** to `true` if the form requires a command. [Render static sites](https://render.com/docs/static-sites)

The static site previews the user’s image in the browser. Its example scores are preset. The trained model file is required to classify a newly selected image.

## Run the trained model locally

1. Install Python 3.11 (64-bit) if needed. On Windows, run `Install_Model_Support.cmd` and then `Launch.cmd`.
2. Select the `.keras` model exported by the training notebook or place `pneumonia_detection_model.keras` alongside `server.py`.
3. Select an X-ray and click **Analyze image**.

On other platforms, use `python -m pip install -r requirements.txt` and then `python server.py`. The inference server listens only on `127.0.0.1`. The notebook’s image preprocessing and classification threshold are retained. This project is for educational use.
