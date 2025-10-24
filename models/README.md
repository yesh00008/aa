# AI Models Downloader

This directory contains scripts to download the open-source AI models used in the application. The models are downloaded from the Hugging Face Hub and stored in a structured format.

## Models to Download

The following open-source models will be downloaded:

- DeepSeek V3 (DeepSeek)
- GPT-NeoX (EleutherAI)
- CodeLlama (Meta)
- LLaMA 2 (Meta)
- LLaMA 3 (Meta)
- Falcon 180B (TII)
- Mistral 7B (Mistral AI)
- BLOOM (BigScience)
- T5 (Google)
- MPT-30B (MosaicML)
- Qwen 1.5 (Alibaba)
- RAG (Various)

## Prerequisites

1. Python 3.8 or higher
2. Install the required dependencies:

```bash
pip install -r requirements.txt
```

3. (Optional) Hugging Face authentication token for accessing gated models like LLaMA. You can get this from your [Hugging Face account settings](https://huggingface.co/settings/tokens).

## Usage

To download all models:

```bash
python download_models.py
```

To download a specific model:

```bash
python download_models.py --model "LLaMA 3"
```

To specify a custom output directory:

```bash
python download_models.py --output_dir ./custom_models_dir
```

To use a Hugging Face authentication token for gated models:

```bash
python download_models.py --token YOUR_HF_TOKEN
```

To set the number of retry attempts for downloads:

```bash
python download_models.py --retry 5
```

Combining multiple options:

```bash
python download_models.py --model "Mistral" --output_dir ./my_models --token YOUR_HF_TOKEN --retry 3
```

## Notes

- The script will download model configuration files but will ignore large weight files (*.safetensors, *.bin, *.pt, *.gguf) to save space. This is useful for exploring model architectures without downloading the full weights.
- To download complete models including weights, remove the `ignore_patterns` parameter in the `download_model` function in `download_models.py`.
- Downloading all models with weights will require significant disk space (several TB) and bandwidth.
- Some models like LLaMA require authentication to download.

## Directory Structure

Models will be organized by provider:

```
models/
├── DeepSeek/
│   └── DeepSeek-V3/
├── EleutherAI/
│   └── GPT-NeoX/
├── Meta/
│   ├── CodeLlama/
│   ├── LLaMA-2/
│   └── LLaMA-3/
└── ...
```

Each model directory will contain a README.md file with basic information about the model.