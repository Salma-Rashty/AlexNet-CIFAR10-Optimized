import torch
import torch.nn.functional as F
from torchvision import transforms
from PIL import Image
from model import AlexNet

classes = [
    'airplane', 'automobile', 'bird', 'cat', 'deer',
    'dog', 'frog', 'horse', 'ship', 'truck'
]

device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

model = AlexNet().to(device)
model.load_state_dict(torch.load("alexnet_cifar10.pth", map_location=device))
model.eval()

transform = transforms.Compose([
    transforms.Resize((32, 32)),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[0.4914, 0.4822, 0.4465],
        std=[0.2023, 0.1994, 0.2010]
    )
])

def predict_image(image_path):
    image = Image.open(image_path).convert("RGB")
    image = transform(image).unsqueeze(0).to(device)

    with torch.no_grad():
        outputs = model(image)
        probs = F.softmax(outputs, dim=1)
        confidence, predicted = torch.max(probs, 1)

    return classes[predicted.item()], float(confidence.item())
