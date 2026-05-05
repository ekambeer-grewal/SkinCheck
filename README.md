# SkinCheck — Skin Cancer Analysis System

A full-stack machine learning application that classifies dermoscopic skin lesion images across **7 diagnostic categories** using three independently trained models. Built for CSC310.

> **Medical Disclaimer:** This tool is for research and educational purposes only. It does not constitute medical advice, diagnosis, or treatment. Always consult a qualified dermatologist.

---

## What It Does

A user uploads a dermoscopic image through the web interface. The image is sent to a FastAPI backend where it is preprocessed and passed through three models simultaneously. The frontend displays each model's top prediction and confidence level as an animated chart, along with a full probability distribution across all 7 skin lesion classes.

**The 7 classes it can identify:**

| Code | Full Name |
|------|-----------|
| `akiec` | Actinic Keratosis |
| `bcc` | Basal Cell Carcinoma |
| `bkl` | Benign Keratosis |
| `df` | Dermatofibroma |
| `mel` | Melanoma |
| `nv` | Melanocytic Nevi |
| `vasc` | Vascular Lesion |

---

## Models

| Model | Architecture | Test Accuracy |
|-------|-------------|---------------|
| Neural Network | ResNet-50 (fine-tuned, ImageNet pretrained) | 0.74 (0.72–0.76) |
| K-Nearest Neighbors | KNN (k=11) on ResNet-50 embeddings | 0.66 (0.64–0.69) |
| Decision Tree | Depth-30 tree on ResNet-50 embeddings | 0.50 (0.47–0.52) |

Two classical models use 2048-dimensional feature embeddings extracted from a frozen ResNet-50 backbone. Embeddings are scaled with a fitted `StandardScaler` before inference.

---

## Dataset

**HAM10000** — Human Against Machine with 10,000 training images  
Source: [ISIC Archive](https://www.isic-archive.com/)

| Split | Images |
|-------|--------|
| Train | 7,991 |
| Val | 2,024 |
| Test | 1,512 |

Processed data, embeddings, saved models, and figures are stored on Google Drive:  
**[Project Drive Folder](https://drive.google.com/drive/folders/1BLGb5wjgMQeXWYdRr1b3bZtpQxEuwB7D?usp=sharing)**

---

## File Structure

```
SkinCheck/
│
├── backend/                        # FastAPI inference server
│   ├── app.py                      # API entry point — /predict endpoint
│   ├── class_names.json            # Maps class codes to indices
│   │
│   ├── models/
│   │   ├── nn_resnet50_best.pt     # Fine-tuned ResNet-50 weights
│   │   ├── knn.joblib              # Trained KNN model
│   │   ├── decision_tree.joblib    # Trained Decision Tree model
│   │   └── scaler.joblib           # StandardScaler fitted on train embeddings
│   │
│   └── util/
│       ├── preprocess.py           # Resize, normalize image → tensor (224×224)
│       ├── feature_extraction.py   # Extract 2048-dim ResNet-50 embeddings
│       └── predict.py              # Run all 3 models, format results
│
├── frontend/                       # React + Vite + Tailwind UI
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   │
│   └── src/
│       ├── main.jsx                # React entry point
│       ├── App.jsx                 # Phase state machine (splash → main)
│       ├── index.css               # Global styles and CSS variables
│       │
│       ├── pages/
│       │   ├── SplashPage.jsx      # Animated landing screen
│       │   └── MainPage.jsx        # Analysis dashboard
│       │
│       ├── components/
│       │   ├── AppHeader.jsx       # Top navbar
│       │   ├── BackgroundFX.jsx    # Ambient drifting glows
│       │   ├── DisclaimerModal.jsx # Medical warning overlay
│       │   ├── DnaLogo.jsx         # Animated DNA SVG logo
│       │   ├── ParticleField.jsx   # Floating particles (splash)
│       │   ├── PieChart.jsx        # Animated donut chart per model
│       │   ├── ResultsSummary.jsx  # Consensus summary + distribution bars
│       │   ├── StatusBar.jsx       # Bottom status strip
│       │   └── UploadZone.jsx      # Drag-and-drop image upload
│       │
│       ├── hooks/
│       │   ├── useImageUpload.js   # File selection, drag-drop, preview URL
│       │   └── usePrediction.js    # API call lifecycle (idle→loading→success)
│       │
│       └── utils/
│           └── api.js              # predictImage(), topPrediction(), class map
│
└── notebooks/                      # Google Colab training & analysis notebooks
    ├── DataLoading.ipynb
    ├── eda.ipynb
    ├── preprocessing.ipynb
    └── models.ipynb
```

---

## How to Run

### Prerequisites

- Python 3.9+
- Node.js 18+


---

### 1. Start the Backend

```bash
cd backend
pip install fastapi
pip install uvicorn
pip install torch
pip install torchvision
pip install Pillow
pip install scikit-learn
pip install joblib
pip install uvicorn app:app --reload --port 8000
```

The API will be running at `http://localhost:8000`  
You can verify it at `http://localhost:8000/` — should return `{"message": "Skin Disease API is running"}`

---

### 2. Start the Frontend

```bash
cd frontend
npm install
npm run dev
```

The app will be running at `http://localhost:3000`

---

### 3. Using the App

1. The splash screen loads with an animated SkinCheck logo — click **Initialize Analysis**
2. Read and acknowledge the medical disclaimer
3. Drag and drop a dermoscopy image onto the upload zone, or click to browse
4. Click **Analyze**
5. Three animated charts will display each model's top prediction and confidence level
6. A summary panel below shows whether the models agree or diverge, plus the full probability distribution from the Neural Network

---

## API Reference

### `POST /predict`

Accepts a multipart image upload, returns predictions from all three models.

**Request**
```
Content-Type: multipart/form-data
Body: file=<image>
```

**Response**
```json
{
  "success": true,
  "predictions": {
    "cnn": {
      "akiec": 0.02,
      "bcc": 0.71,
      "bkl": 0.05,
      "df": 0.01,
      "mel": 0.14,
      "nv": 0.04,
      "vasc": 0.03
    },
    "knn":           { "...same shape..." },
    "decision_tree": { "...same shape..." }
  }
}
```

---

## Requirements

### Backend
```
fastapi
uvicorn
torch
torchvision
Pillow
scikit-learn
joblib
numpy
```

### Frontend
```
react 18
vite 5
tailwindcss 3
axios
```

---

## Notebooks

All notebooks are designed to run on **Google Colab** with Drive mounted.

| Notebook | Purpose |
|----------|---------|
| `DataLoading.ipynb` | Load HAM10000, create train/val/test splits, save label maps |
| `eda.ipynb` | Class distribution, sample images, scatter matrix, dimension checks |
| `models.ipynb` | Train ResNet-50, Decision Tree, KNN; extract embeddings; save models |
| `preprocessing.ipynb` | Process the images, create embredding for classical models|

---

# Video of running app: 

https://github.com/user-attachments/assets/cb7f93d0-d1cd-4b7b-99b0-391891f9aaef



## Author

**Ekambeer Grewal** — CSC310
