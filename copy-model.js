import fs from 'fs';
import path from 'path';

function copyRecursiveSync(src, dest) {
    const exists = fs.existsSync(src);
    const stats = exists && fs.statSync(src);
    const isDirectory = exists && stats.isDirectory();
    if (isDirectory) {
        if (!fs.existsSync(dest)) {
            fs.mkdirSync(dest, { recursive: true });
        }
        fs.readdirSync(src).forEach((childItemName) => {
            copyRecursiveSync(path.join(src, childItemName), path.join(dest, childItemName));
        });
    } else {
        fs.copyFileSync(src, dest);
    }
}

const source = path.join(process.cwd(), 'assets', 'sony_ps5_dualsense_controller');
const destination = path.join(process.cwd(), 'public', 'sony_ps5_dualsense_controller');

try {
    copyRecursiveSync(source, destination);
    console.log('Successfully copied model to public folder');
} catch (err) {
    console.error('Error copying model:', err);
    process.exit(1);
}
