# AlexNet CIFAR-10 (Optimized)

Small project: AlexNet-trained model for CIFAR-10 with a Flask backend and a static frontend.

## Project layout

- `backend/` - Flask app, model file (`alexnet_cifar10.pth`), and prediction code.
- `frontend/` - Static UI (`index.html`, `script.js`, `style.css`).

## Requirements

- Python 3.8+
- GPU optional (PyTorch will use CPU if CUDA is unavailable)

## Install dependencies

Run from the repository root (PowerShell or CMD):

```bash
python -m pip install -r backend/requirements.txt
```

If you use a virtual environment, activate it first.

## Run the backend server

From the repository root run:

```bash
python backend/app.py
```

This starts the Flask server on http://127.0.0.1:5000/ and serves the frontend.

## Open the frontend

- Open http://127.0.0.1:5000/ in your browser (backend serves `frontend/index.html`), or
- Open [frontend/index.html](frontend/index.html) directly in your browser for local testing.

## Test the prediction endpoint (curl example)

Replace `test.jpg` with your image path. The endpoint expects form field `image`:

```bash
curl -X POST "http://127.0.0.1:5000/predict" -F "image=@test.jpg"
```

Expected JSON output:

```json
{
  "prediction": "cat",
  "confidence": 87.32
}
```

## Notes

- Ensure `backend/alexnet_cifar10.pth` is present (the repo already contains it).
- If model load fails, check Python/PyTorch versions and `requirements.txt`.

If you want, I can also: run the server here, run a curl test, or add a simple CLI test script.
