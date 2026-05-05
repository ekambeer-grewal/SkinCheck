# Author : Ekambeer Grewal
# Extract the features by embedding tensor image from resnet
# Date : 05/04/2026

import torch
import torch.nn as nn
from torchvision import models

# Load ResNet50 backbone (same as training)
resnet = models.resnet50(weights=models.ResNet50_Weights.IMAGENET1K_V1)

# Remove final layer
resnet.fc = nn.Identity()

resnet.eval()

def extract_features(image_tensor):
    with torch.no_grad():
        embedding = resnet(image_tensor)
    return embedding.numpy()