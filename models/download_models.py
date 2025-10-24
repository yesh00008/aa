import os
import argparse
import datetime
from huggingface_hub import snapshot_download

def import_time():
    """Helper function to get current time"""
    return datetime.datetime.now()

# Define the models to download based on the models.ts file
OPEN_SOURCE_MODELS = [
    # Model ID, Provider, Name
    ("deepseek-ai/DeepSeek-V3", "DeepSeek", "DeepSeek V3"),
    ("EleutherAI/gpt-neox-20b", "EleutherAI", "GPT-NeoX"),
    ("meta-llama/CodeLlama-7b", "Meta", "CodeLlama"),
    ("meta-llama/Llama-2-7b", "Meta", "LLaMA 2"),
    ("meta-llama/Llama-3-8b", "Meta", "LLaMA 3"),
    ("tiiuae/falcon-180B", "TII", "Falcon 180B"),
    ("mistralai/Mistral-7B-v0.1", "Mistral AI", "Mistral 7B"),
    ("bigscience/bloom", "BigScience", "BLOOM"),
    ("google/t5-v1_1-base", "Google", "T5"),
    ("mosaicml/mpt-30b", "MosaicML", "MPT-30B"),
    ("Qwen/Qwen1.5-7B", "Alibaba", "Qwen 1.5"),
    ("facebook/rag-token-base", "Various", "RAG"),
]

def download_model(model_id, provider, name, output_dir, use_auth_token=None, retry_count=3):
    """
    Download a model from Hugging Face Hub with retry logic
    """
    print(f"Downloading {name} from {provider} (ID: {model_id})...")
    
    # Create provider directory if it doesn't exist
    provider_dir = os.path.join(output_dir, provider)
    os.makedirs(provider_dir, exist_ok=True)
    
    # Create model directory
    model_dir = os.path.join(provider_dir, name.replace(" ", "-"))
    os.makedirs(model_dir, exist_ok=True)
    
    # Create a README file with model information even before download
    readme_path = os.path.join(model_dir, "README.md")
    with open(readme_path, "w") as f:
        f.write(f"# {name}\n\n")
        f.write(f"Provider: {provider}\n\n")
        f.write(f"Model ID: {model_id}\n\n")
        f.write(f"Model Hub URL: https://huggingface.co/{model_id}\n\n")
    
    # Create our own status file
    status_path = os.path.join(model_dir, "download_status.md")
    
    # Try to download with retries
    for attempt in range(retry_count):
        try:
            # Download the model
            snapshot_download(
                repo_id=model_id,
                local_dir=model_dir,
                token=use_auth_token,
                ignore_patterns=["*.safetensors", "*.bin", "*.pt", "*.gguf", "*.msgpack"],  # Only download essential files
                local_files_only=False,  # Force online check
                resume_download=True,     # Resume partial downloads
            )
            print(f"✅ Successfully downloaded {name} to {model_dir}")
            
            # Update README with success information
            with open(readme_path, "a") as f:
                f.write(f"\n## Download Status\n\n")
                f.write(f"✅ Successfully downloaded model configuration files on {os.path.basename(__file__)}\n")
            
            # Create our own status file with success information
            with open(status_path, "w") as f:
                f.write(f"# Download Status for {name}\n\n")
                f.write(f"Status: Success\n\n")
                f.write(f"Downloaded on: {import_time().strftime('%Y-%m-%d %H:%M:%S')}\n\n")
                f.write(f"Files downloaded: {len([f for f in os.listdir(model_dir) if os.path.isfile(os.path.join(model_dir, f))])}\n")
            
            return True
            
        except Exception as e:
            if attempt < retry_count - 1:
                print(f"⚠️ Attempt {attempt + 1}/{retry_count} failed for {name}: {str(e)}")
                print(f"   Retrying in 5 seconds...")
                import time
                time.sleep(5)
            else:
                print(f"❌ Failed to download {name} after {retry_count} attempts: {str(e)}")
                
                # Update README with failure information
                with open(readme_path, "a") as f:
                    f.write(f"\n## Download Status\n\n")
                    f.write(f"❌ Failed to download model: {str(e)}\n\n")
                    f.write(f"To manually download this model, visit: https://huggingface.co/{model_id}\n")
                    
                    # Add special instructions for gated models
                    if "access" in str(e).lower() or "permission" in str(e).lower() or "token" in str(e).lower():
                        f.write(f"\n**Note:** This appears to be a gated model that requires authentication.\n")
                        f.write(f"Please visit the model page and accept the terms of use, then try again with a Hugging Face token.\n")
                
                # Create our own status file with failure information
                with open(status_path, "w") as f:
                    f.write(f"# Download Status for {name}\n\n")
                    f.write(f"Status: Failed\n\n")
                    f.write(f"Error: {str(e)}\n\n")
                    f.write(f"Attempted on: {import_time().strftime('%Y-%m-%d %H:%M:%S')}\n\n")
                    
                    # Add special instructions for gated models
                    if "access" in str(e).lower() or "permission" in str(e).lower() or "token" in str(e).lower():
                        f.write(f"**Note:** This appears to be a gated model that requires authentication.\n")
                        f.write(f"Please visit the model page and accept the terms of use, then try again with a Hugging Face token.\n")
                
                return False

def main():
    parser = argparse.ArgumentParser(description="Download AI models from Hugging Face Hub")
    parser.add_argument("--output_dir", type=str, default="./models", help="Directory to save the models")
    parser.add_argument("--token", type=str, help="Hugging Face authentication token for accessing gated models")
    parser.add_argument("--model", type=str, help="Specific model to download (e.g., 'DeepSeek V3'). If not specified, all models will be downloaded.")
    parser.add_argument("--retry", type=int, default=3, help="Number of retry attempts for each model download")
    args = parser.parse_args()
    
    # Create output directory if it doesn't exist
    os.makedirs(args.output_dir, exist_ok=True)
    
    print(f"Downloading models to {os.path.abspath(args.output_dir)}")
    print(f"This may take a while depending on your internet connection...\n")
    
    # Track successful and failed downloads
    successful = []
    failed = []
    
    # Filter models if a specific model is requested
    models_to_download = OPEN_SOURCE_MODELS
    if args.model:
        models_to_download = [m for m in OPEN_SOURCE_MODELS if args.model.lower() in m[2].lower()]
        if not models_to_download:
            print(f"No models found matching '{args.model}'. Available models:")
            for _, _, name in OPEN_SOURCE_MODELS:
                print(f"  - {name}")
            return
    
    # Download each model
    for model_id, provider, name in models_to_download:
        success = download_model(model_id, provider, name, args.output_dir, args.token, args.retry)
        if success:
            successful.append(name)
        else:
            failed.append(name)
    
    # Print summary
    print("\nDownload process completed!")
    print(f"\nSuccessful downloads ({len(successful)}/{len(models_to_download)}):")
    for name in successful:
        print(f"  ✅ {name}")
    
    if failed:
        print(f"\nFailed downloads ({len(failed)}/{len(models_to_download)}):")
        for name in failed:
            print(f"  ❌ {name}")
        print("\nCheck the README.md files in each model directory for more information on failed downloads.")

if __name__ == "__main__":
    main()