#!/bin/bash
set -e
V=~/workspace/coingecko-track2/analytics/video
S=~/workspace/coingecko-track2/analytics/assets/screenshots
FONT=/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf

# captions (one file per segment, avoids drawtext escaping)
printf '%s' "Long-Tail Risk Radar — daily risk leaderboard for long-tail Solana tokens" > cap1.txt
printf '%s' "7 Dec 2026 board: 9 scored · riskiest AVA 59 · safest BONK 21" > cap2.txt
printf '%s' "AVA memo — full checklist: volatility 290%, top-10 hold 77.0%" > cap3.txt
printf '%s' "Calibration anchors: BONK 79 · JUP 66 · USDC 76 safety" > cap4.txt
printf '%s' "Daily digest — riskiest and safest on one page" > cap5.txt

# seg <img> <dur> <panrange> <capfile> <audio> <out>
seg() {
  ffmpeg -y -v error -loop 1 -framerate 30 -t "$2" -i "$1" -i "$5" -filter_complex \
    "[0:v]scale=1280:-2,crop=1280:720:0:'$3*t/$2',drawtext=fontfile=$FONT:textfile=$4:fontsize=26:fontcolor=white:box=1:boxcolor=black@0.55:boxborderw=14:x=(w-text_w)/2:y=h-66[v]" \
    -map "[v]" -map 1:a -t "$2" -c:v libx264 -pix_fmt yuv420p -crf 20 -c:a aac -b:a 128k -shortest "$6"
  echo "built $6"
}
seg "$S/01-leaderboard.png" 25.24 0    cap1.txt chunk1.mp3 seg1.mp4
seg "$S/01-leaderboard.png" 22.76 180  cap2.txt chunk2.mp3 seg2.mp4
seg "$S/02-token-ava.png"   18.00 680  cap3.txt chunk3.mp3 seg3.mp4
seg "$S/04-token-usdc.png"  17.56 280  cap4.txt chunk4.mp3 seg4.mp4
seg "$S/03-digest.png"      17.04 480  cap5.txt chunk5.mp3 seg5.mp4
printf "file '%s'\n" seg1.mp4 seg2.mp4 seg3.mp4 seg4.mp4 seg5.mp4 > concat.txt
ffmpeg -y -v error -f concat -safe 0 -i concat.txt -c:v libx264 -pix_fmt yuv420p -crf 20 -c:a aac -b:a 128k risk-radar-demo.mp4
echo "final:"; ffprobe -v error -show_entries format=duration,size -show_entries stream=codec_type,codec_name,width,height -of default=noprint_wrappers=1 risk-radar-demo.mp4
