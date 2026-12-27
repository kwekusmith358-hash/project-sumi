set -eo pipefail
python sound.py
node film.cjs | ffmpeg -y -v error -f rawvideo -video_size 1080x1200 -framerate 24 -pix_fmt rgba -i - -i foley.wav -c:v libx264 -crf 15 -threads 4 -preset fast -pix_fmt yuv420p -c:a aac -b:a 112k -movflags +faststart SUMI05.mp4
