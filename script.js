document.getElementById('generateBtn').addEventListener('click', generateImage);

async function generateImage() {
    const button = document.getElementById('generateBtn');
    const gallery = document.getElementById('gallery');

    button.disabled = true;
    button.innerText = "Loading Image...";

    gallery.innerHTML = '<p style="color:#8b949e;">Fetching image from S3...</p>';

    try {

        // Get all objects from bucket
        const data = await s3.listObjectsV2({
            Bucket: BUCKET_NAME
        }).promise();

        // Remove folders (if any)
        const files = data.Contents.filter(obj => !obj.Key.endsWith('/'));

        if (files.length === 0) {
            gallery.innerHTML = '<p>No images found in bucket.</p>';
            return;
        }

        // Pick one random image
        const randomIndex = Math.floor(Math.random() * files.length);
        const randomImage = files[randomIndex];

        // Image URL
        const imageUrl = `https://${BUCKET_NAME}.s3.amazonaws.com/${randomImage.Key}`;

        // Show only one image
        gallery.innerHTML = `
            <div class="gallery-card">
                <img src="${imageUrl}" alt="Random Image">
                <div class="info">
                    <p><strong>${randomImage.Key}</strong></p>
                    <p class="date">
                        ${new Date(randomImage.LastModified).toLocaleString()}
                    </p>
                </div>
            </div>
        `;

    } catch (error) {
        console.error(error);
        gallery.innerHTML =
            '<p style="color:red;">Failed to load image from S3.</p>';
    }

    button.disabled = false;
    button.innerText = "🔄 Generate Random Image";
}

// Don't load images automatically
// window.onload = generateImage;