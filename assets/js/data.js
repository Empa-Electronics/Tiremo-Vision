// Tiremo Vision site data: one source for the landing page, the capabilities page and the system pages.
// System pages and capabilities.html are generated from this file: run `node tools/build.js` after editing.
(function (root) {
const TV = {
  "SYSTEMS": [
    {
      "id": "a",
      "code": "SYS-A",
      "markets": [
        "industrial"
      ],
      "title": "One PCIe Card, Many Accelerators",
      "platform": "Zynq-7015 PCIe card",
      "tagline": "A single card loads a new FPGA accelerator in about 3 seconds while the PC keeps running.",
      "metric": {
        "v": "3.2 s",
        "l": "per accelerator switch, 6 of 6 live switches"
      },
      "chips": [
        "PL + Arm + host",
        "HLS kernels",
        "PCIe · VFIO"
      ],
      "marketLabel": "Test & measurement · Industrial PCs · Machine vision",
      "summary": "A Zynq-7015 PCIe card sits in an ordinary desktop PC and works as a fixed shell for FPGA accelerators. Each accelerator is one bitstream file built to the same rules, and the PC keeps as many of them as it needs. To switch, the PC sends the new bitstream over PCIe and the card reloads its programmable logic in about 3 seconds. No reboot, SD card change or JTAG cable is needed. A small loader on the card's Arm core checks every image, and if the new design does not answer, it puts the last working one back. The demo switches live between a video stabilizer and a face tracker, both running in the PL.",
      "highlights": [
        "One card holds any number of accelerators, one bitstream each.",
        "A switch takes 3.2 to 3.3 s, and 6 of 6 live switches in both directions succeeded.",
        "A damaged or unconfirmed design is replaced by the last good one automatically, so a failed update cannot leave the card dead.",
        "The PC talks to the card from user space through VFIO, with no kernel driver to build or sign."
      ],
      "specs": [
        [
          "Use cases",
          "Multi-function PCIe accelerator cards, safe field updates of FPGA designs, video stabilization, visual tracking"
        ],
        [
          "Platform",
          "Deico PCIe card, Zynq-7015 (xc7z015clg485-1), 1 GB DDR3, SD card boot"
        ],
        [
          "Compute",
          "Programmable logic for the accelerators, Arm Cortex-A9 bare-metal loader, host x86 CPU for capture and display"
        ],
        [
          "Models and algorithms",
          "Stabilizer: FAST-9 corners, 256-bit BRIEF, RANSAC, Kalman smoothing, bilinear warp. Tracker: KCF with FFT, Gaussian kernel, 3 scales"
        ],
        [
          "Inputs",
          "USB camera on the PC; bitstreams and frames over PCIe Gen1 x1"
        ],
        [
          "Outputs",
          "PC monitor; DMA at 220 MB/s to the card and 233 MB/s back"
        ],
        [
          "Software and tools",
          "Vivado and Vitis HLS 2025.2, Ubuntu 24.04 with VFIO, Python 3, OpenCV, GTK 3, GStreamer"
        ]
      ],
      "perf": [
        [
          "Switch time",
          "3.2–3.3 s",
          "live demo, 6 of 6 switches, both directions"
        ],
        [
          "Bitstream upload",
          "17 ms",
          "over PCIe Gen1 x1"
        ],
        [
          "Recovery from a damaged bitstream",
          "5.2 s",
          "4 KB corrupted with a valid header"
        ],
        [
          "Stabilizer",
          "29.8 FPS",
          "1280×720, 16.5 ms FPGA time per frame"
        ],
        [
          "Host CPU load",
          "~6 % of one core",
          "stabilizer running"
        ],
        [
          "Face tracker",
          "~1.6 ms / frame",
          "on the FPGA, 30 FPS live"
        ]
      ],
      "diagramAlt": "The host PC keeps a library of bitstreams and reaches the Zynq-7015 card over PCIe through VFIO. On the card, the XDMA endpoint and one accelerator at a time live in the PL, and the Arm loader checks each image and reloads the PL through PCAP.",
      "slug": "pcie-accelerator-switching",
      "steps": [
        "The PC keeps each accelerator as one bitstream file, and the demo launcher picks the one to run.",
        "To switch, the PC writes the new bitstream into the card's DDR over PCIe and leaves a LOAD command in a mailbox.",
        "The loader on the Arm core checks the length and CRC-32, then reloads the PL through PCAP.",
        "The new design's PCIe endpoint brings the link back. The PC rescans the bus and checks the device ID.",
        "The PC sends CONFIRM, and the loader keeps the new design. Without it, the loader restores the previous design after 15 s."
      ],
      "development": {
        "text": [
          "The card runs a fixed shell: the rules every design follows so that it can be swapped in. They cover the AMD XDMA PCIe endpoint, the BAR sizes, the DDR address map, and the PS ports and clocks that the boot design enables. The accelerators are written in Vitis HLS and built in Vivado 2025.2. A bare-metal loader on the Arm core handles the mailbox, the CRC check, the PCAP reload and the confirm-or-revert logic. On the PC, a Python stack reaches the card through VFIO, uploads bitstreams, retrains the PCIe link and runs both demos."
        ],
        "solvedIntro": "A few problems were solved along the way",
        "solved": [
          "The PC sizes PCIe address windows only once, at boot. The first tracker switch failed because its BAR was larger than the boot design's. Every design now uses BAR0 at 1 MB and BAR1 at 64 KB, and that became the shell contract.",
          "After a rescan, the Linux serial driver claimed the card before VFIO could. The tools now rebind it to vfio-pci.",
          "A half-open VFIO group blocked every retry with \"busy\". The DMA layer now closes it on failure.",
          "The confirm-or-revert loader turned a broken bitstream into a 5 s detour instead of a lost card."
        ],
        "next": "Next, a new boot image will be written to the SD card over PCIe, the switch will be brought under 2 s, and more accelerators will be added to the launcher."
      },
      "setup": [
        "Desktop PC with Ubuntu 24.04 and the card in a PCIe slot",
        "Deico Zynq-7015 PCIe card, which boots from its SD card before the PC starts",
        "USB camera on the PC, for the live input",
        "Monitor on the PC, for both demos and the switch screen"
      ],
      "resources": [
        {
          "links": [
            {
              "t": "Zynq-7000 SoC",
              "u": "https://www.amd.com/en/products/adaptive-socs-and-fpgas/soc/zynq-7000.html"
            }
          ],
          "d": "the device family"
        },
        {
          "links": [
            {
              "t": "DMA/Bridge Subsystem for PCI Express (PG195)",
              "u": "https://docs.amd.com/r/en-US/pg195-pcie-dma"
            }
          ],
          "d": "the XDMA endpoint IP"
        },
        {
          "links": [
            {
              "t": "Zynq-7000 SoC Technical Reference Manual (UG585)",
              "u": "https://docs.amd.com/r/en-US/ug585-zynq-7000-SoC-TRM"
            }
          ],
          "d": "PCAP and reconfiguration of the PL"
        },
        {
          "links": [
            {
              "t": "VFIO",
              "u": "https://docs.kernel.org/driver-api/vfio.html"
            }
          ],
          "d": "device access from user space in Linux"
        },
        {
          "links": [
            {
              "t": "OpenCV Zoo",
              "u": "https://github.com/opencv/opencv_zoo"
            }
          ],
          "d": "the YuNet and SFace face models"
        }
      ]
    },
    {
      "id": "b",
      "code": "SYS-B",
      "markets": [
        "defence"
      ],
      "title": "Air-to-All-Around Vision Tracking",
      "platform": "Versal AI Edge VEK280",
      "tagline": "An AI drone flies by its camera alone and makes a decision 60 times a second.",
      "metric": {
        "v": "60 FPS",
        "l": "1080p60 HDMI 2.1, every frame inferred"
      },
      "chips": [
        "AI Engine NPU + Arm",
        "YOLOv8s INT8/BF16",
        "Counter-UAV"
      ],
      "marketLabel": "Counter-UAV · Drone autonomy · ADAS testing",
      "summary": "A person flies a drone through a simulated town, and a second drone, controlled by AI, has only its own camera to work from. The VEK280 receives that camera feed over HDMI 2.1. It detects aircraft and ground objects with a YOLOv8s model on its AI Engine NPU, and sends flight commands back over Ethernet 60 times a second, either to chase the other drone or to escape from it. One screen shows the human pilot's view, and the other shows what the AI drone sees, with its detections and tracking state.",
      "highlights": [
        "Seeing, deciding and acting all run on one Versal AI Edge device, with flight commands sent back at 60 Hz.",
        "The board is never told where the other drone is. It works from vision alone.",
        "In Interceptor mode the AI drone chases, and in Hunter mode it escapes. It can fly as a quadcopter or a fixed-wing aircraft.",
        "The heavy layers run in INT8 and the detection heads in BF16, which keeps accuracy where it matters.",
        "The detectors were trained on open real-image datasets. The simulator is used only for testing."
      ],
      "specs": [
        [
          "Use cases",
          "Vision-based drone pursuit and evasion, ADAS perception testing"
        ],
        [
          "Platform",
          "VEK280 evaluation board, Versal AI Edge VE2802"
        ],
        [
          "Compute",
          "AI Engine NPU (304 AI Engines at 450 MHz), 2× Arm Cortex-A72, PL for video I/O"
        ],
        [
          "Models and algorithms",
          "YOLOv8s at 768×576 in INT8 + BF16 (13 classes), tracker with velocity prediction, chase and escape control law"
        ],
        [
          "Inputs",
          "HDMI 2.1 with the simulated drone camera at 1080p60; optional GNSS, IMU and airspeed"
        ],
        [
          "Outputs",
          "HDMI 2.1 AI view at 1080p; flight commands over Ethernet (UDP, 60 Hz)"
        ],
        [
          "Software and tools",
          "Vitis AI 6.1, Vivado, Vitis and PetaLinux 2025.2, C++ application, Three.js simulator"
        ]
      ],
      "perf": [
        [
          "Display rate",
          "60 FPS",
          "HDMI 2.1 in and out at 1080p60, every frame inferred once"
        ],
        [
          "Inference",
          "6.6–8.7 ms",
          "input preparation, NPU and decode, YOLOv8s at 768×576"
        ],
        [
          "NPU execution",
          "3.7–5.3 ms",
          "same model"
        ],
        [
          "Control loop",
          "60 Hz",
          "flight commands to the simulator over UDP"
        ]
      ],
      "diagramAlt": "The simulator PC sends the AI drone's camera over HDMI 2.1 to the VEK280. The PL receives it into LPDDR, the AI Engine NPU runs YOLOv8s, the Arm cores track and decide, and flight commands return over Ethernet.",
      "slug": "drone-vision-tracking",
      "steps": [
        "The simulator PC renders the AI drone's camera view and sends it at 1080p over HDMI 2.1.",
        "The HDMI 2.1 receiver in the programmable logic writes each frame to LPDDR. All engines share this memory through the network on chip.",
        "The Arm cores crop the model's region of the frame, scale it and quantize it once.",
        "The AI Engine NPU runs YOLOv8s, including box decoding, so the Arm cores get a ready table of boxes.",
        "The Arm cores run NMS, tracking and the chase or escape law, which turn the detections into a flight command.",
        "The AI view goes out on HDMI 2.1, and the command returns to the simulator over Ethernet at 60 Hz."
      ],
      "development": {
        "text": [
          "The system has three layers. The hardware platform has HDMI 2.1 receive and transmit paths with the NPU linked in, built with Vivado, Vitis and PetaLinux 2025.2. On top of it runs a Linux image with the Vitis AI 6.1 runtime and a C++ application on the Arm cores. The detector is trained in PyTorch on a PC, then Vitis AI quantizes and compiles it into an NPU snapshot that the application loads at start-up. The simulator is a Three.js town that renders the AI drone's camera and flies it with the commands from the board."
        ],
        "solvedIntro": "A few problems were solved along the way",
        "solved": [
          "Reading the NPU's raw outputs and decoding them in C++ keeps the display at 60 FPS. The generic post-processing path gives the same boxes at about 40 FPS.",
          "Moving the scaling step to the Arm NEON vector unit cut it from 5.6 ms to 3.2 ms per frame.",
          "Velocity prediction in the tracker cut the share of boxes left behind in a fast pan from 63 % to 23 %.",
          "The capture stage checks every frame for RGB or YCbCr, so a source that switches colour mode no longer turns the picture green."
        ],
        "next": "Next, crop, scaling and colour conversion will move from the Arm cores into a programmable logic kernel, which makes higher-quality scaling possible at 60 FPS."
      },
      "setup": [
        "VEK280 evaluation board, which runs capture, inference, tracking and control",
        "Simulator PC, which renders the town and both drones and sends the AI drone's camera over HDMI 2.1",
        "Gamepad for the human pilot",
        "Two monitors, one for the pilot's view and one for the AI view from the board",
        "Ethernet link for the flight commands"
      ],
      "resources": [
        {
          "links": [
            {
              "t": "VEK280 evaluation board",
              "u": "https://www.amd.com/en/products/adaptive-socs-and-fpgas/evaluation-boards/vek280.html"
            }
          ],
          "d": "board overview and documentation"
        },
        {
          "links": [
            {
              "t": "Versal AI Edge series",
              "u": "https://www.amd.com/en/products/adaptive-socs-and-fpgas/versal/ai-edge-series.html"
            }
          ],
          "d": "the device family"
        },
        {
          "links": [
            {
              "t": "AI Engine-ML architecture manual (AM020)",
              "u": "https://docs.amd.com/r/en-US/am020-versal-aie-ml"
            }
          ],
          "d": "how the AI Engines work"
        },
        {
          "links": [
            {
              "t": "Vitis AI documentation",
              "u": "https://vitisai.docs.amd.com/"
            }
          ],
          "d": "from a trained model to the NPU"
        },
        {
          "links": [
            {
              "t": "YOLOv8",
              "u": "https://docs.ultralytics.com/models/yolov8/"
            }
          ],
          "d": "the detector family"
        },
        {
          "links": [
            {
              "t": "three.js",
              "u": "https://threejs.org/"
            }
          ],
          "d": "the 3D engine behind the simulator"
        }
      ]
    },
    {
      "id": "c",
      "code": "SYS-C",
      "markets": [
        "defence"
      ],
      "title": "Air-to-Ground Surveillance",
      "platform": "Zynq UltraScale+ ZU7EV · ALINX Z7-A",
      "short": "ALINX Z7-A · ZU7EV",
      "tagline": "Four drone cameras, one person detector on the NPU and two live video outputs.",
      "metric": {
        "v": "4 × GMSL2",
        "l": "cameras into one detector, 100 % on the NPU"
      },
      "chips": [
        "NPU + Arm + GPU",
        "YOLOv8s INT8",
        "RTSP"
      ],
      "marketLabel": "Defence · Security · UAV operations",
      "summary": "Four GMSL2 cameras on a drone look at the ground below and stream into a single Zynq UltraScale+ ZU7EV over one 4-lane CSI-2 link. A YOLOv8s person detector runs entirely on the Vitis AI NPU in INT8. The results go out on DisplayPort and as a live H.264 RTSP stream, with every box drawn on the frame it was found in. One compact board handles capture, AI and streaming for airborne surveillance.",
      "highlights": [
        "A MAX96712 deserializer brings four GMSL2 cameras onto a single CSI-2 link.",
        "All 8.56 GMAC of YOLOv8s run on the NPU in INT8, with no fallback to the Arm cores.",
        "The detector was trained on about 29,000 person images, from street level up to drone altitude.",
        "Every box is drawn on its own frame, on DisplayPort and in the RTSP stream."
      ],
      "specs": [
        [
          "Use cases",
          "Air-to-ground person detection, live RTSP surveillance feed"
        ],
        [
          "Platform",
          "ALINX Z7-A board, Zynq UltraScale+ ZU7EV"
        ],
        [
          "Compute",
          "Vitis AI NPU in the PL, 4× Arm Cortex-A53, Mali-400 GPU"
        ],
        [
          "Models and algorithms",
          "YOLOv8s person detector (1 class) at 640×384 in INT8, 8.56 GMAC per inference"
        ],
        [
          "Inputs",
          "4× GMSL2 cameras (one 4K, three 1920×1280) via MAX96712, MIPI CSI-2 4 lanes at 2.5 Gbps"
        ],
        [
          "Outputs",
          "DisplayPort at 1080p, H.264 RTSP stream at 720p"
        ],
        [
          "Software and tools",
          "Vitis AI 6.1, GStreamer RTSP server"
        ]
      ],
      "perf": [
        [
          "Model on the NPU",
          "100 % of 8.56 GMAC",
          "Vitis AI 6.1 compile, INT8, 640×384"
        ],
        [
          "Cameras per inference run",
          "4",
          "quad view of all four cameras"
        ],
        [
          "Outputs",
          "DP 1080p · RTSP 720p",
          "live, H.264"
        ]
      ],
      "diagramAlt": "Four GMSL2 cameras reach the ZU7EV through a MAX96712 over one CSI-2 link. The PL converts and splits the streams into DDR, the Vitis AI NPU runs YOLOv8s, and the Arm cores and GPU send the results to DisplayPort and an RTSP stream.",
      "slug": "air-to-ground-surveillance",
      "steps": [
        "The four cameras feed the MAX96712, which sends all of them over one 4-lane CSI-2 link.",
        "The CSI-2 receiver in the programmable logic converts YUV to RGB and writes one frame buffer per camera to DDR, with no load on the CPU.",
        "The Mali-400 GPU letterboxes each frame to 640×384 and converts it to INT8, which keeps pixel work off the Arm cores.",
        "The NPU runs YOLOv8s to find people. One run covers all four cameras as a quad view.",
        "The Arm cores decode the boxes, filter them with NMS and match each one to its own frame.",
        "The Arm cores and the GPU draw the overlay and send the result to DisplayPort at 1080p and as H.264 RTSP at 720p."
      ],
      "development": {
        "text": [
          "The camera pipeline in the programmable logic receives the four cameras over one CSI-2 link, converts their colour and writes one frame buffer per camera. YOLOv8s was trained on about 29,000 person images, then quantized to INT8 and compiled with Vitis AI 6.1 so that the whole network runs on the NPU. A single-class model keeps the detection head light. The capture application on the Arm cores connects capture, inference, frame sync and both outputs, and a GStreamer RTSP server publishes the stream."
        ],
        "solvedIntro": "A few points shaped the design",
        "solved": [
          "The network is compiled so that every operation maps to the NPU. A layer the NPU could not run would fall back to the Arm cores, with a round trip through DDR.",
          "Detections travel with their source frame, so each box always matches the picture on both outputs.",
          "Letterboxing and INT8 conversion run on the Mali-400 GPU, which leaves the Arm cores free for decoding and streaming."
        ],
        "next": null
      },
      "setup": [
        "ALINX Z7-A board, which runs the full pipeline",
        "Four GMSL2 cameras mounted on the drone and looking down, one 4K and three 1920×1280",
        "MAX96712 deserializer, which combines the four cameras onto one CSI-2 link",
        "Monitor on DisplayPort at 1080p",
        "PC with VLC or GStreamer as the RTSP viewer"
      ],
      "resources": [
        {
          "links": [
            {
              "t": "Zynq UltraScale+ MPSoC",
              "u": "https://www.amd.com/en/products/adaptive-socs-and-fpgas/soc/zynq-ultrascale-plus-mpsoc.html"
            }
          ],
          "d": "the device family"
        },
        {
          "links": [
            {
              "t": "MIPI CSI-2 Receiver Subsystem (PG232)",
              "u": "https://docs.amd.com/r/en-US/pg232-mipi-csi2-rx"
            }
          ],
          "d": "the camera input IP"
        },
        {
          "links": [
            {
              "t": "MAX96712",
              "u": "https://www.analog.com/en/products/max96712.html"
            }
          ],
          "d": "the quad GMSL2 deserializer"
        },
        {
          "links": [
            {
              "t": "Vitis AI documentation",
              "u": "https://vitisai.docs.amd.com/"
            }
          ],
          "d": "from a trained model to the NPU"
        },
        {
          "links": [
            {
              "t": "YOLOv8",
              "u": "https://docs.ultralytics.com/models/yolov8/"
            }
          ],
          "d": "the detector family"
        },
        {
          "links": [
            {
              "t": "GStreamer RTSP server",
              "u": "https://gstreamer.freedesktop.org/documentation/gst-rtsp-server/"
            }
          ],
          "d": "the streaming library"
        }
      ]
    },
    {
      "id": "d",
      "code": "SYS-D",
      "markets": [
        "defence",
        "industrial"
      ],
      "title": "Smart Camera Person Tracker",
      "platform": "Kria KV260",
      "tagline": "Every person keeps a stable ID through crossings, occlusion and leaving the view.",
      "metric": {
        "v": "120 s",
        "l": "ID memory through occlusion and re-entry"
      },
      "chips": [
        "DPU + GPU + VCU",
        "RefineDet + ReID",
        "Tactical HUD"
      ],
      "marketLabel": "Security · Retail analytics · Site monitoring",
      "summary": "A Kria KV260 with a MIPI camera finds people, gives each one a number and keeps that number as they move, cross paths, or leave the view and come back. RefineDet detects people on the DPU, and a ReID network describes how each person looks, so the tracker can tell people apart. A tactical HUD is drawn straight into the live video on DisplayPort, and the same video can go out as an H.264 RTSP stream from the hardware video encoder. The programmable logic is AMD's Smart Camera design, used unchanged, so all of the work is in the application.",
      "highlights": [
        "IDs hold when people cross or are briefly hidden, and a person who returns within 120 s gets their old ID back.",
        "The video stays at camera rate whatever the detection rate, because each camera buffer goes to the display without a copy.",
        "ReID runs only where it changes a decision, so DPU time stays close to that of the detector alone.",
        "No hardware build is needed. The application runs on the stock Smart Camera platform under Ubuntu."
      ],
      "specs": [
        [
          "Use cases",
          "Multi-person tracking, people counting, following an operator-selected person, live video monitoring"
        ],
        [
          "Platform",
          "Kria KV260 Vision AI Starter Kit, Zynq UltraScale+ K26 SOM"
        ],
        [
          "Compute",
          "DPU B3136 (INT8), 4× Arm Cortex-A53, Mali-400 GPU, VCU video encoder"
        ],
        [
          "Models and algorithms",
          "RefineDet (pruned, 480×360), ResNet-18 ReID, Kalman filter, Hungarian matching, ByteTrack, ReID gallery"
        ],
        [
          "Inputs",
          "AR1335 sensor with AP1302 ISP, MIPI CSI-2 4 lanes, NV12"
        ],
        [
          "Outputs",
          "DisplayPort with the HUD, H.264 RTSP stream (MJPEG at 720p as a fallback)"
        ],
        [
          "Software and tools",
          "Ubuntu 22.04 for Kria, Vitis AI Library, GStreamer 1.18, OpenCV 4.5, C++17"
        ]
      ],
      "perf": [
        [
          "Video rate",
          "30 FPS",
          "monitor's native mode, no frame copy"
        ],
        [
          "GPU pre-processing",
          "−20 ms / frame",
          "against CPU copy, resize and colour conversion at 1440p"
        ],
        [
          "ReID distance, same person",
          "0.05–0.35",
          "up to ~0.5 with a large change in pose or light"
        ],
        [
          "ReID distance, different people",
          "0.65–0.85",
          "same camera and scene"
        ],
        [
          "ID memory",
          "120 s",
          "gallery of lost tracks, 10 appearance features each"
        ]
      ],
      "diagramAlt": "The AR1335 camera module feeds the MIPI CSI-2 receiver in the PL of the KV260. The DPU runs RefineDet and ReID, the Arm cores and GPU track and draw the HUD, and the result goes to DisplayPort and, through the VCU, to an RTSP client.",
      "slug": "smart-camera-person-tracker",
      "steps": [
        "The AP1302 ISP on the camera module sends NV12 frames over MIPI CSI-2, and the Smart Camera design in the programmable logic writes them to DDR.",
        "The Mali-400 GPU reads the frame in place and renders a 480×360 network input, which keeps the copy and colour conversion off the Arm cores.",
        "The DPU runs RefineDet on the frame, and ReID only on the people where the tracker needs it: new people, overlaps and a periodic refresh.",
        "The tracker on the Arm cores matches people across frames with a Kalman filter, Hungarian matching and the ReID gallery.",
        "The HUD is drawn into the same camera buffer that DisplayPort shows, and the VCU encodes it to H.264 for the RTSP stream."
      ],
      "development": {
        "text": [
          "The application is written in C++17 on top of the stock Smart Camera platform, after a first Python prototype that decoded RefineDet directly on the Vitis AI runtime. GStreamer runs the camera and display path, a worker thread runs detection, ReID and the tracker beside it, and an in-process RTSP server publishes the stream. The same tracking pipeline also runs offline on MOT16 sequences, which made it possible to compare tracker settings with standard metrics."
        ],
        "solvedIntro": "A few problems were solved along the way",
        "solved": [
          "Copying frames out of uncached camera memory held the display to about 20 FPS at 1440p. Capturing straight into display buffers removed the copy.",
          "Pre-processing on the CPU cost about 20 ms per frame. The Mali-400 now does it and renders into a buffer that is read twice as fast as with glReadPixels.",
          "The Vitis AI Library reads the detection threshold from the model file and has no setter. A copy of the model with a low floor lets the application change the threshold live.",
          "The video encoder crashed when it was created and destroyed for each RTSP session. It now stays in the main pipeline behind a valve."
        ],
        "next": "Next, the ReID distances will be tuned on more cameras and scenes."
      },
      "setup": [
        "Kria KV260 with the kv260-smartcam platform loaded, which runs the full pipeline",
        "AR1335 MIPI camera module on the IAS0 connector, for the live input",
        "DisplayPort monitor, for the HUD",
        "Laptop on the network with VLC or ffplay, for the RTSP stream"
      ],
      "resources": [
        {
          "links": [
            {
              "t": "Kria KV260 Vision AI Starter Kit",
              "u": "https://www.amd.com/en/products/system-on-modules/kria/k26/kv260-vision-starter-kit.html"
            }
          ],
          "d": "board overview and documentation"
        },
        {
          "links": [
            {
              "t": "Kria Smart Camera application",
              "u": "https://xilinx.github.io/kria-apps-docs/kv260/2022.1/build/html/docs/smartcamera/smartcamera_landing.html"
            }
          ],
          "d": "the platform this demo runs on"
        },
        {
          "links": [
            {
              "t": "Vitis AI documentation",
              "u": "https://vitisai.docs.amd.com/"
            }
          ],
          "d": "from a trained model to the DPU"
        },
        {
          "links": [
            {
              "t": "MOT Challenge",
              "u": "https://motchallenge.net/"
            }
          ],
          "d": "the benchmark used to evaluate the tracker"
        },
        {
          "links": [
            {
              "t": "GStreamer RTSP server",
              "u": "https://gstreamer.freedesktop.org/documentation/gst-rtsp-server/"
            }
          ],
          "d": "the streaming library"
        }
      ]
    },
    {
      "id": "e",
      "code": "SYS-E",
      "markets": [
        "industrial"
      ],
      "title": "Lidar Person Detection",
      "platform": "Kria KR260",
      "tagline": "A low-cost 2-D lidar on a servo becomes a 3-D sensor that tells people from objects.",
      "metric": {
        "v": "0.174 ms",
        "l": "per person classification on the DPU"
      },
      "chips": [
        "DPU + custom PL IP",
        "PersonNet",
        "Works in the dark"
      ],
      "marketLabel": "Robotics · Machine safety · Smart buildings",
      "summary": "A YDLIDAR X2, a low-cost 2-D laser scanner, is tilted up and down by a servo so that it sweeps the room in 3-D. On a Kria KR260, our own lidar_filter block in the programmable logic cleans each turn of points and converts it into x, y and z. The Arm cores build a map of the ground and the objects on it, and a small network on the DPU decides for each object whether it is a person. The sensor uses a laser, so it works in the dark and keeps no camera images.",
      "highlights": [
        "Our own HLS accelerator and the AMD DPU share one bitstream and one DDR, and no lidar data passes through the CPU caches.",
        "Point filtering takes 0.51 ms per turn in the PL, and classification takes 0.174 ms per object on the DPU.",
        "A 2-D scanner and a servo give a 3-D view at a fraction of the cost of a 3-D lidar.",
        "No camera images are taken, which suits privacy-sensitive sites and dark areas."
      ],
      "specs": [
        [
          "Use cases",
          "Person detection around machines, safety zones, entrance monitoring"
        ],
        [
          "Platform",
          "Kria KR260 Robotics Starter Kit, Zynq UltraScale+ K26 SOM"
        ],
        [
          "Compute",
          "DPU B1024 (INT8) and the lidar_filter HLS block in the PL, Arm Cortex-A53 for mapping"
        ],
        [
          "Models and algorithms",
          "lidar_filter: edge filter, thin rule, line median, window, time and cross grid, x y z conversion. PersonNet on a 2×48×32 front view per object"
        ],
        [
          "Inputs",
          "YDLIDAR X2 over USB, servo angle through a U2D2 adapter"
        ],
        [
          "Outputs",
          "Display panel over DisplayPort with numbered people and status rows"
        ],
        [
          "Software and tools",
          "Vivado and Vitis HLS, Vitis AI DPU flow, Linux on the KR260"
        ]
      ],
      "perf": [
        [
          "Point filtering",
          "0.51 ms / turn",
          "lidar_filter in the PL"
        ],
        [
          "Person classification",
          "0.174 ms / object",
          "PersonNet on the DPU B1024"
        ],
        [
          "Lidar input",
          "~250 samples / 95 ms",
          "YDLIDAR X2"
        ],
        [
          "Map update",
          "80–200 ms",
          "Arm worker thread"
        ],
        [
          "Programmable logic",
          "47 % LUT · 75 % BRAM · 22 % DSP",
          "after routing, timing met"
        ]
      ],
      "diagramAlt": "The YDLIDAR X2 and the servo connect to the Arm cores of the KR260. The lidar_filter block in the PL cleans the points, the Arm cores build the map, the DPU runs PersonNet on each object, and the display panel shows the people found.",
      "slug": "lidar-person-detection",
      "steps": [
        "The lidar sends one turn of about 250 samples every 95 ms over USB.",
        "The main thread sorts the turn by angle and adds the servo angle, read once per turn.",
        "The turn and 64 settings go to DDR, and lidar_filter in the programmable logic writes the cleaned x, y and z points back in 0.51 ms.",
        "A worker thread adds the points to the map as one slice and finds the ground, the objects and the mesh.",
        "Once per sweep, each object becomes a 2×48×32 front view, and PersonNet on the DPU gives the chance that it is a person.",
        "The display shows the numbered people, the HUMAN DETECTED banner and the status rows."
      ],
      "development": {
        "text": [
          "The hardware is one programmable logic design, lidar-b1024, that puts the AMD DPU and our lidar_filter HLS block side by side. Both run at 300 MHz, with the DPU's DSP blocks at 600 MHz. The Arm cores reach their registers through the HPM0 ports and hear back through an interrupt controller, while the data moves through five 128-bit ports straight to DDR. The software on the Arm cores assembles each turn, builds the map and runs a person server that sends each object's front view to the DPU."
        ],
        "solvedIntro": "A few points shaped the design",
        "solved": [
          "The filtering chain runs in the programmable logic in 0.51 ms per turn, which leaves the Arm cores free for mapping.",
          "Lidar turns, settings, weights and results travel through shared DDR, never through the CPU caches.",
          "Control and data never share a path: registers go through HPM0, completion comes back as an interrupt, data uses the HP ports."
        ],
        "next": "Next, the map building, now the slowest step, will be made faster."
      },
      "setup": [
        "Kria KR260, which runs the full pipeline",
        "YDLIDAR X2 on a servo with a U2D2 adapter, for the 3-D sweep",
        "Display panel on DisplayPort, for the person map"
      ],
      "resources": [
        {
          "links": [
            {
              "t": "Kria KR260 Robotics Starter Kit",
              "u": "https://www.amd.com/en/products/system-on-modules/kria/k26/kr260-robotics-starter-kit.html"
            }
          ],
          "d": "board overview and documentation"
        },
        {
          "links": [
            {
              "t": "Vitis HLS user guide (UG1399)",
              "u": "https://docs.amd.com/r/en-US/ug1399-vitis-hls"
            }
          ],
          "d": "the tool used for lidar_filter"
        },
        {
          "links": [
            {
              "t": "Vitis AI documentation",
              "u": "https://vitisai.docs.amd.com/"
            }
          ],
          "d": "from a trained model to the DPU"
        },
        {
          "links": [
            {
              "t": "YDLIDAR",
              "u": "https://www.ydlidar.com/"
            }
          ],
          "d": "maker of the X2 2-D lidar"
        }
      ]
    },
    {
      "id": "f",
      "code": "SYS-F",
      "markets": [
        "automotive"
      ],
      "title": "ADAS Multi-Task Perception",
      "platform": "Kria KV260",
      "tagline": "One network runs five perception tasks at 30 FPS on about 9 W.",
      "metric": {
        "v": "5 tasks",
        "l": "from one forward pass, 30 FPS"
      },
      "chips": [
        "DPU + Arm",
        "MultiTask V3",
        "INT8 ≈ FP32"
      ],
      "marketLabel": "Automotive · ADAS · Smart mobility",
      "summary": "A single Vitis AI MultiTask V3 network runs five perception tasks at once on a 720p USB camera feed: object detection, semantic segmentation, lane segmentation, drivable-area segmentation and depth estimation. It runs on the DPU of a Kria KV260 at 30 FPS on about 9 W, and the INT8 model keeps the accuracy of its FP32 original. Because the five tasks share one backbone, the approach suits vehicles with a tight power budget.",
      "highlights": [
        "Detection, three kinds of segmentation and depth come from a single forward pass.",
        "The network runs at 30 FPS on about 9 W, on the DPU B4096 of a Kria KV260.",
        "The INT8 model keeps FP32 accuracy: 50.9 against 51.2 detection mAP.",
        "The demo was tested on day and night driving scenes."
      ],
      "specs": [
        [
          "Use cases",
          "Traffic object detection, lane and drivable-area detection, depth estimation"
        ],
        [
          "Platform",
          "Kria KV260 Vision AI Starter Kit, Zynq UltraScale+ K26 SOM"
        ],
        [
          "Compute",
          "DPU B4096 (INT8), 4× Arm Cortex-A53, Mali-400 GPU"
        ],
        [
          "Models and algorithms",
          "MultiTask V3, ResNet-18 backbone with five task heads, 320×512 INT8, 25.44 GFLOPs per frame"
        ],
        [
          "Inputs",
          "720p USB camera"
        ],
        [
          "Outputs",
          "HDMI with a live overlay"
        ],
        [
          "Software and tools",
          "Vitis AI 2.5, V4L2 capture"
        ]
      ],
      "perf": [
        [
          "Throughput",
          "30 FPS",
          "live 720p, all five tasks, end to end"
        ],
        [
          "Power",
          "~9 W",
          "approximate, all five tasks running"
        ],
        [
          "Detection mAP",
          "50.9 (FP32 51.2)",
          "published Vitis AI 2.5 model zoo"
        ],
        [
          "Segmentation mIoU",
          "57.52 (FP32 58.14)",
          "published"
        ],
        [
          "Drivable area mIoU",
          "82.30 (FP32 82.57)",
          "published"
        ]
      ],
      "diagramAlt": "A USB camera feeds the Arm cores on the KV260, which capture and pre-process each frame. The DPU runs MultiTask V3 with five task heads, and the Arm cores and GPU draw the overlay and send it to an HDMI monitor.",
      "slug": "adas-multitask-perception",
      "steps": [
        "The Arm cores capture 720p frames from the USB camera over V4L2.",
        "The Arm cores convert each frame to RGB, resize it to 320×512 and subtract the mean.",
        "The DPU runs MultiTask V3, and all five task heads finish in one pass.",
        "The Arm cores build the boxes, masks and depth map from the head outputs.",
        "The Mali-400 GPU blends the full-frame masks into one overlay and sends it to HDMI, without loading the Arm cores."
      ],
      "development": {
        "text": [
          "The network is MultiTask V3 from the Vitis AI 2.5 model zoo, deployed in INT8 on the DPU B4096 of the Kria KV260. The five heads share one ResNet-18 backbone, so each extra task adds only a small head rather than a whole network. The application captures the USB camera with V4L2, prepares each frame on the Arm cores, runs the network on the DPU, and turns the five head outputs into one overlay drawn by the Mali-400 GPU. Each frame is pre-processed once, and all five heads read the same backbone features. The demo was tested on day and night driving scenes."
        ],
        "solvedIntro": null,
        "solved": [],
        "next": null
      },
      "setup": [
        "Kria KV260 Vision AI Starter Kit, which runs the full pipeline",
        "720p USB camera for the live input",
        "HDMI monitor for the live overlay"
      ],
      "resources": [
        {
          "links": [
            {
              "t": "Kria KV260 Vision AI Starter Kit",
              "u": "https://www.amd.com/en/products/system-on-modules/kria/k26/kv260-vision-starter-kit.html"
            }
          ],
          "d": "board overview and documentation"
        },
        {
          "links": [
            {
              "t": "Kria applications documentation",
              "u": "https://xilinx.github.io/kria-apps-docs/"
            }
          ],
          "d": "reference applications for the KV260"
        },
        {
          "links": [
            {
              "t": "Vitis AI 2.5 user guide (UG1414)",
              "u": "https://docs.amd.com/r/2.5-English/ug1414-vitis-ai"
            }
          ],
          "d": "the model flow and runtime"
        },
        {
          "links": [
            {
              "t": "DPU product guide (PG338)",
              "u": "https://docs.amd.com/r/en-US/pg338-dpu"
            }
          ],
          "d": "the DPU used here"
        },
        {
          "links": [
            {
              "t": "MultiTask V3 model card",
              "u": "https://github.com/Xilinx/Vitis-AI/tree/v2.5/model_zoo/model-list/pt_multitaskv3_mixed_320_512_25.44G_2.5"
            }
          ],
          "d": "model details and downloads"
        },
        {
          "links": [
            {
              "t": "Vitis AI 2.5 model zoo",
              "u": "https://github.com/Xilinx/Vitis-AI/tree/v2.5/model_zoo"
            }
          ],
          "d": "published accuracy and throughput"
        },
        {
          "links": [
            {
              "t": "BDD100K",
              "u": "https://github.com/bdd100k/bdd100k"
            },
            {
              "t": "Cityscapes",
              "u": "https://www.cityscapes-dataset.com/"
            },
            {
              "t": "KITTI",
              "u": "https://www.cvlibs.net/datasets/kitti/"
            }
          ],
          "d": "the training datasets"
        }
      ],
      "accuracy": {
        "note": "Accuracy of the INT8 model against FP32, from the published Vitis AI 2.5 model-zoo figures",
        "rows": [
          [
            "Task",
            "Metric",
            "INT8",
            "FP32"
          ],
          [
            "Detection",
            "mAP",
            "50.9",
            "51.2"
          ],
          [
            "Semantic segmentation",
            "mIoU",
            "57.52",
            "58.14"
          ],
          [
            "Drivable area",
            "mIoU",
            "82.30",
            "82.57"
          ],
          [
            "Lane",
            "IoU",
            "44.01",
            "43.71"
          ],
          [
            "Depth",
            "SILog (lower is better)",
            "9.32",
            "8.78"
          ]
        ]
      }
    }
  ],
  "BENTO": [
    {
      "t": "AI on the NPU and DPU",
      "d": "Vitis AI 6.1 snapshots and 2.5 xmodels, INT8 and mixed INT8 + BF16 quantization, several models sharing one accelerator.",
      "s": "BCDEF",
      "span": "s4 dark",
      "big": "5 of 6",
      "bigL": "systems run their AI on the AMD accelerator.",
      "id": "ai-on-the-npu-and-dpu"
    },
    {
      "t": "Model training",
      "d": "Custom YOLOv8 for aerial and defence targets, and person detectors trained from street level up to drone altitude.",
      "s": "BC",
      "id": "model-training"
    },
    {
      "t": "FPGA platform design",
      "d": "Vivado block designs, extensible Vitis platforms, clocking, NoC and DDR planning, timing closure at 450–500 MHz.",
      "s": "ABCE",
      "id": "fpga-platform-design"
    },
    {
      "t": "High-speed video I/O",
      "d": "HDMI 2.1 in and out, MIPI CSI-2 at 2.5 Gb/s per lane, GMSL2 deserializers and frame buffers.",
      "s": "BCD",
      "id": "high-speed-video-io"
    },
    {
      "t": "Custom PL accelerators",
      "d": "HLS kernels for corner detection, BRIEF, RANSAC with Kalman, warping, KCF with FFT and lidar point filtering.",
      "s": "ACE",
      "id": "custom-pl-accelerators"
    },
    {
      "t": "PCIe and host software",
      "d": "XDMA endpoints, BAR planning, DMA descriptor chains, and VFIO user-space drivers with no kernel module.",
      "s": "A",
      "id": "pcie-and-host-software"
    },
    {
      "t": "Runtime reconfiguration",
      "d": "A full reload of the programmable logic over PCAP while the host keeps running, with a CRC check and automatic revert.",
      "s": "A",
      "span": "s4",
      "big": "3.2 s",
      "bigL": "to swap accelerators. A damaged image recovers by itself in 5.2 s.",
      "id": "runtime-reconfiguration"
    },
    {
      "t": "Embedded Linux",
      "d": "PetaLinux from scratch, device trees, Yocto layers, V4L2 subdevice drivers and media-driver patches.",
      "s": "BC",
      "id": "embedded-linux"
    },
    {
      "t": "CPU and GPU optimisation",
      "d": "Zero-copy dma-buf pipelines, Mali-400 GLES pre-processing, NEON and fast C++ output decoding.",
      "s": "BCD",
      "id": "cpu-and-gpu-optimisation"
    },
    {
      "t": "Tracking and analytics",
      "d": "Kalman and Hungarian multi-object tracking, ByteTrack, appearance ReID and KCF visual tracking.",
      "s": "AD",
      "id": "tracking-and-analytics"
    },
    {
      "t": "Video streaming",
      "d": "GStreamer pipelines, VCU H.264 and x264 encoding, and in-process RTSP servers.",
      "s": "CD",
      "span": "s3",
      "id": "video-streaming"
    },
    {
      "t": "Sensor simulation",
      "d": "A drone-camera scene simulation that produces repeatable footage of the target classes, fed to the board over HDMI.",
      "s": "B",
      "span": "s3",
      "id": "sensor-simulation"
    }
  ]
};
if (typeof module === "object" && module.exports) module.exports = TV; else root.TV = TV;
})(this);
