from torchvision.datasets import CIFAR10
from torch.utils.data import DataLoader
from .transforms import transform_train, transform_test

def get_dataloaders(batch_size=128):

    train_dataset = CIFAR10(
        root="./data",
        train=True,
        download=True,
        transform=transform_train
    )

    test_dataset = CIFAR10(
        root="./data",
        train=False,
        download=True,
        transform=transform_test
    )

    train_loader = DataLoader(train_dataset, batch_size=batch_size, shuffle=True)
    test_loader = DataLoader(test_dataset, batch_size=batch_size, shuffle=False)

    return train_loader, test_loader
