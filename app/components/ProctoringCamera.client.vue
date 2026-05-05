<script setup>
import { ref, onMounted, onUnmounted } from "vue"
import {
  FaceDetector,
  ObjectDetector,
  FilesetResolver,
} from "@mediapipe/tasks-vision"

const emit = defineEmits(["anomaly"]);

const video = ref(null)
const canvas = ref(null)

let faceDetector = null
let objectDetector = null
let stream = null
let animationFrameId = null

// Alert flags
let multipleFaceAlertShown = false
let phoneAlertShown = false
let laptopAlertShown = false
let noFaceAlertShown = false;

let frameCount = 0

onMounted(async () => {
  await setupCamera()
  await setupMediaPipe()
  startDetection()
})

async function setupCamera() {
  stream = await navigator.mediaDevices.getUserMedia({
    video: true,
  })

  video.value.srcObject = stream

  return new Promise((resolve) => {
    video.value.onloadedmetadata = () => {
      video.value.play()
      resolve()
    }
  })
}

async function setupMediaPipe() {
  const vision = await FilesetResolver.forVisionTasks(
    "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.0/wasm"
  )

  // Face Detector
  faceDetector = await FaceDetector.createFromOptions(vision, {
    baseOptions: {
      modelAssetPath:
        "https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/1/blaze_face_short_range.tflite",
      delegate: "GPU",
    },
    runningMode: "VIDEO",
    scoreThreshold: 0.5,
  })

  // Object Detector
  objectDetector = await ObjectDetector.createFromOptions(vision, {
    baseOptions: {
      modelAssetPath:
        "https://storage.googleapis.com/mediapipe-models/object_detector/efficientdet_lite0/float16/1/efficientdet_lite0.tflite",
      delegate: "GPU",
    },
    runningMode: "VIDEO",
    scoreThreshold: 0.5,
  })
}

function startDetection() {
  const ctx = canvas.value.getContext("2d")

  async function detect() {
    if (!video.value || !faceDetector || !objectDetector) return

    const now = performance.now()

    // Face detection (every frame)
    const faceResults = faceDetector.detectForVideo(video.value, now)
    const faces = faceResults.detections

    // Object detection (every 5th frame for performance)
    let objects = []
    if (frameCount % 5 === 0) {
      const objectResults = objectDetector.detectForVideo(
        video.value,
        now
      )
      objects = objectResults.detections
    }
    frameCount++

    canvas.value.width = video.value.videoWidth
    canvas.value.height = video.value.videoHeight

    ctx.clearRect(0, 0, canvas.value.width, canvas.value.height)

    ctx.strokeStyle = "#fd4520"
    ctx.lineWidth = 3
    ctx.font = "16px Arial"
    ctx.fillStyle = "#fd4520"

    // 🚨 FACE CHECK
    if (faces.length > 1) {
      if (!multipleFaceAlertShown) {
        alert(
          "More than one person detected! Only one person should be present."
        )
        emit("anomaly",{type: "multiple-face"})
        multipleFaceAlertShown = true
      }
    } else {
      multipleFaceAlertShown = false
    }

    if (faces.length === 0) {
      if (!noFaceAlertShown) {
        alert("Candidate not present");
        emit("anomaly", { type: "no-face" })
        noFaceAlertShown = true;
      }
    } else {
      noFaceAlertShown = false;
    }

    // Draw face boxes
    faces.forEach((detection) => {
      const box = detection.boundingBox
      ctx.strokeRect(
        box.originX,
        box.originY,
        box.width,
        box.height
      )
    })

    // 🚨 OBJECT CHECK
    objects.forEach((detection) => {
      const category = detection.categories[0].categoryName
      const box = detection.boundingBox

      // Phone detection
      if (category === "cell phone") {
        if (!phoneAlertShown) {
          alert("Phone detected! Not allowed.")
          emit("anomaly", { type: "phone" });
          phoneAlertShown = true
        }
      } else {
        phoneAlertShown = false
      }

      // Laptop detection
      if (category === "laptop") {
        if (!laptopAlertShown) {
          alert("Laptop detected! Not allowed.");
          emit("anomaly", { type: "laptop" });
          laptopAlertShown = true
        }
      } else {
        laptopAlertShown = false
      }

      // Draw object box
      ctx.strokeRect(
        box.originX,
        box.originY,
        box.width,
        box.height
      )

      ctx.fillText(
        category,
        box.originX,
        box.originY - 5
      )
    })

    animationFrameId = requestAnimationFrame(detect)
  }

  detect()
}

onUnmounted(() => {
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId)
  }

  if (stream) {
    stream.getTracks().forEach((track) => track.stop())
  }

  if (video.value) {
    video.value.srcObject = null
  }
})
</script>

<template>
  <main>
    <div class="video-container">
      <video ref="video" autoplay playsinline></video>
      <canvas ref="canvas"></canvas>
    </div>
  </main>
</template>

<style scoped>
.video-container {
  position: relative;
  width: 640px; /* or 100% */
  height: 300px; /* or auto */
}

video {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none; /* important */
}
</style>
