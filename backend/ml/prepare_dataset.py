
import pandas as pd
from pathlib import Path
from sklearn.model_selection import train_test_split

# Project directories
PROJECT_ROOT = Path(__file__).resolve().parents[2]
RAW_DIR = PROJECT_ROOT / "data" / "raw" / "fakenewsnet"
PROCESSED_DIR = PROJECT_ROOT / "data" / "processed"

PROCESSED_DIR.mkdir(parents=True, exist_ok=True)


def normalize_title(title):
    """Normalize headlines for duplicate detection."""
    return (
        str(title)
        .lower()
        .strip()
        .replace("\n", " ")
    )


def load_dataset():
    frames = []

    for file in RAW_DIR.glob("*.csv"):
        df = pd.read_csv(file)

        # Labels: 0 = Real, 1 = Fake
        df["label_encoded"] = 1 if "_fake" in file.name else 0
        df["source_file"] = file.name

        df = df[["title", "label_encoded", "source_file"]]
        df = df.rename(columns={"title": "text"})

        frames.append(df)

    if not frames:
        raise FileNotFoundError(f"No CSV files found in {RAW_DIR}")

    return pd.concat(frames, ignore_index=True)


def clean_dataset(df):
    df = df.dropna(subset=["text"]).copy()
    df["text"] = df["text"].astype(str).str.strip()
    df = df[df["text"] != ""]

    df["normalized_title"] = (
        df["text"]
        .str.lower()
        .str.replace(r"\s+", " ", regex=True)
        .str.replace(r"[^\w\s]", "", regex=True)
    )

    # Remove all normalized headlines with conflicting labels
    label_counts = df.groupby("normalized_title")["label_encoded"].nunique()
    conflicting_titles = label_counts[label_counts > 1].index

    print(f"Conflicting headline groups removed: {len(conflicting_titles)}")

    df = df[~df["normalized_title"].isin(conflicting_titles)]

    # Remove same-label duplicates, keeping one record
    before = len(df)
    df = df.drop_duplicates(subset=["normalized_title"], keep="first")
    print(f"Same-label duplicate records removed: {before - len(df)}")

    df = df[["text", "label_encoded"]].reset_index(drop=True)

    return df


def split_dataset(df):
    train_df, temp_df = train_test_split(
        df,
        test_size=0.30,
        random_state=42,
        stratify=df["label_encoded"]
    )

    val_df, test_df = train_test_split(
        temp_df,
        test_size=0.50,
        random_state=42,
        stratify=temp_df["label_encoded"]
    )

    return train_df, val_df, test_df


def main():
    print("VerifyAI - Dataset Preparation")
    print("=" * 40)

    df = load_dataset()
    print(f"Original records: {len(df)}")

    df = clean_dataset(df)
    print(f"Cleaned records: {len(df)}")

    train_df, val_df, test_df = split_dataset(df)

    train_df.to_csv(PROCESSED_DIR / "train.csv", index=False)
    val_df.to_csv(PROCESSED_DIR / "val.csv", index=False)
    test_df.to_csv(PROCESSED_DIR / "test.csv", index=False)

    print("\nDataset split:")
    print(f"Training: {len(train_df)}")
    print(f"Validation: {len(val_df)}")
    print(f"Testing: {len(test_df)}")

    print("\nTraining label distribution:")
    print(train_df["label_encoded"].value_counts().sort_index())

    print("\nSaved files:")
    print(PROCESSED_DIR)


if __name__ == "__main__":
    main()
