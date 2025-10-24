import os
import json

def check_models_status():
    """Check the status of downloaded models"""
    models_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), "models")
    
    if not os.path.exists(models_dir):
        print(f"Models directory not found at {models_dir}")
        return
    
    print(f"Checking models in {models_dir}...\n")
    
    # Track statistics
    providers = set()
    models_found = []
    
    # Walk through the directory structure
    for provider in os.listdir(models_dir):
        provider_dir = os.path.join(models_dir, provider)
        if not os.path.isdir(provider_dir):
            continue
            
        providers.add(provider)
        
        for model_name in os.listdir(provider_dir):
            model_dir = os.path.join(provider_dir, model_name)
            if not os.path.isdir(model_dir):
                continue
                
            # Check for status files to get model info
            readme_path = os.path.join(model_dir, "README.md")
            status_path = os.path.join(model_dir, "download_status.md")
            
            model_info = {
                "provider": provider,
                "name": model_name,
                "path": model_dir,
                "files": [f for f in os.listdir(model_dir) if os.path.isfile(os.path.join(model_dir, f))],
                "status": "Unknown",
                "details": ""
            }
            
            # First check our custom status file
            if os.path.exists(status_path):
                with open(status_path, "r", encoding="utf-8") as f:
                    content = f.read()
                    if "Status: Success" in content:
                        model_info["status"] = "Success"
                        # Extract download time if available
                        import re
                        time_match = re.search(r"Downloaded on: ([\d-]+ [\d:]+)", content)
                        if time_match:
                            model_info["details"] = f"Downloaded on {time_match.group(1)}"
                    elif "Status: Failed" in content:
                        model_info["status"] = "Failed"
                        # Extract error message if available
                        error_match = re.search(r"Error: (.+?)\n", content)
                        if error_match:
                            model_info["details"] = f"Error: {error_match.group(1)}"
            # Fall back to README.md
            elif os.path.exists(readme_path):
                with open(readme_path, "r", encoding="utf-8") as f:
                    content = f.read()
                    if "Successfully downloaded" in content:
                        model_info["status"] = "Success"
                    elif "Failed to download" in content:
                        model_info["status"] = "Failed"
            
            models_found.append(model_info)
    
    # Print summary
    print(f"Found {len(providers)} providers and {len(models_found)} models\n")
    
    for model in models_found:
        print(f"Model: {model['name']} (Provider: {model['provider']})")
        print(f"  Status: {model['status']}")
        if model['details']:
            print(f"  Details: {model['details']}")
        print(f"  Files: {len(model['files'])}")
        print(f"  Path: {model['path']}")
        print()

if __name__ == "__main__":
    check_models_status()