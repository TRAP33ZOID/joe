import fitz  # PyMuPDF
import os

# PDF file path
pdf_file = "JOELISA LOGISTICS (2).pdf"

# Output folder for images
output_folder = "pdf_images"
os.makedirs(output_folder, exist_ok=True)

# Convert PDF to images
print(f"Converting {pdf_file} to images...")
pdf_document = fitz.open(pdf_file)
page_count = len(pdf_document)

# Convert each page to an image
for page_num in range(page_count):
    page = pdf_document[page_num]
    
    # Render page to an image (matrix for higher resolution)
    mat = fitz.Matrix(2, 2)  # 2x zoom = 144 DPI (default is 72 DPI)
    pix = page.get_pixmap(matrix=mat)
    
    # Save the image
    image_path = os.path.join(output_folder, f"page_{page_num+1}.png")
    pix.save(image_path)
    print(f"Saved: {image_path}")

pdf_document.close()
print(f"\nConversion complete! {page_count} pages saved to '{output_folder}' folder.")
