import struct
import zlib

def create_png(width, height, color=(66, 133, 244)):
    def png_chunk(chunk_type, data):
        chunk_len = struct.pack('>I', len(data))
        chunk_crc = struct.pack('>I', zlib.crc32(chunk_type + data) & 0xffffffff)
        return chunk_len + chunk_type + data + chunk_crc

    # PNG signature
    signature = b'\x89PNG\r\n\x1a\n'
    
    # IHDR chunk
    ihdr_data = struct.pack('>IIBBBBB', width, height, 8, 2, 0, 0, 0)
    ihdr = png_chunk(b'IHDR', ihdr_data)
    
    # IDAT chunk (image data)
    raw_data = b''
    for y in range(height):
        raw_data += b'\x00'  # filter byte
        for x in range(width):
            # Create a simple gradient or solid color with a circle
            cx, cy = width // 2, height // 2
            dist = ((x - cx) ** 2 + (y - cy) ** 2) ** 0.5
            radius = min(width, height) // 2 - 2
            
            if dist <= radius:
                raw_data += bytes(color)
            else:
                raw_data += bytes([255, 255, 255])  # White background
    
    compressed = zlib.compress(raw_data, 9)
    idat = png_chunk(b'IDAT', compressed)
    
    # IEND chunk
    iend = png_chunk(b'IEND', b'')
    
    return signature + ihdr + idat + iend

# Generate 32x32 icon
png_32 = create_png(32, 32)
with open('32x32.png', 'wb') as f:
    f.write(png_32)

# Generate 128x128 icon
png_128 = create_png(128, 128)
with open('128x128.png', 'wb') as f:
    f.write(png_128)

with open('128x128@2x.png', 'wb') as f:
    f.write(png_128)

print("Icons generated successfully!")
