# Author : Ekambeer Grewal
# Preprocess the image by resizing it, convert to tensor and normalize it.
# Date : 05/04/2026

from PIL import Image
import torchvision.transforms as transforms

# ResNet-50 standard input dimensions
IMG_SIZE = 224

# ImageNet normalization statistics — required for pretrained ResNet-50
IMAGENET_MEAN = [0.485, 0.456, 0.406]
IMAGENET_STD  = [0.229, 0.224, 0.225]

# Image preprocessing pipeline for inference
# Resizes image to 224x224, converts to tensor, and normalizes using ImageNet stats
transform = transforms.Compose([
    transforms.Resize((IMG_SIZE, IMG_SIZE)),  # Resize to ResNet-50 input size
    transforms.ToTensor(),                     # Convert PIL image to tensor [0, 1]
    transforms.Normalize(IMAGENET_MEAN, IMAGENET_STD)  # Normalize to ImageNet distribution
])

def preprocess_image(image: Image.Image):
    """
    Preprocess a single image for model inference.
    
    Args:
        image: PIL Image object
        
    Returns:
        torch.Tensor of shape (1, 3, 224, 224) — batch of 1 image ready for model
    """
    image = image.convert("RGB")  # Ensure 3-channel RGB (no alpha)
    return transform(image).unsqueeze(0)  # Apply transforms and add batch dimension