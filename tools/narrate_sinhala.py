"""Reads the words of the videos aloud in Sinhala. videos.mjs starts it.
Usage: python narrate_sinhala.py <words.json> <folder for the sound files> <folder for the voice>

Program: Piper (GPL-3.0). Voice: Sinhala TTS Piper Version 1 (GPL-3.0), trained by Intellisr on recordings of
Mr Ashoka Weerawardhana, made by the Access to Success Organization: https://huggingface.co/intellisr/sinhala-tts-piper-v1"""
import hashlib, json, logging, os, sys, urllib.request, wave

FROM = "https://huggingface.co/intellisr/sinhala-tts-piper-v1/resolve/aecd28735028f6653084c41a696d233d81d8e300/"
FILES = {
    "model.onnx": "9cb7aa530c19a7e948d34cb2c1cb4b31b8a45fd3d4095158540edf922b2018be",
    "model.onnx.json": "bc9144e155890466ee483a3c7bba61586ea6496b37da09bd2e62d0eb058dbbf5",
}


def is_right(path, wanted):
    if not os.path.exists(path):
        return False
    with open(path, "rb") as f:
        return hashlib.sha256(f.read()).hexdigest() == wanted


def get_voice(folder):
    os.makedirs(folder, exist_ok=True)
    for name, wanted in FILES.items():
        path = os.path.join(folder, name)
        if is_right(path, wanted):
            continue
        print(f"Downloading {name} for the Sinhala voice (first use only)", flush=True)
        try:
            urllib.request.urlretrieve(FROM + name, path)
        except OSError as error:
            sys.exit(f"STOP: The Sinhala voice could not be downloaded from {FROM} ({error})")
        if not is_right(path, wanted):
            sys.exit(f"STOP: {name} was not downloaded correctly. Run the command again")
    return os.path.join(folder, "model.onnx")


words, out, folder = sys.argv[1:]
path = get_voice(folder)
from piper_tts import PiperVoice, SynthesisConfig

logging.disable(logging.WARNING)
voice, calm = PiperVoice.load(path), SynthesisConfig(length_scale=1.2)
count = 0
with open(words, encoding="utf-8") as f:
    videos = json.load(f)
for video in videos:
    for i, beat in enumerate(video["beats"]):
        with wave.open(os.path.join(out, f"{video['id']}-{i}.wav"), "wb") as sound:
            # The voice reads the invisible joiner (U+200D) as a gap in the middle of a word.
            voice.synthesize_wav((beat.get("s") or beat["c"]).replace("\u200d", ""), sound, syn_config=calm)
        count += 1
print("wavs:", count)
