# Author : Ekambeer Grewal
# Predicts the type of skin cancer using Neural network, decision tree and KNN.
# Date : 05/04/2026

import torch
import torch.nn as nn
from torchvision import models
import joblib
import json

from .preprocess import preprocess_image
from .feature_extraction import extract_features

# Load class names
with open("class_names.json") as f:
    class_names = json.load(f)

# Load and build CNN model
checkpoint = torch.load("models/nn_resnet50_best.pt", map_location="cpu")
cnn_model = models.resnet50(weights=models.ResNet50_Weights.IMAGENET1K_V1)
num_classes = checkpoint.get("num_classes", len(class_names))
cnn_model.fc = nn.Linear(cnn_model.fc.in_features, num_classes)
cnn_model.load_state_dict(checkpoint["model_state_dict"])
cnn_model.eval()

knn_model = joblib.load("models/knn.joblib")
tree_model = joblib.load("models/decision_tree.joblib")


def predict_all(image):
    image_tensor = preprocess_image(image)

    # CNN Prediction
    with torch.no_grad():
        outputs = cnn_model(image_tensor)
        cnn_probs = torch.softmax(outputs, dim=1).numpy()[0]

    # Extract embeddings
    features = extract_features(image_tensor)  # shape (1, 2048)

    # Classical models
    knn_probs = knn_model.predict_proba(features)[0]
    tree_probs = tree_model.predict_proba(features)[0]

    return format_results(cnn_probs, knn_probs, tree_probs)


def format_results(cnn, knn, tree):
    def to_dict(probs):
        return {
            class_names[i]: float(probs[i])
            for i in range(len(class_names))
        }

    return {
        "cnn": to_dict(cnn),
        "knn": to_dict(knn),
        "decision_tree": to_dict(tree)
    }