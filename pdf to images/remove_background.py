from rembg import remove
from PIL import Image
import os

# Input logo files
logos = ["logo1.png", "logo2.png"]

# Output folder
output_folder = "logos_no_background"
os.makedirs(output_folder, exist_ok=True)

print("Removing backgrounds from logos...")

for logo_file in logos:
    if os.path.exists(logo_file):
        print(f"\nProcessing {logo_file}...")
        
        # Open the image
        input_image = Image.open(logo_file)
        
        # Remove background
        output_image = remove(input_image)
        
        # Save the result
        output_path = os.path.join(output_folder, logo_file)
        output_image.save(output_path)
        
        print(f"✓ Saved: {output_path}")
    else:
        print(f"✗ File not found: {logo_file}")

print(f"\nBackground removal complete! Logos saved to '{output_folder}' folder.")
